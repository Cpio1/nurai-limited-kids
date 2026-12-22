"use client";

import { BookOpen, Blocks, ChefHat, Dices, Drama, Fan, Flower2, Grid3x3, GraduationCap, Presentation, Puzzle, Ruler, Shapes } from "lucide-react";
import { educationPhotos } from "@/lib/photos";
import { Balloon, Sparkle, Star } from "./decor/Shapes";
import { useLanguage } from "./LanguageProvider";
import { PhotoStrip } from "./PhotoStrip";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const PROCESS = [
  { icon: BookOpen, bg: "bg-sky-deep", soft: "bg-sky-soft" },
  { icon: Puzzle, bg: "bg-leaf-deep", soft: "bg-leaf-soft" },
  { icon: ChefHat, bg: "bg-peach-deep", soft: "bg-peach-soft" },
  { icon: Drama, bg: "bg-berry-deep", soft: "bg-berry-soft" },
];
const MATERIAL_ICONS = [Flower2, Grid3x3, Ruler, Blocks, Shapes, Fan, Presentation, Dices];
const MATERIAL_TONES = [
  "bg-berry-soft text-berry-deep",
  "bg-sky-soft text-sky-deep",
  "bg-sun-soft text-sun-deep",
  "bg-leaf-soft text-leaf-deep",
  "bg-peach-soft text-peach-deep",
  "bg-sky-soft text-sky-deep",
  "bg-sun-soft text-sun-deep",
  "bg-berry-soft text-berry-deep",
];

export function Education() {
  const { t } = useLanguage();

  return (
    <section id="education" aria-labelledby="education-title" className="section-pad relative isolate overflow-hidden bg-sky-soft">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <Balloon className="absolute top-10 left-[4%] hidden w-12 animate-float-slow md:block" color="#ffd23f" />
        <Balloon className="absolute top-24 right-[5%] w-9 animate-float sm:w-11" color="#ff8fab" />
        <Sparkle className="absolute bottom-[20%] left-[8%] size-6 animate-twinkle" />
        <Star className="absolute right-[10%] bottom-[12%] size-5 animate-twinkle [animation-delay:1s]" />
      </div>

      <div className="container-page">
        <SectionHeading id="education" eyebrow={t.education.eyebrow} title={t.education.title} lead={t.education.lead} icon={GraduationCap} tone="leaf" />

        <Reveal>
          <h3 className="mb-4 text-center text-lg font-black text-ink sm:text-xl lg:text-left">{t.education.processTitle}</h3>
        </Reveal>
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {t.education.process.map((item, i) => {
            const { icon: Icon, bg, soft } = PROCESS[i];
            return (
              <Reveal as="li" key={item} delay={i * 0.07} className="card group relative flex flex-col items-start overflow-hidden p-4 transition-transform duration-300 hover:-translate-y-1 sm:p-5">
                <span aria-hidden="true" className={`absolute -right-8 -bottom-8 size-28 rounded-full ${soft} transition-transform duration-500 group-hover:scale-125`} />
                <span className={`relative grid size-12 place-items-center rounded-2xl text-white shadow-soft sm:size-14 ${bg}`}>
                  <Icon className="size-6 sm:size-7" strokeWidth={2.2} aria-hidden="true" />
                </span>
                <span className="relative mt-3.5 hyphens-auto text-[15px] leading-snug font-extrabold text-ink sm:text-[17px]">{item}</span>
              </Reveal>
            );
          })}
        </ul>

        <PhotoStrip photos={educationPhotos} className="mt-5 lg:mt-7" />

        <Reveal delay={0.05} className="mt-5 rounded-[2rem] bg-white p-5 shadow-soft sm:p-7 lg:mt-7">
          <div className="flex flex-col items-center gap-2 text-center sm:flex-row sm:text-left">
            <h3 className="text-lg font-black text-ink sm:text-xl">{t.education.materialsTitle}</h3>
            <span aria-hidden="true" className="hidden h-1 flex-1 rounded-full bg-[repeating-linear-gradient(90deg,#ffd23f_0_10px,transparent_10px_18px)] sm:block" />
          </div>
          <ul className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-3">
            {t.education.materials.map((m, i) => {
              const Icon = MATERIAL_ICONS[i];
              return (
                <li key={m} className="flex items-center gap-3 rounded-2xl bg-paper p-3 ring-1 ring-sky-soft transition-colors hover:bg-sun-soft/60">
                  <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${MATERIAL_TONES[i]}`}>
                    <Icon className="size-5" strokeWidth={2.3} aria-hidden="true" />
                  </span>
                  <span className="text-[14.5px] leading-snug font-bold text-ink">{m}</span>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
