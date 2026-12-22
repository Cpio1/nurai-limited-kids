/**
 * Находит фотографии в public/images и public/images/gallery, создаёт небольшие WebP-превью
 * в public/images/optimized/ (папка в .gitignore, пересоздаётся при сборке) и записывает пути
 * и размеры в lib/photos.generated.json. Запускается автоматически перед `npm run dev` и `npm run build`.
 *
 *   npm run photos           — обычный запуск (оригиналы не изменяются)
 *   npm run photos:convert   — один раз после добавления новых JPG/PNG: заменяет их WebP-копиями
 *                              (длинная сторона ≤ 1440 px), чтобы в репозитории и на сайте не было
 *                              двух версий одной фотографии.
 *
 * Имя файла без расширения — это id фотографии. Где какое фото показывается, задаётся
 * в lib/photo-placement.ts; новые фото без назначения автоматически попадают в галерею.
 *   logo.*   — логотип (если файла нет, показывается встроенный SVG-знак)
 *
 * Поддерживаются PNG, JPG, JPEG, WebP, AVIF; регистр расширения не важен.
 */
import { mkdir, readdir, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const PUBLIC = path.join(root, "public");
const OPT_DIR = "images/optimized";
const PHOTO_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);
const UNSUPPORTED = new Set([".heic", ".heif", ".tif", ".tiff"]);
/** Полноэкранная копия: длинная сторона не больше MASTER px. */
const MASTER = { size: 1440, quality: 80 };
/** Превью для карточек и галереи. */
const THUMB = { width: 600, quality: 72 };
const CONVERT = process.argv.includes("--convert");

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
    .map((name) => ({ dir, name, ext: path.extname(name).toLowerCase(), base: path.basename(name, path.extname(name)).toLowerCase() }));
}

const urlOf = (rel) => "/" + rel.split("/").map(encodeURIComponent).join("/");

async function orientedSize(abs) {
  const raw = await sharp(abs).metadata();
  if (!raw.width || !raw.height) return null;
  const rotated = (raw.orientation ?? 1) >= 5;
  return { width: rotated ? raw.height : raw.width, height: rotated ? raw.width : raw.height, orientation: raw.orientation ?? 1 };
}

/** Можно ли отдавать файл как есть (WebP без лишнего разрешения и поворота). */
const isMaster = (entry, meta) => entry.ext === ".webp" && Math.max(meta.width, meta.height) <= MASTER.size && meta.orientation === 1;

/** --convert: заменяет JPG/PNG/крупные WebP одной WebP-копией. */
async function convert(entry) {
  const srcAbs = path.join(PUBLIC, entry.dir, entry.name);
  const meta = await orientedSize(srcAbs);
  if (!meta || isMaster(entry, meta)) return entry;
  const outName = `${entry.base}.webp`;
  const outAbs = path.join(PUBLIC, entry.dir, outName);
  const buf = await sharp(srcAbs)
    .rotate()
    .resize({ width: MASTER.size, height: MASTER.size, fit: "inside", withoutEnlargement: true })
    .webp({ quality: MASTER.quality, effort: 6 })
    .toBuffer();
  await writeFile(outAbs, buf);
  if (outAbs !== srcAbs) await rm(srcAbs);
  console.log(`[photos] ${entry.dir}/${entry.name} → ${outName} (${Math.round(buf.length / 1024)} КБ)`);
  return { ...entry, name: outName, ext: ".webp" };
}

/** Генерирует копию, только если её нет или оригинал новее. */
async function derived(srcAbs, outRel, pipeline) {
  const outAbs = path.join(PUBLIC, outRel);
  const [srcStat, outStat] = await Promise.all([stat(srcAbs), stat(outAbs).catch(() => null)]);
  if (!outStat || outStat.mtimeMs < srcStat.mtimeMs) await pipeline(sharp(srcAbs).rotate()).toFile(outAbs);
  const out = await sharp(outAbs).metadata();
  return { src: urlOf(outRel), width: out.width, height: out.height };
}

async function describe(entry, { keepOriginal = false } = {}) {
  if (!entry) return null;
  const srcAbs = path.join(PUBLIC, entry.dir, entry.name);
  const meta = await orientedSize(srcAbs);
  if (!meta) return null;
  const original = { src: urlOf(`${entry.dir}/${entry.name}`), width: meta.width, height: meta.height };
  // Логотип отдаём как есть (PNG с прозрачностью), без перекодирования.
  if (keepOriginal) return { id: entry.base, file: entry.name, ...original, thumb: original.src, srcSet: "" };

  if (!isMaster(entry, meta)) {
    console.warn(`[photos] ${entry.dir}/${entry.name}: оригинал попадёт на сайт вместе с WebP-копией — выполните npm run photos:convert`);
  }
  const slug = `${entry.dir.replace(/^images\/?/, "").replace(/\//g, "-") || "root"}-${entry.base}`.replace(/[^a-z0-9-]+/gi, "-");
  const large = isMaster(entry, meta)
    ? original
    : await derived(srcAbs, `${OPT_DIR}/${slug}-lg.webp`, (s) =>
        s.resize({ width: MASTER.size, height: MASTER.size, fit: "inside", withoutEnlargement: true }).webp({ quality: MASTER.quality, effort: 5 }),
      );
  const thumb =
    large.width > THUMB.width
      ? await derived(srcAbs, `${OPT_DIR}/${slug}-sm.webp`, (s) => s.resize({ width: THUMB.width }).webp({ quality: THUMB.quality, effort: 5 }))
      : large;
  const srcSet = large.width > thumb.width ? `${thumb.src} ${thumb.width}w, ${large.src} ${large.width}w` : `${large.src} ${large.width}w`;
  return { id: entry.base, file: entry.name, src: large.src, width: large.width, height: large.height, thumb: thumb.src, srcSet };
}

await mkdir(path.join(PUBLIC, OPT_DIR), { recursive: true });

let entries = [...(await listPhotos("images")), ...(await listPhotos("images/gallery"))];
const logoEntry = entries.find((e) => e.base === "logo");
entries = entries.filter((e) => e !== logoEntry);
if (CONVERT) entries = await Promise.all(entries.map(convert));

// Одинаковые id (например, main-page в корне и в gallery) — берём первый: файл в корне приоритетнее.
const seen = new Set();
entries = entries.filter((e) => !seen.has(e.base) && seen.add(e.base));

const result = {
  logo: await describe(logoEntry, { keepOriginal: true }),
  photos: (await Promise.all(entries.map((e) => describe(e)))).filter(Boolean),
};

console.log(`[photos] logo: ${result.logo ? result.logo.src : "нет файла — встроенный знак"}`);
console.log(`[photos] фотографий: ${result.photos.length}`);

await writeFile(path.join(root, "lib", "photos.generated.json"), JSON.stringify(result, null, 2) + "\n");
