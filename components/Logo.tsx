import { logoPhoto } from "@/lib/photos";

/**
 * Знак «Солнышко» + название. Если в public/images положить logo.png — покажется он.
 * lazy — для копий ниже первого экрана (подвал).
 */
export function LogoMark({ className = "size-11", lazy = false }: { className?: string; lazy?: boolean }) {
  if (logoPhoto) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={logoPhoto.src}
        alt=""
        width={logoPhoto.width}
        height={logoPhoto.height}
        loading={lazy ? "lazy" : "eager"}
        decoding="async"
        className={`${className} object-contain`}
      />
    );
  }
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <circle cx="32" cy="32" r="31" fill="#e5f4ff" />
      <g>
        {Array.from({ length: 8 }, (_, i) => (
          <rect key={i} x="29.5" y="7" width="5" height="11" rx="2.5" fill="#ffb94a" transform={`rotate(${i * 45} 32 32)`} />
        ))}
      </g>
      <circle cx="32" cy="32" r="13.5" fill="#ffd23f" />
      <circle cx="27.5" cy="30.5" r="1.8" fill="#5a3c00" />
      <circle cx="36.5" cy="30.5" r="1.8" fill="#5a3c00" />
      <path d="M27.5 36c2.6 2.8 6.4 2.8 9 0" stroke="#5a3c00" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <clipPath id="logo-clip">
        <circle cx="32" cy="32" r="31" />
      </clipPath>
      <path clipPath="url(#logo-clip)" d="M0 48c6-4 12-4 19-1s13 3 19 0 13-3 26 0v16H0Z" fill="#5ab8f5" />
    </svg>
  );
}
