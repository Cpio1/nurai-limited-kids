/**
 * Декоративный переход между секциями: мягкая волна цвета следующей секции
 * поверх фона предыдущей. Три варианта формы, чтобы переходы не повторялись.
 */
const PATHS = [
  "M0 38c120 26 240 26 360 6s240-36 360-20 240 40 360 30 240-34 360-30v46H0Z",
  "M0 22c160 30 320 34 480 14S800 0 960 18s320 36 480 14v38H0Z",
  "M0 44c90-20 200-36 320-24s220 38 360 34 260-40 400-38 240 20 360 30v24H0Z",
];

type Props = { from: string; to: string; variant?: 0 | 1 | 2; flip?: boolean; className?: string };

export function Wave({ from, to, variant = 0, flip = false, className = "" }: Props) {
  return (
    <div aria-hidden="true" className={`relative -mb-px leading-[0] ${className}`} style={{ background: from }}>
      <svg
        viewBox="0 0 1440 70"
        preserveAspectRatio="none"
        className={`block h-8 w-full sm:h-12 lg:h-16 ${flip ? "-scale-x-100" : ""}`}
        focusable="false"
      >
        <path d={PATHS[variant]} fill={to} />
      </svg>
    </div>
  );
}
