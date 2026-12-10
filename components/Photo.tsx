import type { Photo as PhotoType } from "@/lib/photos";

type Props = {
  photo: PhotoType;
  alt: string;
  className?: string;
  priority?: boolean;
  /** CSS object-position. Можно передать разные значения для телефона и десктопа. */
  position?: string;
  positionDesktop?: string;
  /** Подсказка браузеру, какой ширины будет картинка (для выбора копии из srcset). */
  sizes?: string;
};

/**
 * Фото без серверной оптимизации (статический экспорт): ширина и высота заданы,
 * чтобы не было скачков вёрстки; ниже первого экрана — lazy loading; srcset — две WebP-копии.
 */
export function Photo({ photo, alt, className = "", priority = false, position = "50% 40%", positionDesktop, sizes = "(min-width: 1024px) 50vw, 100vw" }: Props) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={photo.src}
      srcSet={photo.srcSet || undefined}
      sizes={photo.srcSet ? sizes : undefined}
      alt={alt}
      width={photo.width}
      height={photo.height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={`h-full w-full object-cover object-[var(--pos)] lg:object-[var(--pos-lg)] ${className}`}
      style={{ ["--pos" as string]: position, ["--pos-lg" as string]: positionDesktop ?? position }}
    />
  );
}
