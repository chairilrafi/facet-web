"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** delay sebelum animasi (detik) */
  delay?: number;
  /** jarak geser awal (px) */
  y?: number;
  /** durasi (detik) */
  duration?: number;
  /** elemen pembungkus */
  as?: "div" | "section" | "article" | "li" | "figure" | "header";
  /** tampilkan sekali saja (default true) */
  once?: boolean;
  /** margin trigger viewport */
  amount?: number;
}

/**
 * Reveal — fade + geser vertikal saat masuk viewport.
 * Menghormati `prefers-reduced-motion`: animasi jadi instan, tanpa geser.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
  duration = 0.7,
  as = "div",
  once = true,
  amount = 0.2,
}: RevealProps) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as];

  return (
    <MotionTag
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration: reduce ? 0.01 : duration, ease: EASE, delay: reduce ? 0 : delay }}
    >
      {children}
    </MotionTag>
  );
}

/**
 * RevealGroup — container dengan stagger untuk anak-anak `RevealItem`.
 */
export function RevealGroup({
  children,
  className,
  stagger = 0.08,
  delay = 0,
  once = true,
  amount = 0.15,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
  once?: boolean;
  amount?: number;
}) {
  const reduce = useReducedMotion();

  const container: Variants = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduce ? 0 : stagger, delayChildren: reduce ? 0 : delay },
    },
  };

  return (
    <motion.div
      className={className}
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount }}
    >
      {children}
    </motion.div>
  );
}

/** Anak dari `RevealGroup`. */
export function RevealItem({
  children,
  className,
  style,
  y = 20,
  duration = 0.6,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
  y?: number;
  duration?: number;
  as?: "div" | "article" | "li" | "figure";
}) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as];

  const item: Variants = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0.01 : duration, ease: EASE },
    },
  };

  return (
    <MotionTag className={className} style={style} variants={item}>
      {children}
    </MotionTag>
  );
}
