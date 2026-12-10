"use client";

import { Bot, Check, Lightbulb, Palette, Sparkles } from "lucide-react";
import { clubPhoto } from "@/lib/photos";
import { PotteryArt, RobotArt } from "./decor/ClubArt";
import { Flower, Star } from "./decor/Shapes";
import { useLanguage } from "./LanguageProvider";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const STYLES: Record<string, { icon: typeof Bot; badge: string; chip: string; why: string; Art: typeof RobotArt }> = {
  robotics: { icon: Bot, badge: "bg-sky-deep text-white", chip: "bg-sky-soft text-sky-deep", why: "bg-sky-soft", Art: RobotArt },
  pottery: { icon: Palette, badge: "bg-peach-deep text-white", chip: "bg-peach-soft text-peach-deep", why: "bg-peach-soft", Art: PotteryArt },
};

export function Clubs() {
  const { t } = useLanguage();

  return (
    <section id="clubs" aria-labelledby="clubs-title" className="section-pad relative isolate overflow-hidden bg-paper">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <Flower className="absolute top-14 left-[5%] size-9 animate-sway" petal="#ffb07a" />
        <Flower className="absolute right-[4%] bottom-14 size-10 animate-sway [animation-delay:1.5s]" petal="#7cc8f8" />
        <Star className="absolute top-[30%] right-[8%] size-5 animate-twinkle" />
      </div>

      <div className="container-page">
        <SectionHeading id="clubs" eyebrow={t.clubs.eyebrow} title={t.clubs.title} lead={t.clubs.lead} icon={Sparkles} tone="peach" />

        <ul className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {t.clubs.items.map((club, i) => {
            const s = STYLES[club.id];
            const photo = clubPhoto(club.id);
            const Icon = s.icon;
            return (
              <Reveal as="li" key={club.id} delay={i * 0.12} className="card group flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift">
                <div className="relative aspect-[16/10] overflow-hidden lg:aspect-[16/9]">
                  {photo ? (
                    <Photo photo={photo} alt={club.title} sizes="(min-width: 768px) 560px, 92vw" className="transition-transform duration-700 group-hover:scale-105" />
                  ) : (
                    <s.Art className="h-full w-full transition-transform duration-700 group-hover:scale-105" />
                  )}
                  <span className={`absolute top-4 left-4 grid size-12 place-items-center rounded-2xl shadow-lift ring-4 ring-white/70 ${s.badge}`}>
                    <Icon className="size-6" strokeWidth={2.4} aria-hidden="true" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-7">
                  <h3 className="text-2xl font-black text-ink sm:text-[1.7rem]">{club.title}</h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-ink-soft sm:text-base">{club.text}</p>

                  <p className="mt-5 text-xs font-black tracking-wider text-ink-soft uppercase">{t.clubs.developsLabel}</p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {club.develops.map((d) => (
                      <li key={d} className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-extrabold ${s.chip}`}>
                        <Check className="size-3.5" strokeWidth={3.2} aria-hidden="true" />
                        {d}
                      </li>
                    ))}
                  </ul>

                  <div className={`mt-5 flex gap-3 rounded-2xl p-4 ${s.why}`}>
                    <Lightbulb className="mt-0.5 size-5 shrink-0 text-sun-deep" strokeWidth={2.4} aria-hidden="true" />
                    <p className="text-[15px] leading-snug">
                      <span className="font-black text-ink">{t.clubs.whyLabel}: </span>
                      <span className="text-ink-soft">{club.why}</span>
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
