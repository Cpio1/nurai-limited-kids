"use client";

import { Building2, HeartHandshake, Languages, MapPin, ShieldCheck, Sofa, Sparkles, Smile } from "lucide-react";
import { aboutPhoto } from "@/lib/photos";
import { Flower, Heart, Rainbow, Sparkle } from "./decor/Shapes";
import { useLanguage } from "./LanguageProvider";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const VALUE_STYLES = [
  { icon: ShieldCheck, tone: "bg-sky-soft text-sky-deep", ring: "hover:ring-sky-light" },
  { icon: Sofa, tone: "bg-peach-soft text-peach-deep", ring: "hover:ring-peach-light" },
  { icon: Sparkles, tone: "bg-sun-soft text-sun-deep", ring: "hover:ring-sun-light" },
  { icon: HeartHandshake, tone: "bg-berry-soft text-berry-deep", ring: "hover:ring-berry/40" },
];
const DETAIL_ICONS = [MapPin, Building2, Languages];
const STAT_TONES = ["text-sky-deep bg-sky-soft", "text-peach-deep bg-peach-soft", "text-leaf-deep bg-leaf-soft", "text-sun-deep bg-sun-soft"];

export function About() {
  const { t } = useLanguage();

  return (
    <section id="about" aria-labelledby="about-title" className="section-pad relative isolate overflow-hidden bg-paper">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <Flower className="absolute top-10 right-[6%] size-10 animate-sway" />
        <Flower className="absolute bottom-16 left-[3%] hidden size-8 animate-sway [animation-delay:1s] sm:block" petal="#7cc8f8" />
        <Sparkle className="absolute top-[38%] left-[4%] size-5 animate-twinkle" color="#ffc93c" />
        <Heart className="absolute right-[3%] bottom-[30%] hidden size-6 animate-float lg:block" />
      </div>

      <div className="container-page">
        <SectionHeading id="about" eyebrow={t.about.eyebrow} title={t.about.title} icon={Smile} tone="berry" />

        <div className="grid items-start gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
          <div>
            <Reveal>
              <p className="text-lg leading-relaxed font-bold text-ink sm:text-xl">{t.about.lead}</p>
              <p className="mt-4 text-base leading-relaxed text-ink-soft sm:text-[17px]">{t.about.text}</p>
            </Reveal>

            <Reveal delay={0.1}>
              <dl className="mt-7 space-y-3">
                {t.about.details.map((d, i) => {
                  const Icon = DETAIL_ICONS[i];
                  return (
                    <div key={d.title} className="flex gap-3.5 rounded-2xl bg-white p-3.5 shadow-soft sm:p-4">
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sun-soft text-sun-deep">
                        <Icon className="size-5" strokeWidth={2.3} aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <dt className="text-xs font-extrabold tracking-wide text-ink-soft uppercase">{d.title}</dt>
                        <dd className="mt-0.5 text-[15px] leading-snug font-bold text-ink sm:text-base">{d.text}</dd>
                      </div>
                    </div>
                  );
                })}
              </dl>
            </Reveal>
          </div>

          <div>
            {aboutPhoto && (
              <Reveal className="relative mb-5">
                <div className="aspect-[16/10] overflow-hidden rounded-[2rem] border-[6px] border-white shadow-lift">
                  <Photo photo={aboutPhoto} alt={t.photos[aboutPhoto.id] ?? t.about.photoAlt} position={aboutPhoto.focus} sizes="(min-width: 1024px) 540px, 92vw" />
                </div>
                {/* мультяшная наклейка-радуга на уголке фото */}
                <Rainbow aria-hidden="true" className="pointer-events-none absolute -right-3 -bottom-4 w-24 drop-shadow-[0_6px_10px_rgb(29_103_159/0.2)] sm:w-28" />
              </Reveal>
            )}
            {/* Цифры */}
            <ul className="grid grid-cols-2 gap-3 sm:gap-4">
              {t.about.stats.map((s, i) => (
                <Reveal as="li" key={s.label} delay={i * 0.07} className="card relative overflow-hidden p-4 sm:p-5">
                  <span aria-hidden="true" className={`absolute -top-6 -right-6 size-20 rounded-full opacity-70 ${STAT_TONES[i]}`} />
                  <p className="relative flex flex-wrap items-baseline gap-x-1.5">
                    <span className={`text-3xl font-black sm:text-4xl ${STAT_TONES[i].split(" ")[0]}`}>{s.value}</span>
                    <span className="text-base font-extrabold text-ink">{s.unit}</span>
                  </p>
                  <p className="relative mt-1 text-sm leading-snug font-semibold text-ink-soft sm:text-[15px]">{s.label}</p>
                </Reveal>
              ))}
            </ul>
            {!aboutPhoto && (
              <Reveal delay={0.15} className="relative mt-4 overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-sky-soft via-white to-sun-soft p-5 shadow-soft ring-1 ring-white sm:mt-5 sm:p-6">
                <Rainbow className="absolute -right-6 -bottom-3 w-40 opacity-90 sm:w-48" />
                <p className="relative max-w-[70%] text-xl leading-tight font-black text-ink sm:text-2xl">{t.common.tagline}</p>
                <p className="relative mt-2 max-w-[62%] text-[15px] leading-snug font-semibold text-ink-soft">{t.hero.subtitle}</p>
              </Reveal>
            )}
          </div>
        </div>

        {/* Ценности */}
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {t.about.values.map((v, i) => {
            const { icon: Icon, tone, ring } = VALUE_STYLES[i];
            return (
              <Reveal as="li" key={v.title} delay={i * 0.08} className={`card group p-5 ring-2 ring-transparent transition-all duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-6 ${ring}`}>
                <span className={`grid size-14 place-items-center rounded-[1.2rem] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 ${tone}`}>
                  <Icon className="size-7" strokeWidth={2.2} aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg leading-tight font-black text-ink">{v.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{v.text}</p>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
