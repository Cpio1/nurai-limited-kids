"use client";

import { BedDouble, Building2, BriefcaseBusiness, Cctv, ChefHat, DoorOpen, Droplets, Shirt, Stethoscope, Tent, ToyBrick, Trees } from "lucide-react";
import { infrastructurePhotos } from "@/lib/photos";
import { Cloud, Sparkle } from "./decor/Shapes";
import { useLanguage } from "./LanguageProvider";
import { PhotoStrip } from "./PhotoStrip";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const ITEMS = [
  { icon: Droplets, tone: "bg-sky-soft text-sky-deep" },
  { icon: Cctv, tone: "bg-berry-soft text-berry-deep" },
  { icon: BriefcaseBusiness, tone: "bg-sun-soft text-sun-deep" },
  { icon: Stethoscope, tone: "bg-leaf-soft text-leaf-deep" },
  { icon: ChefHat, tone: "bg-peach-soft text-peach-deep" },
  { icon: ToyBrick, tone: "bg-sky-soft text-sky-deep" },
  { icon: DoorOpen, tone: "bg-sun-soft text-sun-deep" },
  { icon: Shirt, tone: "bg-berry-soft text-berry-deep" },
  { icon: BedDouble, tone: "bg-leaf-soft text-leaf-deep" },
  { icon: Trees, tone: "bg-leaf-soft text-leaf-deep" },
  { icon: Tent, tone: "bg-peach-soft text-peach-deep" },
];

export function Infrastructure() {
  const { t } = useLanguage();

  return (
    <section id="infrastructure" aria-labelledby="infrastructure-title" className="section-pad relative isolate overflow-hidden bg-sky-soft">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <Cloud className="absolute top-6 -right-12 w-48 animate-drift-slow" />
        <Cloud className="absolute bottom-10 -left-14 w-44 animate-drift" />
        <Sparkle className="absolute top-[40%] left-[3%] size-5 animate-twinkle" color="#ffc93c" />
      </div>

      <div className="container-page">
        <SectionHeading id="infrastructure" eyebrow={t.infrastructure.eyebrow} title={t.infrastructure.title} lead={t.infrastructure.lead} icon={Building2} tone="sky" />

        <ul className="grid grid-cols-1 gap-3 min-[460px]:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {t.infrastructure.items.map((item, i) => {
            const { icon: Icon, tone } = ITEMS[i];
            const last = i === t.infrastructure.items.length - 1;
            return (
              <Reveal
                as="li"
                key={item.title}
                delay={(i % 4) * 0.06}
                y={18}
                className={`card group flex items-start gap-3.5 p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-5 ${
                  last ? "min-[460px]:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <span className={`grid size-12 shrink-0 place-items-center rounded-2xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6 ${tone}`}>
                  <Icon className="size-6" strokeWidth={2.2} aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-base leading-tight font-black text-ink sm:text-[17px]">{item.title}</span>
                  <span className="mt-1 block text-[14.5px] leading-snug text-ink-soft">{item.text}</span>
                </span>
              </Reveal>
            );
          })}
          {/* 12-я ячейка сетки на десктопе: солнечная карточка с площадью здания */}
          <Reveal as="li" delay={0.2} className="hidden overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-sun to-peach p-5 text-ink shadow-soft lg:flex lg:flex-col lg:justify-center">
            <span className="text-4xl font-black">315 м²</span>
            <span className="mt-1 text-[15px] leading-snug font-bold">{t.about.stats[0].label}</span>
          </Reveal>
        </ul>

        <PhotoStrip photos={infrastructurePhotos} className="mt-5 lg:mt-7" />
      </div>
    </section>
  );
}
