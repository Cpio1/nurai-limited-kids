import generated from "./photos.generated.json";
import { BASE_PATH } from "./asset";

/**
 * Фото подключаются автоматически скриптом scripts/detect-photos.mjs (перед dev и build):
 * он находит файлы и создаёт оптимизированные WebP-копии в public/images/optimized/.
 * Чтобы заменить фото — положите файл с тем же именем и перезапустите dev/build.
 */
export type Photo = {
  file: string;
  /** Имя файла без расширения в нижнем регистре (main-page, image3, …). */
  base: string;
  /** Крупная копия — для полноэкранного просмотра. */
  src: string;
  width: number;
  height: number;
  /** Небольшая копия — для превью. */
  thumb: string;
  /** srcset из двух копий (пустой у логотипа). */
  srcSet: string;
};

type Generated = {
  main: Photo | null;
  about: Photo | null;
  food: Photo | null;
  logo: Photo | null;
  clubs: Record<string, Photo | null>;
  gallery: Photo[];
};

const data = generated as Generated;

/** Добавляет basePath (GitHub Pages по адресу репозитория) ко всем путям. */
function withBase(photo: Photo | null | undefined): Photo | null {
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
  };
}

export const mainPhoto = withBase(data.main);
export const aboutPhoto = withBase(data.about);
export const foodPhoto = withBase(data.food);
export const logoPhoto = withBase(data.logo);
export const clubPhoto = (id: string) => withBase(data.clubs[id]);
export const galleryPhotos: Photo[] = data.gallery.map((p) => withBase(p)!);
