import type { LucideIcon } from "lucide-react";
import { Reveal } from "./Reveal";

type Props = {
  id: string;
  eyebrow: string;
  title: string;
  lead?: string;
  icon: LucideIcon;
  /** Цвет значка-чипа над заголовком. */
  tone?: "sun" | "sky" | "peach" | "leaf" | "berry";
  align?: "center" | "left";
};

const TONES = {
  sun: "bg-sun-soft text-sun-deep ring-sun/40",
  sky: "bg-sky-soft text-sky-deep ring-sky/40",
  peach: "bg-peach-soft text-peach-deep ring-peach/50",
  leaf: "bg-leaf-soft text-leaf-deep ring-leaf/50",
  berry: "bg-berry-soft text-berry-deep ring-berry/40",
};

export function SectionHeading({ id, eyebrow, title, lead, icon: Icon, tone = "sun", align = "center" }: Props) {
  const center = align === "center";
  return (
    <Reveal className={`mb-9 lg:mb-12 short:mb-9 ${center ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}`}>
      <span className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-extrabold ring-1 ${TONES[tone]}`}>
        <Icon className="size-4" strokeWidth={2.5} aria-hidden="true" />
        {eyebrow}
      </span>
      <h2 id={`${id}-title`} className="mt-4 text-[2rem] leading-[1.1] font-black tracking-tight text-ink sm:text-4xl lg:text-[2.85rem]">
        {title}
      </h2>
      {lead && <p className={`mt-4 text-base leading-relaxed text-ink-soft sm:text-lg ${center ? "mx-auto max-w-2xl" : ""}`}>{lead}</p>}
    </Reveal>
  );
}
