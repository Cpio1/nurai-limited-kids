import generated from "./photos.generated.json";
import { BASE_PATH } from "./asset";
import { PHOTO_FOCUS, PLACEMENT } from "./photo-placement";

/**
 * Фото подключаются автоматически скриптом scripts/detect-photos.mjs (перед dev и build):
 * он находит файлы и создаёт WebP-превью в public/images/optimized/.
 * Где какое фото показывается — lib/photo-placement.ts.
 */
export type Photo = {
  /** Имя файла без расширения в нижнем регистре (main-page, group-room, …). */
  id: string;
  file: string;
  /** Крупная копия — для полноэкранного просмотра. */
  src: string;
  width: number;
  height: number;
  /** Небольшая копия — для превью. */
  thumb: string;
  /** srcset из двух копий (пустой у логотипа). */
  srcSet: string;
  /** CSS object-position для обрезки под карточку. */
  focus: string;
};

type Generated = {
  logo: Omit<Photo, "focus"> | null;
  photos: Omit<Photo, "focus">[];
};

const data = generated as Generated;

/** Добавляет basePath (GitHub Pages по адресу репозитория) ко всем путям. */
function withBase(photo: Omit<Photo, "focus"> | null | undefined): Photo | null {
  if (!photo) return null;
  const pre = (p: string) => (p ? `${BASE_PATH}${p}` : p);
  return {
    ...photo,
    src: pre(photo.src),
    thumb: pre(photo.thumb),
    srcSet: photo.srcSet
      .split(", ")
      .filter(Boolean)
      .map((part) => pre(part))
      .join(", "),
    focus: PHOTO_FOCUS[photo.id] ?? "50% 50%",
  };
}

const all = data.photos.map((p) => withBase(p)!);
const byId = new Map(all.map((p) => [p.id, p]));

export const photoById = (id: string): Photo | null => byId.get(id) ?? null;
const list = (ids: readonly string[]) => ids.map(photoById).filter((p): p is Photo => p !== null);

export const mainPhoto = photoById(PLACEMENT.hero);
export const aboutPhoto = photoById(PLACEMENT.about);
export const foodPhoto = photoById(PLACEMENT.nutrition);
export const logoPhoto = withBase(data.logo);

export const groupPhotos = list(PLACEMENT.groups);
export const educationPhotos = list(PLACEMENT.education);
export const clubPhotos = PLACEMENT.clubs.map(list);
export const infrastructurePhotos = list(PLACEMENT.infrastructure);

/** Галерея: все фотографии по одному разу — сначала в заданном порядке, затем новые. */
const ordered = list(PLACEMENT.gallery);
export const galleryPhotos: Photo[] = [...ordered, ...all.filter((p) => !ordered.includes(p))];
