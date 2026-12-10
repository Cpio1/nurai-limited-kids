"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  /** Задержка в секундах (для каскадного появления карточек). */
  delay?: number;
  /** Смещение снизу, px. */
  y?: number;
  as?: "div" | "li" | "article";
};

/** Плавное появление при прокрутке. */
export function Reveal({ children, className, delay = 0, y = 26, as = "div" }: Props) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}
