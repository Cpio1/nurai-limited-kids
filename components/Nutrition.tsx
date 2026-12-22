"use client";

import { Apple, CalendarCheck, ChefHat, Cookie, Milk, Soup, UtensilsCrossed, Warehouse } from "lucide-react";
import { foodPhoto } from "@/lib/photos";
import { Flower, Sparkle } from "./decor/Shapes";
import { useLanguage } from "./LanguageProvider";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const MEALS = [
  { icon: Milk, tone: "bg-sun text-ink" },
  { icon: Apple, tone: "bg-berry text-ink" },
  { icon: Soup, tone: "bg-peach text-ink" },
  { icon: Cookie, tone: "bg-sun-light text-ink" },
  { icon: UtensilsCrossed, tone: "bg-sky-light text-ink" },
];
const FACT_ICONS = [CalendarCheck, ChefHat, Warehouse];

export function Nutrition() {
  const { t } = useLanguage();

  return (
    <section id="nutrition" aria-labelledby="nutrition-title" className="section-pad relative isolate overflow-hidden bg-peach-soft">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <span className="absolute -top-24 -left-24 size-72 rounded-full bg-sun-soft/80 blur-2xl" />
        <span className="absolute -right-24 -bottom-24 size-80 rounded-full bg-white/70 blur-2xl" />
        <Flower className="absolute top-12 right-[6%] size-9 animate-sway" petal="#ffd23f" center="#ff8fab" />
        <Sparkle className="absolute bottom-[18%] left-[5%] size-6 animate-twinkle" color="#ffb07a" />
      </div>

      <div className="container-page">
        <SectionHeading id="nutrition" eyebrow={t.nutrition.eyebrow} title={t.nutrition.title} lead={t.nutrition.lead} icon={Soup} tone="peach" />

        {/* Пять приёмов пищи: на телефоне — вертикальная «дорожка дня», на десктопе — ряд карточек */}
        <ol className="relative grid gap-3 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
          <span aria-hidden="true" className="absolute top-12 right-[10%] left-[10%] hidden border-t-4 border-dotted border-peach lg:block" />
          <span aria-hidden="true" className="absolute top-6 bottom-6 left-[2.15rem] border-l-4 border-dotted border-peach sm:hidden" />
          {t.nutrition.meals.map((meal, i) => {
            const { icon: Icon, tone } = MEALS[i];
            return (
              <Reveal
                as="li"
                key={meal.title}
                delay={i * 0.08}
                y={20}
                className={`relative flex items-center gap-4 rounded-[1.5rem] bg-white p-3.5 shadow-soft transition-transform duration-300 hover:-translate-y-1 sm:p-4 lg:flex-col lg:p-5 lg:text-center ${
                  i === 4 ? "sm:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <span className={`relative grid size-14 shrink-0 place-items-center rounded-full shadow-[0_4px_0_rgb(0_0_0/0.08)] ring-4 ring-white lg:size-16 ${tone}`}>
                  <Icon className="size-7" strokeWidth={2.1} aria-hidden="true" />
                  <span className="absolute -top-1 -right-1 grid size-6 place-items-center rounded-full bg-ink text-xs font-black text-white">{i + 1}</span>
                </span>
                <span className="min-w-0">
                  <span className="block text-lg leading-tight font-black text-ink">{meal.title}</span>
                  <span className="mt-1 block text-sm leading-snug font-semibold text-ink-soft">{meal.text}</span>
                </span>
              </Reveal>
            );
          })}
        </ol>

        <div className={`mt-8 grid gap-4 lg:mt-10 ${foodPhoto ? "lg:grid-cols-[1fr_1.1fr] lg:items-stretch" : ""}`}>
          {foodPhoto && (
            <Reveal className="overflow-hidden rounded-[2rem] border-[6px] border-white shadow-lift">
              <div className="aspect-[16/10] h-full">
                <Photo photo={foodPhoto} alt={t.photos[foodPhoto.id] ?? t.nutrition.photoAlt} position={foodPhoto.focus} sizes="(min-width: 1024px) 520px, 92vw" />
              </div>
            </Reveal>
          )}
          <ul className={`grid gap-3 sm:gap-4 ${foodPhoto ? "" : "md:grid-cols-3"}`}>
            {t.nutrition.facts.map((f, i) => {
              const Icon = FACT_ICONS[i];
              return (
                <Reveal as="li" key={f.title} delay={i * 0.08} className="flex gap-4 rounded-[1.5rem] bg-white/85 p-4 shadow-soft ring-1 ring-white sm:p-5">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-peach-soft text-peach-deep">
                    <Icon className="size-6" strokeWidth={2.2} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-base font-black text-ink sm:text-lg">{f.title}</span>
                    <span className="mt-1 block text-[15px] leading-snug text-ink-soft">{f.text}</span>
                  </span>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
