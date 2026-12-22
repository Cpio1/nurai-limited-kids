"use client";

import { Bed, Check, Shirt, ToyBrick, Tent, Users } from "lucide-react";
import { groupPhotos } from "@/lib/photos";
import { GroupIllustration } from "./decor/GroupIcons";
import { Cloud, Star } from "./decor/Shapes";
import { useLanguage } from "./LanguageProvider";
import { PhotoStrip } from "./PhotoStrip";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const CARD_STYLES = [
  { top: "from-sun-light to-sun", tag: "bg-sun-soft text-sun-deep", num: "bg-sun text-ink" },
  { top: "from-sky-light to-sky", tag: "bg-sky-soft text-sky-deep", num: "bg-sky-deep text-white" },
  { top: "from-peach-light to-peach", tag: "bg-peach-soft text-peach-deep", num: "bg-peach-deep text-white" },
];
const FEATURE_ICONS = [Shirt, ToyBrick, Bed, Tent];

export function Groups() {
  const { t } = useLanguage();

  return (
    <section id="groups" aria-labelledby="groups-title" className="section-pad relative isolate overflow-hidden bg-sun-soft">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <Cloud className="absolute top-8 -left-12 w-40 animate-drift opacity-90" />
        <Cloud className="absolute -right-10 bottom-12 w-48 animate-drift-slow opacity-90" />
        <Star className="absolute top-16 right-[12%] size-6 animate-twinkle" color="#ffb07a" />
        <Star className="absolute bottom-[40%] left-[7%] size-4 animate-twinkle [animation-delay:1.4s]" color="#7cc8f8" />
      </div>

      <div className="container-page">
        <SectionHeading id="groups" eyebrow={t.groups.eyebrow} title={t.groups.title} lead={t.groups.lead} icon={Users} tone="sky" />

        <ul className="grid gap-5 md:grid-cols-3 lg:gap-6">
          {t.groups.items.map((g, i) => {
            const s = CARD_STYLES[i];
            return (
              <Reveal as="li" key={g.title} delay={i * 0.1} className="card group relative flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift">
                <div className={`relative h-24 bg-gradient-to-br sm:h-28 ${s.top}`}>
                  <svg aria-hidden="true" viewBox="0 0 400 40" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px h-8 w-full">
                    <path d="M0 22c60-18 120-18 200 0s140 18 200 0v18H0Z" fill="#fff" />
                  </svg>
                  <span className={`absolute top-4 left-4 grid size-9 place-items-center rounded-full text-sm font-black shadow-soft ${s.num}`}>{i + 1}</span>
                </div>
                <GroupIllustration index={i} className="relative -mt-16 ml-auto mr-5 size-24 drop-shadow-[0_10px_16px_rgb(29_103_159/0.18)] transition-transform duration-500 group-hover:-rotate-6 sm:size-28" />
                <div className="mt-1 flex flex-1 flex-col px-5 pb-6 sm:px-6">
                  <h3 className="text-xl font-black text-ink sm:text-2xl">{g.title}</h3>
                  <p className="mt-2.5 flex-1 text-[15px] leading-relaxed text-ink-soft sm:text-base">{g.text}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {g.tags.map((tag) => (
                      <li key={tag} className={`rounded-full px-3 py-1 text-[13px] font-extrabold ${s.tag}`}>
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </ul>

        <Reveal delay={0.1} className="mt-6 rounded-[1.75rem] bg-white/80 p-5 shadow-soft ring-1 ring-white sm:p-6 lg:mt-8">
          <p className="text-center text-sm font-black tracking-wide text-sky-deep uppercase lg:text-left">{t.groups.inEach}</p>
          {/* Фото групповых помещений — рядом со списком на десктопе, лентой над ним на телефоне */}
          <div className={groupPhotos.length ? "mt-3.5 flex flex-col-reverse gap-3 lg:grid lg:grid-cols-[1fr_auto] lg:items-center lg:gap-5" : "mt-3.5"}>
          <ul className={`grid gap-2.5 sm:grid-cols-2 ${groupPhotos.length ? "" : "lg:grid-cols-4"}`}>
            {t.groups.features.map((f, i) => {
              const Icon = FEATURE_ICONS[i];
              return (
                <li key={f} className="flex items-center gap-3 rounded-2xl bg-sky-soft/70 p-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white text-sky-deep shadow-soft">
                    <Icon className="size-[18px]" strokeWidth={2.4} aria-hidden="true" />
                  </span>
                  <span className="text-[15px] leading-snug font-bold text-ink">{f}</span>
                  <Check className="ml-auto size-4 shrink-0 text-leaf-deep" strokeWidth={3} aria-hidden="true" />
                </li>
              );
            })}
          </ul>
          <PhotoStrip photos={groupPhotos} bleed={false} height="h-[clamp(140px,22svh,170px)] lg:h-[150px]" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
