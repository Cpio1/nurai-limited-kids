"use client";

import { Expand } from "lucide-react";
import { useState } from "react";
import type { Photo } from "@/lib/photos";
import { GalleryLightbox } from "./GalleryLightbox";
import { useLanguage } from "./LanguageProvider";
import { Reveal } from "./Reveal";

/** Форма карточки по ориентации кадра: так фото почти не обрезается. */
export function tileAspect(p: Photo) {
  const r = p.width / p.height;
  return r > 1.1 ? "4 / 3" : r < 0.9 ? "3 / 4" : "1 / 1";
}

export function usePhotoAlt() {
  const { t } = useLanguage();
  return (p: Photo, n: number) => t.photos[p.id] ?? t.gallery.photoAlt(n);
}

type Props = {
  photos: Photo[];
  className?: string;
  /** Высота ленты (Tailwind-классы): по умолчанию зависит от высоты экрана, чтобы раздел не вытягивался. */
  height?: string;
  /** Лента до краёв экрана на телефоне (false — внутри карточки-панели). */
  bleed?: boolean;
};

/**
 * Лента фотографий раздела «полароидами»: на телефоне — горизонтальная прокрутка (не добавляет строк),
 * на десктопе — ряд по центру. Нажатие открывает фото во весь экран.
 */
export function PhotoStrip({ photos, className = "", height = "h-[clamp(140px,22svh,190px)] lg:h-[clamp(120px,19svh,180px)]", bleed = true }: Props) {
  const [open, setOpen] = useState<number | null>(null);
  const alt = usePhotoAlt();
  const { t } = useLanguage();
  if (photos.length === 0) return null;

  return (
    <Reveal className={className}>
      <ul
        className={`flex snap-x snap-mandatory justify-center-safe gap-3 overflow-x-auto py-2 [scrollbar-width:none] sm:gap-4 [&::-webkit-scrollbar]:hidden ${
          bleed ? "-mx-[1.125rem] scroll-px-[1.125rem] px-[1.125rem] sm:-mx-7 sm:scroll-px-7 sm:px-7" : "-mx-1 px-1"
        }`}
      >
        {photos.map((p, i) => (
          <li key={p.id} className={`shrink-0 snap-start ${height}`} style={{ aspectRatio: tileAspect(p) }}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`${t.gallery.open}: ${alt(p, i + 1)}`}
              className={`group relative block h-full w-full overflow-hidden rounded-[1.4rem] border-4 border-white bg-sky-soft shadow-soft transition-all duration-300 hover:rotate-0 hover:shadow-lift sm:rounded-[1.75rem] ${
                i % 2 ? "rotate-[1.2deg]" : "-rotate-[1.2deg]"
              }`}
            >
              <PhotoImg photo={p} alt={alt(p, i + 1)} sizes="240px" />
              <span className="absolute right-2 bottom-2 grid size-8 place-items-center rounded-full bg-white/95 text-ink shadow-soft transition-transform duration-300 group-hover:scale-110">
                <Expand className="size-4" strokeWidth={2.6} aria-hidden="true" />
              </span>
            </button>
          </li>
        ))}
      </ul>
      <GalleryLightbox photos={photos} index={open} onChange={setOpen} />
    </Reveal>
  );
}

/** Превью: маленькая копия + srcset, lazy loading, обрезка по фокусу кадра. */
export function PhotoImg({ photo, alt, sizes, className = "" }: { photo: Photo; alt: string; sizes: string; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={photo.thumb}
      srcSet={photo.srcSet || undefined}
      sizes={photo.srcSet ? sizes : undefined}
      alt={alt}
      width={photo.width}
      height={photo.height}
      loading="lazy"
      decoding="async"
      style={{ objectPosition: photo.focus }}
      className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${className}`}
    />
  );
}
