/**
 * Находит фотографии в public/images (включая вложенные папки), создаёт оптимизированные
 * WebP-копии в public/images/optimized/ и записывает пути и размеры в lib/photos.generated.json.
 * Запускается автоматически перед `npm run dev` и `npm run build`. Оригиналы не изменяются.
 *
 *   main-page.*   — главный экран      (ищется в public/images, затем в любой подпапке)
 *   main-page2.*  — «О нас»
 *   food.*        — «Питание»
 *   logo.*        — логотип (если файла нет, показывается встроенный SVG-знак)
 *   clubs/*       — фото кружков: robotics.*, pottery.*
 *   gallery/*     — галерея (main-page и main-page2 в галерею не попадают, чтобы не было повторов)
 *
 * Поддерживаются PNG, JPG, JPEG, WebP, AVIF; регистр расширения не важен.
 */
import { mkdir, readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const PUBLIC = path.join(root, "public");
const OPT_DIR = "images/optimized";
const PHOTO_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);
const UNSUPPORTED = new Set([".heic", ".heif", ".tif", ".tiff"]);
/** Ширины оптимизированных копий: превью и полноэкранный просмотр. */
const SIZES = { thumb: { width: 800, quality: 72, suffix: "sm" }, large: { width: 1600, quality: 78, suffix: "lg" } };

async function listPhotos(dir) {
  let files;
  try {
    files = await readdir(path.join(PUBLIC, dir));
  } catch {
    return [];
  }
  for (const name of files) {
    if (UNSUPPORTED.has(path.extname(name).toLowerCase())) {
      console.warn(`[photos] ${dir}/${name}: формат не поддерживается браузерами — сохраните как JPG или WebP`);
    }
  }
  return files
    .filter((name) => !name.startsWith(".") && PHOTO_EXTENSIONS.has(path.extname(name).toLowerCase()))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((name) => ({ dir, name, base: path.basename(name, path.extname(name)).toLowerCase() }));
}

const urlOf = (rel) => "/" + rel.split("/").map(encodeURIComponent).join("/");

/** Оптимизированная WebP-копия (пересоздаётся, только если оригинал новее). */
async function optimized(entry, { width, quality, suffix }, meta, slug) {
  const outRel = `${OPT_DIR}/${slug}-${suffix}.webp`;
  const outAbs = path.join(PUBLIC, outRel);
  const srcAbs = path.join(PUBLIC, entry.dir, entry.name);
  const [srcStat, outStat] = await Promise.all([stat(srcAbs), stat(outAbs).catch(() => null)]);
  if (!outStat || outStat.mtimeMs < srcStat.mtimeMs) {
    await sharp(srcAbs)
      .rotate() // учитываем EXIF-ориентацию
      .resize({ width: Math.min(width, meta.width), withoutEnlargement: true })
      .webp({ quality, alphaQuality: 90, effort: 5 })
      .toFile(outAbs);
  }
  const out = await sharp(outAbs).metadata();
  return { src: urlOf(outRel), width: out.width, height: out.height };
}

async function describe(entry, { keepOriginal = false } = {}) {
  if (!entry) return null;
  const srcAbs = path.join(PUBLIC, entry.dir, entry.name);
  const raw = await sharp(srcAbs).metadata();
  if (!raw.width || !raw.height) return null;
  const rotated = (raw.orientation ?? 1) >= 5;
  const meta = { width: rotated ? raw.height : raw.width, height: rotated ? raw.width : raw.height };
  const original = { src: urlOf(`${entry.dir}/${entry.name}`), ...meta };
  // Логотип отдаём как есть (PNG с прозрачностью), без перекодирования.
  if (keepOriginal) return { file: entry.name, base: entry.base, ...original, thumb: original.src, srcSet: "" };

  const slug = `${entry.dir.replace(/^images\/?/, "").replace(/\//g, "-") || "root"}-${entry.base}`.replace(/[^a-z0-9-]+/gi, "-");
  const large = await optimized(entry, SIZES.large, meta, slug);
  const thumb = await optimized(entry, SIZES.thumb, meta, slug);
  const srcSet = large.width > thumb.width ? `${thumb.src} ${thumb.width}w, ${large.src} ${large.width}w` : `${large.src} ${large.width}w`;
  return { file: entry.name, base: entry.base, src: large.src, width: large.width, height: large.height, thumb: thumb.src, srcSet };
}

await mkdir(path.join(PUBLIC, OPT_DIR), { recursive: true });

const rootImages = await listPhotos("images");
const galleryImages = await listPhotos("images/gallery");
const clubImages = await listPhotos("images/clubs");
// Сначала public/images, затем подпапки: так файл в корне имеет приоритет.
const searchable = [...rootImages, ...galleryImages, ...clubImages];
const pick = (base) => searchable.find((p) => p.base === base);

const mainEntry = pick("main-page");
const aboutEntry = pick("main-page2");
const sectionEntries = new Set([mainEntry, aboutEntry, pick("food"), pick("logo")].filter(Boolean));

const clubs = {};
for (const entry of clubImages) clubs[entry.base] = await describe(entry);

const result = {
  main: await describe(mainEntry),
  about: await describe(aboutEntry),
  food: await describe(pick("food")),
  logo: await describe(pick("logo"), { keepOriginal: true }),
  clubs,
  gallery: (await Promise.all(galleryImages.filter((e) => !sectionEntries.has(e)).map((e) => describe(e)))).filter(Boolean),
};

const status = (v) => (v ? v.src : "нет файла — заглушка");
console.log(`[photos] main-page: ${status(result.main)}`);
console.log(`[photos] main-page2: ${status(result.about)}`);
console.log(`[photos] food: ${status(result.food)}`);
console.log(`[photos] logo: ${status(result.logo)}`);
console.log(`[photos] галерея: ${result.gallery.length} фото`);

await writeFile(path.join(root, "lib", "photos.generated.json"), JSON.stringify(result, null, 2) + "\n");
