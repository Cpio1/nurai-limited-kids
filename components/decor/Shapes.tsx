/**
 * Декоративные детские элементы «Солнечной страны»: облака, солнце, звёзды, цветы, птички, шарики, радуга.
 * Все — чистый SVG, aria-hidden, не мешают клику (pointer-events-none задаётся снаружи).
 */
type SvgProps = { className?: string; style?: React.CSSProperties };

export function Cloud({ className, style, tone = "#ffffff" }: SvgProps & { tone?: string }) {
  return (
    <svg viewBox="0 0 200 110" className={className} style={style} aria-hidden="true" focusable="false">
      <path
        d="M46 96c-21 0-36-13-36-31 0-17 14-30 32-30 2 0 4 0 6 .5C55 18 72 8 92 8c25 0 45 16 49 38 3-1 7-1.5 10-1.5 20 0 37 13 37 30.5S172 96 151 96H46Z"
        fill={tone}
      />
      <path d="M40 92c-12-2-21-9-24-19 9 8 22 11 36 11h98c12 0 23-4 30-11-4 12-17 19-31 19Z" fill="#cfe9fb" opacity=".55" />
    </svg>
  );
}

export function Sun({ className, style, spin = true }: SvgProps & { spin?: boolean }) {
  return (
    <svg viewBox="0 0 200 200" className={className} style={style} aria-hidden="true" focusable="false">
      <g className={spin ? "origin-center animate-spin-slow" : undefined} style={{ transformBox: "fill-box" }}>
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={i} x="94" y="6" width="12" height="34" rx="6" fill={i % 2 ? "#ffd75e" : "#ffb94a"} transform={`rotate(${i * 30} 100 100)`} />
        ))}
      </g>
      <circle cx="100" cy="100" r="58" fill="#ffd23f" />
      <circle cx="100" cy="100" r="58" fill="url(#sun-shine)" />
      <circle cx="80" cy="94" r="6" fill="#5a3c00" />
      <circle cx="120" cy="94" r="6" fill="#5a3c00" />
      <circle cx="70" cy="112" r="9" fill="#ff9e7a" opacity=".55" />
      <circle cx="130" cy="112" r="9" fill="#ff9e7a" opacity=".55" />
      <path d="M86 116c8 9 20 9 28 0" stroke="#5a3c00" strokeWidth="6" strokeLinecap="round" fill="none" />
      <defs>
        <radialGradient id="sun-shine" cx=".35" cy=".3" r=".75">
          <stop offset="0" stopColor="#fff6c4" stopOpacity=".9" />
          <stop offset=".55" stopColor="#ffd23f" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

export function Star({ className, style, color = "#ffc93c" }: SvgProps & { color?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} style={style} aria-hidden="true" focusable="false">
      <path
        d="M20 3.5c1 0 1.8.6 2.2 1.5l3.6 8 8.7 1c2 .2 2.8 2.7 1.3 4l-6.5 5.9 1.8 8.6c.4 2-1.7 3.5-3.4 2.5L20 30.6 12.3 35c-1.7 1-3.8-.5-3.4-2.5l1.8-8.6L4.2 18c-1.5-1.3-.7-3.8 1.3-4l8.7-1 3.6-8c.4-.9 1.2-1.5 2.2-1.5Z"
        fill={color}
      />
    </svg>
  );
}

export function Sparkle({ className, style, color = "#ffffff" }: SvgProps & { color?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} style={style} aria-hidden="true" focusable="false">
      <path d="M20 2c1.5 9 5 13 18 18-13 5-16.5 9-18 18-1.5-9-5-13-18-18 13-5 16.5-9 18-18Z" fill={color} />
    </svg>
  );
}

export function Flower({ className, style, petal = "#ff9fb5", center = "#ffc93c" }: SvgProps & { petal?: string; center?: string }) {
  return (
    <svg viewBox="0 0 60 60" className={className} style={style} aria-hidden="true" focusable="false">
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="30" cy="15" rx="9.5" ry="13" fill={petal} transform={`rotate(${a} 30 30)`} />
      ))}
      <circle cx="30" cy="30" r="9" fill={center} />
      <circle cx="27" cy="27" r="3" fill="#fff" opacity=".6" />
    </svg>
  );
}

export function Bird({ className, style, color = "#1d679f" }: SvgProps & { color?: string }) {
  return (
    <svg viewBox="0 0 60 26" className={className} style={style} aria-hidden="true" focusable="false">
      <path d="M3 18C10 8 20 7 30 17 40 7 50 8 57 18" stroke={color} strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Balloon({ className, style, color = "#ff8fab" }: SvgProps & { color?: string }) {
  return (
    <svg viewBox="0 0 60 120" className={className} style={style} aria-hidden="true" focusable="false">
      <path d="M30 66c3 10-6 16-1 26s-4 14-1 24" stroke="#8aa4bf" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <path d="M30 4C14 4 4 17 4 32c0 18 15 32 26 34 11-2 26-16 26-34C56 17 46 4 30 4Z" fill={color} />
      <path d="M26 66h8l-2 5h-4Z" fill={color} />
      <ellipse cx="20" cy="22" rx="5" ry="9" fill="#fff" opacity=".45" transform="rotate(20 20 22)" />
    </svg>
  );
}

export function Rainbow({ className, style }: SvgProps) {
  const bands = ["#ff9fb5", "#ffb07a", "#ffd23f", "#8fdcaa", "#7cc8f8"];
  return (
    <svg viewBox="0 0 300 160" className={className} style={style} aria-hidden="true" focusable="false">
      {bands.map((c, i) => (
        <path key={c} d={`M${20 + i * 16} 155a${130 - i * 16} ${130 - i * 16} 0 0 1 ${260 - i * 32} 0`} stroke={c} strokeWidth="16" fill="none" strokeLinecap="round" />
      ))}
    </svg>
  );
}

export function Heart({ className, style, color = "#ff8fab" }: SvgProps & { color?: string }) {
  return (
    <svg viewBox="0 0 40 36" className={className} style={style} aria-hidden="true" focusable="false">
      <path d="M20 34S2 23 2 11.5C2 5.6 6.5 2 11.4 2c3.7 0 6.6 2 8.6 5 2-3 4.9-5 8.6-5C33.5 2 38 5.6 38 11.5 38 23 20 34 20 34Z" fill={color} />
    </svg>
  );
}

/** Мягкое пятно для фона карточек и иллюстраций. */
export function Blob({ className, style, color = "#fff5d1" }: SvgProps & { color?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} style={style} aria-hidden="true" focusable="false">
      <path
        d="M44.7 -58.5C57.5 -50.6 67 -37.3 71.6 -22.3 76.2 -7.3 75.9 9.4 69.7 23.4 63.5 37.4 51.4 48.7 37.6 57.2 23.8 65.7 8.3 71.4 -7.5 72.1 -23.3 72.8 -39.4 68.5 -51.6 58.8 -63.8 49.1 -72.1 34 -74.9 18.1 -77.7 2.2 -75 -14.5 -67.6 -28.5 -60.2 -42.5 -48.1 -53.8 -34.6 -61.4 -21.1 -69 -6.1 -72.9 7.7 -71.3 21.5 -69.7 31.9 -66.4 44.7 -58.5Z"
        transform="translate(100 100)"
        fill={color}
      />
    </svg>
  );
}
