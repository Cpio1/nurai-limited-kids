/**
 * Иллюстрация «Солнечная страна»: одноэтажный домик детского сада под радугой.
 * Показывается на главном экране, пока в проект не добавлено фото main-page.*.
 * Людей и детей не рисуем — только здание, природу и праздничные детали.
 */
export function KindergartenScene({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 440" className={className} role="presentation" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="scene-clip">
          <rect width="520" height="440" rx="56" />
        </clipPath>
        <linearGradient id="scene-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a9dcff" />
          <stop offset=".75" stopColor="#e5f4ff" />
        </linearGradient>
        <linearGradient id="scene-roof" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffb07a" />
          <stop offset="1" stopColor="#ff8f5a" />
        </linearGradient>
      </defs>

      <g clipPath="url(#scene-clip)">
        <rect width="520" height="440" fill="url(#scene-sky)" />

        {/* Радуга */}
        {["#ff9fb5", "#ffb07a", "#ffd23f", "#8fdcaa", "#7cc8f8"].map((c, i) => (
          <path key={c} d={`M${60 + i * 18} 330a${200 - i * 18} ${200 - i * 18} 0 0 1 ${400 - i * 36} 0`} stroke={c} strokeWidth="18" fill="none" opacity=".9" />
        ))}

        {/* Облака */}
        <g fill="#fff">
          <path d="M70 120c-14 0-24-8-24-19s10-19 22-19h3c4-12 15-19 28-19 16 0 28 11 30 25 13 0 23 8 23 18 0 9-9 14-20 14Z" />
          <path d="M370 86c-10 0-18-6-18-14s7-14 16-14h2c3-9 11-14 21-14 12 0 21 8 22 18 9 0 17 6 17 13 0 7-7 11-15 11Z" opacity=".95" />
        </g>

        {/* Холмы */}
        <path d="M-10 350c70-40 150-46 230-26s150 26 310-18v150H-10Z" fill="#bfe8c9" />
        <path d="M-10 380c110-34 200-30 290-10s170 14 250-6v90H-10Z" fill="#9fdcb4" />

        {/* Деревья */}
        <g>
          <rect x="70" y="282" width="12" height="62" rx="6" fill="#c98b5a" />
          <circle cx="76" cy="268" r="36" fill="#7fd1a0" />
          <circle cx="62" cy="258" r="10" fill="#a6e3bd" />
          <rect x="440" y="290" width="11" height="54" rx="5.5" fill="#c98b5a" />
          <circle cx="446" cy="278" r="30" fill="#8fdcaa" />
          <circle cx="436" cy="270" r="8" fill="#b6ebc8" />
        </g>

        {/* Здание: одноэтажный детский сад */}
        <g>
          <rect x="122" y="232" width="276" height="124" rx="14" fill="#fffaf0" />
          <rect x="122" y="332" width="276" height="24" rx="8" fill="#ffe7b0" />
          <path d="M100 240 260 150l160 90c6 3.5 3.5 12-3.4 12H103.4c-6.9 0-9.4-8.5-3.4-12Z" fill="url(#scene-roof)" />
          <path d="M120 238 260 160l140 78" stroke="#fff" strokeOpacity=".55" strokeWidth="5" fill="none" strokeLinecap="round" />
          {/* Эмблема-солнышко на фронтоне */}
          <circle cx="260" cy="204" r="24" fill="#fff5d1" />
          {Array.from({ length: 8 }, (_, i) => (
            <rect key={i} x="257" y="184" width="6" height="9" rx="3" fill="#ffb94a" transform={`rotate(${i * 45} 260 204)`} />
          ))}
          <circle cx="260" cy="204" r="10" fill="#ffd23f" />

          {/* Окна */}
          {[150, 324].map((x) => (
            <g key={x}>
              <rect x={x} y="260" width="46" height="46" rx="14" fill="#fff" />
              <rect x={x + 5} y="265" width="36" height="36" rx="10" fill="#7cc8f8" />
              <path d={`M${x + 23} 265v36M${x + 5} 283h36`} stroke="#fff" strokeWidth="4" />
              <path d={`M${x + 10} 272l9-4`} stroke="#fff" strokeOpacity=".8" strokeWidth="3" strokeLinecap="round" />
              <rect x={x - 3} y="306" width="52" height="9" rx="4.5" fill="#ffb07a" />
              <circle cx={x + 10} cy="303" r="5" fill="#ff9fb5" />
              <circle cx={x + 23} cy="301" r="5" fill="#ffd23f" />
              <circle cx={x + 36} cy="303" r="5" fill="#ff9fb5" />
            </g>
          ))}

          {/* Дверь */}
          <path d="M232 356v-62a28 28 0 0 1 56 0v62Z" fill="#ffc93c" />
          <path d="M240 356v-58a20 20 0 0 1 40 0v58Z" fill="#ffd75e" />
          <circle cx="272" cy="326" r="4" fill="#8a5d00" />
          <path d="M226 356h68" stroke="#ffb07a" strokeWidth="6" strokeLinecap="round" />
        </g>

        {/* Дорожка */}
        <path d="M236 358c-10 30-36 52-70 82h190c-34-30-58-52-68-82Z" fill="#ffe1c7" />

        {/* Цветы */}
        {[
          [112, 372, "#ff9fb5"],
          [140, 392, "#ffd23f"],
          [380, 376, "#ff9fb5"],
          [408, 398, "#7cc8f8"],
          [96, 404, "#ffb07a"],
        ].map(([x, y, c]) => (
          <g key={`${x}-${y}`}>
            <path d={`M${x} ${y}v16`} stroke="#5fb987" strokeWidth="3" strokeLinecap="round" />
            {[0, 72, 144, 216, 288].map((a) => (
              <ellipse key={a} cx={x as number} cy={(y as number) - 6} rx="4" ry="6" fill={c as string} transform={`rotate(${a} ${x} ${y})`} />
            ))}
            <circle cx={x as number} cy={y as number} r="3.5" fill="#fff5d1" />
          </g>
        ))}
      </g>
    </svg>
  );
}
