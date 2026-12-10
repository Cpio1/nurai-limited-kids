/** Иллюстрации кружков (показываются, пока нет фото clubs/robotics.* и clubs/pottery.*). */
export function RobotArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 220" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true" focusable="false">
      <rect width="320" height="220" fill="#e5f4ff" />
      <circle cx="270" cy="40" r="60" fill="#fff" opacity=".6" />
      <circle cx="40" cy="200" r="70" fill="#a9dcff" opacity=".5" />
      {/* шестерёнки */}
      <g fill="#a9dcff">
        <circle cx="62" cy="62" r="22" />
        {Array.from({ length: 8 }, (_, i) => (
          <rect key={i} x="57" y="30" width="10" height="12" rx="3" transform={`rotate(${i * 45} 62 62)`} />
        ))}
        <circle cx="62" cy="62" r="8" fill="#e5f4ff" />
      </g>
      <g fill="#ffd23f">
        <circle cx="262" cy="150" r="16" />
        {Array.from({ length: 8 }, (_, i) => (
          <rect key={i} x="258" y="126" width="8" height="10" rx="2.5" transform={`rotate(${i * 45} 262 150)`} />
        ))}
        <circle cx="262" cy="150" r="6" fill="#e5f4ff" />
      </g>
      {/* робот */}
      <g>
        <path d="M160 34v-14" stroke="#1d679f" strokeWidth="5" strokeLinecap="round" />
        <circle cx="160" cy="16" r="8" fill="#ff8fab" />
        <rect x="110" y="34" width="100" height="74" rx="26" fill="#5ab8f5" />
        <rect x="122" y="48" width="76" height="46" rx="18" fill="#fff" />
        <circle cx="145" cy="68" r="8" fill="#24324d" />
        <circle cx="175" cy="68" r="8" fill="#24324d" />
        <circle cx="148" cy="65" r="2.5" fill="#fff" />
        <circle cx="178" cy="65" r="2.5" fill="#fff" />
        <path d="M150 82c6 5 14 5 20 0" stroke="#24324d" strokeWidth="4" strokeLinecap="round" fill="none" />
        <rect x="100" y="60" width="12" height="24" rx="6" fill="#1d679f" />
        <rect x="208" y="60" width="12" height="24" rx="6" fill="#1d679f" />
        <rect x="122" y="114" width="76" height="64" rx="20" fill="#ffc93c" />
        <rect x="138" y="128" width="44" height="22" rx="8" fill="#fff5d1" />
        <circle cx="149" cy="139" r="4" fill="#ff8fab" />
        <circle cx="160" cy="139" r="4" fill="#5ab8f5" />
        <circle cx="171" cy="139" r="4" fill="#7fd1a0" />
        <path d="M122 132c-16 4-24 14-26 28" stroke="#5ab8f5" strokeWidth="10" strokeLinecap="round" fill="none" />
        <path d="M198 132c16-4 26-14 30-28" stroke="#5ab8f5" strokeWidth="10" strokeLinecap="round" fill="none" />
        <circle cx="96" cy="164" r="9" fill="#1d679f" />
        <circle cx="230" cy="100" r="9" fill="#1d679f" />
        <rect x="134" y="178" width="18" height="22" rx="6" fill="#1d679f" />
        <rect x="168" y="178" width="18" height="22" rx="6" fill="#1d679f" />
      </g>
      <path d="M0 204h320v16H0Z" fill="#a9dcff" />
    </svg>
  );
}

export function PotteryArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 220" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true" focusable="false">
      <rect width="320" height="220" fill="#fff0e5" />
      <circle cx="50" cy="40" r="60" fill="#fff" opacity=".6" />
      <circle cx="290" cy="190" r="70" fill="#ffd2b3" opacity=".55" />
      {/* гончарный круг */}
      <ellipse cx="160" cy="186" rx="96" ry="18" fill="#c98b5a" />
      <ellipse cx="160" cy="180" rx="96" ry="18" fill="#e3a873" />
      <ellipse cx="160" cy="178" rx="62" ry="10" fill="#d4935e" />
      {/* ваза */}
      <path d="M128 176c-14-20-16-44-2-62 8-10 8-20 2-30h64c-6 10-6 20 2 30 14 18 12 42-2 62Z" fill="#ffb07a" />
      <path d="M126 84h68" stroke="#b4501c" strokeWidth="8" strokeLinecap="round" />
      <path d="M125 128c22 8 48 8 70 0" stroke="#fff5d1" strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M130 146c20 7 40 7 60 0" stroke="#ff8fab" strokeWidth="5" strokeLinecap="round" fill="none" />
      <circle cx="146" cy="112" r="4" fill="#fff5d1" />
      <circle cx="160" cy="114" r="4" fill="#fff5d1" />
      <circle cx="174" cy="112" r="4" fill="#fff5d1" />
      <ellipse cx="140" cy="122" rx="5" ry="16" fill="#fff" opacity=".35" />
      {/* маленькие изделия */}
      <path d="M40 190c-6-10-6-22 2-30h28c8 8 8 20 2 30Z" fill="#7cc8f8" />
      <path d="M40 160h32" stroke="#1d679f" strokeWidth="5" strokeLinecap="round" />
      <path d="M246 192c-10-4-14-16-8-24h40c6 8 2 20-8 24Z" fill="#ffd23f" />
      <path d="M236 168h44" stroke="#8a5d00" strokeWidth="5" strokeLinecap="round" />
      {/* брызги-звёздочки */}
      <path d="M232 52l4 9 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1Z" fill="#ffc93c" />
      <circle cx="84" cy="92" r="6" fill="#ff8fab" />
      <circle cx="252" cy="104" r="5" fill="#7cc8f8" />
    </svg>
  );
}
