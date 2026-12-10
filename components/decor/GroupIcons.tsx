/** Иллюстрации групп: росток → цветок → деревце (рост ребёнка). */
export function GroupIllustration({ index, className = "" }: { index: number; className?: string }) {
  if (index === 0)
    return (
      <svg viewBox="0 0 120 120" className={className} aria-hidden="true" focusable="false">
        <circle cx="60" cy="60" r="56" fill="#fff5d1" />
        <path d="M24 92c10-8 22-10 36-10s26 2 36 10v6H24Z" fill="#c98b5a" opacity=".35" />
        <path d="M60 90V58" stroke="#3fae73" strokeWidth="6" strokeLinecap="round" />
        <path d="M60 66c-4-14-16-20-28-18 2 13 12 21 28 18Z" fill="#7fd1a0" />
        <path d="M60 60c4-15 16-22 30-20-2 15-14 23-30 20Z" fill="#5fc28a" />
        <circle cx="92" cy="30" r="10" fill="#ffd23f" />
      </svg>
    );
  if (index === 1)
    return (
      <svg viewBox="0 0 120 120" className={className} aria-hidden="true" focusable="false">
        <circle cx="60" cy="60" r="56" fill="#e5f4ff" />
        <path d="M60 98V60" stroke="#3fae73" strokeWidth="6" strokeLinecap="round" />
        <path d="M60 84c-8-10-18-12-26-8 6 9 15 12 26 8Z" fill="#7fd1a0" />
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <ellipse key={a} cx="60" cy="34" rx="9" ry="14" fill="#ff9fb5" transform={`rotate(${a} 60 48)`} />
        ))}
        <circle cx="60" cy="48" r="11" fill="#ffc93c" />
        <circle cx="56" cy="44" r="3.5" fill="#fff" opacity=".7" />
      </svg>
    );
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true" focusable="false">
      <circle cx="60" cy="60" r="56" fill="#fff0e5" />
      <rect x="54" y="62" width="12" height="38" rx="6" fill="#c98b5a" />
      <circle cx="60" cy="46" r="28" fill="#7fd1a0" />
      <circle cx="42" cy="56" r="16" fill="#5fc28a" />
      <circle cx="78" cy="56" r="16" fill="#5fc28a" />
      <circle cx="52" cy="38" r="5" fill="#ff8fab" />
      <circle cx="70" cy="48" r="5" fill="#ffd23f" />
      <circle cx="58" cy="60" r="5" fill="#ff8fab" />
      <path d="M86 20l3 6 6 1-4.5 4 1 6-5.5-3-5.5 3 1-6L77 27l6-1Z" fill="#ffc93c" />
    </svg>
  );
}
