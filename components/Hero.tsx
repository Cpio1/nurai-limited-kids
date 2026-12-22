"use client";

import { motion } from "framer-motion";
import { CalendarHeart, Heart, Languages, ShieldCheck, Sparkles, Sprout, Users, Utensils } from "lucide-react";
import { whatsappLink } from "@/lib/contacts";
import { mainPhoto } from "@/lib/photos";
import { scrollToSection } from "@/lib/scroll";
import { WhatsAppIcon } from "./BrandIcons";
import { Balloon, Bird, Cloud, Sparkle, Star, Sun } from "./decor/Shapes";
import { KindergartenScene } from "./decor/KindergartenScene";
import { useLanguage } from "./LanguageProvider";
import { Photo } from "./Photo";

const FACT_STYLES = [
  { icon: Users, tone: "bg-sky-soft text-sky-deep" },
  { icon: Utensils, tone: "bg-peach-soft text-peach-deep" },
  { icon: Languages, tone: "bg-sun-soft text-sun-deep" },
  { icon: Sparkles, tone: "bg-leaf-soft text-leaf-deep" },
];

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="home"
      aria-labelledby="home-title"
      className="relative isolate overflow-hidden bg-gradient-to-b from-[#cdeaff] via-sky-soft to-paper pt-[calc(var(--header-h)+1.75rem)] pb-10 lg:pt-[calc(var(--header-h)+3rem)] lg:pb-14 short:pt-[calc(var(--header-h)+1.75rem)] short:pb-10"
    >
      {/* Небо: солнце, облака, звёздочки, птички */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <Sun className="absolute -top-16 -right-16 size-56 sm:size-72 lg:-top-20 lg:-right-10 lg:size-80" />
        <Cloud className="absolute top-[22%] -left-16 w-40 animate-drift opacity-90 sm:w-56" />
        <Cloud className="absolute top-[12%] left-[38%] hidden w-36 animate-drift-slow opacity-80 lg:block" />
        <Cloud className="absolute bottom-[18%] -right-10 w-44 animate-drift-slow opacity-90 lg:bottom-[30%]" />
        <Star className="absolute top-[30%] left-[46%] size-5 animate-twinkle" />
        <Star className="absolute top-[64%] left-[6%] size-4 animate-twinkle [animation-delay:1.2s]" color="#ffb07a" />
        <Sparkle className="absolute top-[18%] left-[8%] size-6 animate-twinkle [animation-delay:.6s]" />
        <Sparkle className="absolute bottom-[26%] left-[52%] hidden size-5 animate-twinkle [animation-delay:2s] lg:block" color="#ffd23f" />
        <Bird className="absolute top-[16%] left-[28%] hidden w-8 animate-float-slow opacity-70 lg:block" />
        <Bird className="absolute top-[21%] left-[32%] hidden w-5 animate-float opacity-60 lg:block" />
        {/* Мягкая волна внизу */}
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-16 w-full lg:h-24">
          <path d="M0 70c180-40 360-50 560-20s400 50 600 18 220-30 280-24v76H0Z" fill="#fff5d1" opacity=".7" />
          <path d="M0 92c200-30 420-34 640-10s420 28 560 6 200-10 240-8v40H0Z" fill="#fffdf7" />
        </svg>
      </div>

      <div className="container-page">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
          {/* Текст */}
          <div className="relative text-center lg:text-left">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease }}
              className="inline-flex items-center gap-2 rounded-full bg-white/85 px-4 py-2 text-sm font-extrabold text-sun-deep shadow-soft ring-1 ring-sun/40"
            >
              <Sun className="size-5" spin={false} />
              {t.hero.badge}
            </motion.span>

            <motion.h1
              id="home-title"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05, ease }}
              className="mt-5 font-black tracking-tight text-ink"
            >
              <span className="block text-lg font-extrabold text-sky-deep sm:text-xl">{t.common.orgPrefix}</span>
              <span className="mt-1 block text-[2.6rem] leading-[1.02] min-[400px]:text-5xl sm:text-6xl lg:text-[4.1rem] short:text-[3.6rem]">
                <span className="relative inline-block">
                  <span className="relative z-10 bg-gradient-to-r from-[#c4520f] via-[#d9680c] to-[#b4501c] bg-clip-text pb-1 text-transparent">{t.common.name}</span>
                  <svg aria-hidden="true" viewBox="0 0 300 20" preserveAspectRatio="none" className="absolute inset-x-1 -bottom-1 h-3 w-[calc(100%-0.5rem)] sm:h-4">
                    <path d="M4 14C60 4 120 4 160 10s90 6 136-6" stroke="#ffc93c" strokeWidth="8" strokeLinecap="round" fill="none" />
                  </svg>
                </span>
              </span>
              {t.common.orgSuffix && <span className="mt-1 block text-lg font-extrabold text-sky-deep sm:text-xl">{t.common.orgSuffix}</span>}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12, ease }}
              className="mt-4 text-xl leading-snug font-extrabold text-ink sm:text-2xl"
            >
              {t.hero.subtitle}
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18, ease }}
              className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg lg:mx-0"
            >
              {t.hero.text}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease }}
              className="mt-7 flex flex-col justify-center gap-3 min-[420px]:flex-row lg:justify-start"
            >
              <a href={whatsappLink(t.whatsapp.enrollMessage)} target="_blank" rel="noopener noreferrer" className="btn btn-sun min-h-14 px-7 text-[1.05rem]">
                <CalendarHeart className="size-5" strokeWidth={2.5} aria-hidden="true" />
                {t.hero.enroll}
              </a>
              <a
                href="#contacts"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("contacts");
                }}
                className="btn btn-ghost min-h-14 px-7 text-[1.05rem]"
              >
                <WhatsAppIcon className="size-5 text-wa-deep" />
                {t.hero.contact}
              </a>
            </motion.div>
          </div>

          {/* Иллюстрация / фото */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease }}
            className="relative mx-auto w-full max-w-[520px] px-3 sm:px-6 lg:max-w-none lg:px-4"
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              <Balloon className="absolute -top-6 left-0 w-10 animate-float sm:w-14" color="#ff8fab" />
              <Balloon className="absolute -top-2 left-8 w-8 animate-float-slow [animation-delay:1s] sm:left-12 sm:w-11" color="#7cc8f8" />
              <Balloon className="absolute -right-1 bottom-16 w-9 animate-float-slow [animation-delay:.5s] sm:w-12" color="#ffd23f" />
            </div>
            <div className="relative overflow-hidden rounded-[2.5rem] border-[6px] border-white bg-white shadow-lift sm:rounded-[3rem] sm:border-8">
              {mainPhoto ? (
                <div className="aspect-[16/10]">
                  <Photo photo={mainPhoto} alt={t.photos[mainPhoto.id] ?? t.hero.photoAlt} priority position={mainPhoto.focus} sizes="(min-width: 1024px) 560px, 92vw" />
                </div>
              ) : (
                <KindergartenScene className="block h-auto w-full" />
              )}
            </div>

            {/* Плавающие ярлычки */}
            <FloatChip className="top-[8%] -left-1 sm:-left-3" delay={0.5} icon={<Heart className="size-4" fill="currentColor" aria-hidden="true" />} tone="text-berry-deep bg-berry-soft">
              {t.hero.chips.care}
            </FloatChip>
            {/* На фото ярлычок «Развитие» опускаем на нижнюю рамку, чтобы он не закрывал детей */}
            <FloatChip className={mainPhoto ? "-right-1 -bottom-3 sm:right-[6%]" : "top-[44%] -right-1 sm:-right-3"} delay={0.65} icon={<Sprout className="size-4" strokeWidth={2.6} aria-hidden="true" />} tone="text-leaf-deep bg-leaf-soft">
              {t.hero.chips.growth}
            </FloatChip>
            <FloatChip className={mainPhoto ? "-bottom-3 left-0 sm:left-[6%]" : "-bottom-3 left-[10%]"} delay={0.8} icon={<ShieldCheck className="size-4" strokeWidth={2.6} aria-hidden="true" />} tone="text-sky-deep bg-sky-soft">
              {t.hero.chips.safety}
            </FloatChip>
          </motion.div>
        </div>

        {/* Краткие преимущества */}
        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:mt-14 lg:grid-cols-4 short:mt-10">
          {t.hero.facts.map((fact, i) => {
            const { icon: Icon, tone } = FACT_STYLES[i];
            return (
              <motion.li
                key={i}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.35 + i * 0.08, ease }}
                className="flex items-center gap-3 rounded-3xl bg-white/90 p-3 shadow-soft ring-1 ring-white backdrop-blur sm:p-4"
              >
                <span className={`grid size-11 shrink-0 place-items-center rounded-2xl sm:size-12 ${tone}`}>
                  <Icon className="size-5 sm:size-6" strokeWidth={2.3} aria-hidden="true" />
                </span>
                <span className="min-w-0 text-[14px] leading-snug font-extrabold text-ink sm:text-base">{fact}</span>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function FloatChip({
  children,
  className,
  icon,
  tone,
  delay,
}: {
  children: React.ReactNode;
  className: string;
  icon: React.ReactNode;
  tone: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 18, delay }}
      className={`absolute ${className}`}
    >
      <div className="flex animate-float items-center gap-2 rounded-full bg-white py-1.5 pr-3.5 pl-1.5 text-sm font-extrabold text-ink shadow-lift sm:text-[15px]" style={{ animationDelay: `${delay * 2}s` }}>
        <span className={`grid size-7 place-items-center rounded-full ${tone}`}>{icon}</span>
        {children}
      </div>
    </motion.div>
  );
}
