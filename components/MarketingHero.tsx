"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import type { Copy } from "@/lib/i18n";
import { getTemplateStyle } from "@/lib/theme";

interface Props {
  copy: Copy;
}

const EASE = [0.23, 1, 0.32, 1] as const;
const ROTATE_MS = 5600;

export default function MarketingHero({ copy }: Props) {
  const reduce = useReducedMotion();
  const { hero } = copy;
  const { showcase } = hero;
  const items = showcase.items;

  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedSlotBySite, setSelectedSlotBySite] = useState<Record<string, number>>({
    "padel-bali": 1,
    "yoga-bali": 1,
  });
  const [paused, setPaused] = useState(false);
  const [resetTick, setResetTick] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const safeIndex = activeIndex < items.length ? activeIndex : 0;
  const activeItem = items[safeIndex] ?? items[0];
  const activeStyle = getTemplateStyle(activeItem.template);

  const defaultSlotIndex = Math.max(
    0,
    activeItem.slots.findIndex((s) => s.state === "open"),
  );
  const rawSlotIndex = selectedSlotBySite[activeItem.id] ?? defaultSlotIndex;
  const activeSlot =
    activeItem.slots[rawSlotIndex]?.state === "open"
      ? activeItem.slots[rawSlotIndex]
      : activeItem.slots[defaultSlotIndex];

  useEffect(() => {
    if (paused || reduce || items.length <= 1) return;
    if (typeof window === "undefined") return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const timer = window.setInterval(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, ROTATE_MS);

    return () => window.clearInterval(timer);
  }, [paused, reduce, items.length, resetTick]);

  const selectTab = (index: number) => {
    setActiveIndex(index);
    setResetTick((n) => n + 1);
  };

  const selectSlot = (siteId: string, idx: number) => {
    setSelectedSlotBySite((prev) => ({ ...prev, [siteId]: idx }));
    setPaused(true);
  };

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = items.length;
    if (count === 0) return;

    let nextIndex: number | null = null;
    if (e.key === "ArrowRight") nextIndex = (index + 1) % count;
    else if (e.key === "ArrowLeft") nextIndex = (index - 1 + count) % count;
    else if (e.key === "Home") nextIndex = 0;
    else if (e.key === "End") nextIndex = count - 1;

    if (nextIndex !== null) {
      e.preventDefault();
      selectTab(nextIndex);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const container: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: reduce ? 0 : 0.06,
        delayChildren: reduce ? 0 : 0.08,
      },
    },
  };

  const item: Variants = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 16 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0.01 : 0.55, ease: EASE },
    },
  };

  const isDarkHeroBand = activeStyle.heroBand === "solid";

  return (
    <section className="relative isolate flex min-h-svh flex-col justify-center overflow-hidden border-b border-white/10 bg-facet-900">
      {/* Crossfading vertical venue scene */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-facet-900">
        <AnimatePresence initial={false}>
          <motion.img
            key={activeItem.id}
            src={activeItem.photo}
            alt=""
            aria-hidden="true"
            initial={reduce ? { opacity: 1 } : { opacity: 0, scale: 1.02 }}
            animate={{ opacity: 0.45, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.6, ease: EASE }}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        </AnimatePresence>
      </div>

      {/* Controlled tonal overlays */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-facet-900 via-facet-900/92 to-facet-900/75"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-facet-900 via-facet-900/45 to-facet-900/70"
      />

      {/* Single crystal refraction band */}
      <div
        aria-hidden="true"
        className="facet-band pointer-events-none absolute inset-0 -z-10 opacity-70"
      />

      {/* Main 12-column asymmetric shell */}
      <div className="mx-auto w-full max-w-shell px-6 pt-28 pb-14 sm:px-8 sm:pt-32 md:px-10 md:pb-20 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column - value proposition & proof rail */}
          <motion.div
            className="lg:col-span-6"
            variants={container}
            initial="hidden"
            animate="show"
          >
            <motion.div variants={item} className="inline-flex items-center gap-2.5">
              <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rotate-45 bg-facet-400" />
              <span className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-facet-300">
                {hero.eyebrow}
              </span>
            </motion.div>

            <motion.h1
              variants={item}
              className="mt-5 font-display text-[2.125rem] font-semibold leading-[1.08] tracking-[-0.02em] text-white [text-wrap:balance] sm:text-4xl md:text-5xl lg:text-[3.35rem]"
            >
              {hero.title}
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-5 max-w-xl font-body text-base leading-relaxed text-white/75 md:text-lg"
            >
              {hero.subtitle}
            </motion.p>

            <motion.div
              variants={item}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <Link
                href="/trial"
                className="inline-flex items-center justify-center rounded-full bg-facet-600 px-7 py-3.5 font-body text-sm font-semibold text-white transition-colors duration-150 hover:bg-facet-500 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-facet-300"
              >
                {hero.ctaPrimary}
              </Link>

              <Link
                href={activeItem.href}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/[0.05] px-6 py-3.5 font-body text-sm font-semibold text-white transition-colors duration-150 hover:border-white/45 hover:bg-white/10 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-facet-300"
              >
                <span>
                  {hero.ctaDemo}: {activeItem.tab}
                </span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  className="shrink-0"
                >
                  <path
                    d="M4.5 11.5L11.5 4.5M11.5 4.5H5.75M11.5 4.5V10.25"
                    stroke="currentColor"
                    strokeWidth={1.75}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>

              <a
                href="#harga"
                className="inline-flex items-center justify-center gap-1.5 rounded-full px-3 py-2.5 font-body text-sm font-medium text-white/70 transition-colors duration-150 hover:text-white active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-facet-300"
              >
                <span>{hero.ctaGhost}</span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  className="shrink-0"
                >
                  <path
                    d="M8 3.5V12.5M8 12.5L4.5 9M8 12.5L11.5 9"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </motion.div>

            <motion.dl
              variants={item}
              className="mt-10 grid grid-cols-1 gap-5 border-t border-white/[0.12] pt-7 sm:grid-cols-3 sm:gap-6"
            >
              {hero.proofs.map((proof) => (
                <div key={proof.label} className="min-w-0">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-facet-300">
                    {proof.label}
                  </dt>
                  <dd className="mt-1.5 font-display text-sm font-semibold text-white">
                    {proof.value}
                  </dd>
                  <dd className="mt-1 font-body text-xs leading-relaxed text-white/55">
                    {proof.note}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </motion.div>

          {/* Right column - interactive direct booking site preview */}
          <motion.div
            className="lg:col-span-6"
            initial={reduce ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0.01 : 0.6, ease: EASE, delay: reduce ? 0 : 0.14 }}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                setPaused(false);
              }
            }}
          >
            {/* Switcher for live tenant themes */}
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div
                role="tablist"
                aria-label={showcase.tabsLabel}
                className="inline-flex rounded-full border border-white/15 bg-white/[0.06] p-1 backdrop-blur-sm"
              >
                {items.map((entry, idx) => {
                  const isActive = idx === safeIndex;
                  const entryStyle = getTemplateStyle(entry.template);
                  return (
                    <button
                      key={entry.id}
                      ref={(el) => {
                        tabRefs.current[idx] = el;
                      }}
                      type="button"
                      role="tab"
                      id={`hero-site-tab-${entry.id}`}
                      aria-selected={isActive}
                      aria-controls={`hero-site-panel-${entry.id}`}
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => selectTab(idx)}
                      onKeyDown={(e) => handleTabKeyDown(e, idx)}
                      className={
                        "relative inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-body text-xs font-medium transition-colors duration-150 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-facet-300 " +
                        (isActive ? "bg-white text-facet-900" : "text-white/70 hover:text-white")
                      }
                    >
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: entryStyle.primary }}
                      />
                      <span>{entry.tab}</span>
                    </button>
                  );
                })}
              </div>

              <span className="font-mono text-[11px] text-white/55">{activeItem.styleTag}</span>
            </div>

            {/* Browser window frame */}
            <div className="overflow-hidden rounded-card border border-white/20 bg-paper shadow-device">
              {/* Browser top bar */}
              <div className="flex items-center justify-between gap-3 border-b border-hairline bg-white px-4 py-2.5">
                <div aria-hidden="true" className="flex shrink-0 items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-surface" />
                  <span className="h-2.5 w-2.5 rounded-full bg-surface" />
                  <span className="h-2.5 w-2.5 rounded-full bg-surface" />
                </div>

                <div className="flex min-w-0 flex-1 items-center justify-center">
                  <span className="truncate rounded-full border border-hairline bg-paper px-3 py-1 font-mono text-[11px] text-ink/70">
                    {activeItem.domain}
                  </span>
                </div>

                <Link
                  href={activeItem.href}
                  className="shrink-0 whitespace-nowrap font-body text-[11px] font-medium text-facet-600 transition-colors duration-150 hover:text-facet-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-facet-600"
                >
                  {showcase.openLiveSite}
                </Link>
              </div>

              {/* Live tenant booking canvas driven by TEMPLATE_STYLE */}
              <div
                role="tabpanel"
                id={`hero-site-panel-${activeItem.id}`}
                aria-labelledby={`hero-site-tab-${activeItem.id}`}
                className="transition-colors duration-200"
                style={{
                  backgroundColor: activeStyle.bg,
                  color: activeStyle.ink,
                  fontFamily: activeStyle.fontBody,
                }}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeItem.id}
                    initial={reduce ? { opacity: 1 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: reduce ? 0.01 : 0.22, ease: EASE }}
                  >
                    {/* Mini tenant hero band */}
                    <div
                      className="relative overflow-hidden px-5 pt-4 pb-5"
                      style={{
                        backgroundColor: activeStyle.heroBg,
                        color: activeStyle.heroInk,
                      }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={activeItem.photo}
                        alt=""
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
                        style={{ opacity: isDarkHeroBand ? 0.24 : 0.14 }}
                      />
                      {isDarkHeroBand ? (
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0"
                          style={{
                            background:
                              "linear-gradient(120deg, rgba(7,26,18,0.92) 0%, rgba(7,26,18,0.68) 100%)",
                          }}
                        />
                      ) : (
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0"
                          style={{
                            background:
                              "linear-gradient(120deg, rgba(237,241,230,0.94) 0%, rgba(250,248,244,0.78) 100%)",
                          }}
                        />
                      )}

                      <div className="relative">
                        {/* Mini tenant nav */}
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span
                              className="inline-flex h-6 w-6 items-center justify-center font-mono text-[10px] font-semibold text-white"
                              style={{
                                backgroundColor: activeStyle.primary,
                                borderRadius: `${Math.min(activeStyle.radius, 9999)}px`,
                              }}
                            >
                              {activeItem.badge}
                            </span>
                            <span className="text-xs font-semibold">{activeItem.brand}</span>
                          </div>
                          <span
                            className="text-[11px]"
                            style={{ opacity: isDarkHeroBand ? 0.72 : 0.65 }}
                          >
                            {activeItem.location}
                          </span>
                        </div>

                        {/* Mini tenant headline */}
                        <p
                          className="mt-4 max-w-md text-xl sm:text-2xl"
                          style={{
                            fontFamily: activeStyle.fontDisplay,
                            fontWeight: activeStyle.headlineWeight,
                            letterSpacing: activeStyle.headlineTracking,
                            lineHeight: activeStyle.headlineLeading,
                            textTransform:
                              activeStyle.headlineCase === "uppercase" ? "uppercase" : "none",
                          }}
                        >
                          {activeItem.headline}
                        </p>
                        <p
                          className="mt-1.5 max-w-md text-xs leading-relaxed"
                          style={{ opacity: isDarkHeroBand ? 0.78 : 0.72 }}
                        >
                          {activeItem.subline}
                        </p>
                      </div>
                    </div>

                    {/* Interactive slot picker inside tenant site */}
                    <div className="px-5 py-4">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="text-xs font-semibold"
                          style={{ color: activeStyle.ink }}
                        >
                          {showcase.availableLabel}
                        </span>
                        <span
                          className="font-mono text-[11px] tabular-nums"
                          style={{ color: activeStyle.ink, opacity: 0.55 }}
                        >
                          {activeItem.dateLabel}
                        </span>
                      </div>

                      <div className="mt-3 grid grid-cols-2 gap-2">
                        {activeItem.slots.map((slot, sIdx) => {
                          const isFull = slot.state === "full";
                          const isSelected = !isFull && activeSlot?.time === slot.time;
                          return (
                            <button
                              key={`${activeItem.id}-${slot.time}`}
                              type="button"
                              disabled={isFull}
                              onClick={() => selectSlot(activeItem.id, sIdx)}
                              className="flex flex-col border px-3 py-2.5 text-left transition-colors duration-150 active:scale-[0.985] disabled:cursor-not-allowed disabled:opacity-45"
                              style={{
                                borderRadius: `${Math.min(activeStyle.radius, 14)}px`,
                                backgroundColor: isSelected
                                  ? activeStyle.tint
                                  : activeStyle.surface,
                                borderColor: isSelected
                                  ? activeStyle.primary
                                  : activeStyle.border,
                              }}
                            >
                              <div className="flex w-full items-center justify-between gap-2">
                                <span
                                  className="font-mono text-xs font-semibold tabular-nums"
                                  style={{ color: activeStyle.ink }}
                                >
                                  {slot.time}
                                </span>
                                <span
                                  className="text-[10px] font-medium"
                                  style={{
                                    color: isSelected
                                      ? activeStyle.primary
                                      : activeStyle.ink,
                                    opacity: isSelected ? 1 : 0.55,
                                  }}
                                >
                                  {slot.meta}
                                </span>
                              </div>
                              <div className="mt-1 flex w-full items-baseline justify-between gap-2">
                                <span
                                  className="truncate text-[11px]"
                                  style={{ color: activeStyle.ink, opacity: 0.72 }}
                                >
                                  {slot.label}
                                </span>
                                <span
                                  className="shrink-0 text-[11px] font-semibold tabular-nums"
                                  style={{ color: activeStyle.ink }}
                                >
                                  {slot.price}
                                </span>
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      {/* Bottom booking action bar */}
                      <div
                        className="mt-4 flex items-center justify-between gap-3 border-t pt-3.5"
                        style={{ borderColor: activeStyle.border }}
                      >
                        <div className="min-w-0">
                          <span
                            className="block text-[10px]"
                            style={{ color: activeStyle.ink, opacity: 0.55 }}
                          >
                            {showcase.selectedSlotLabel}
                          </span>
                          <span
                            className="block truncate text-xs font-semibold tabular-nums"
                            style={{ color: activeStyle.ink }}
                          >
                            {activeSlot.time} · {activeSlot.label} · {activeSlot.price}
                          </span>
                        </div>

                        <Link
                          href={activeItem.href}
                          className="shrink-0 px-4 py-2 text-xs font-semibold text-white transition-opacity duration-150 hover:opacity-90 active:scale-[0.98]"
                          style={{
                            backgroundColor: activeStyle.primary,
                            borderRadius: `${activeStyle.btnRadius}px`,
                            textTransform:
                              activeStyle.button === "caps" ? "uppercase" : "none",
                            letterSpacing:
                              activeStyle.button === "caps" ? "0.05em" : "0",
                          }}
                        >
                          {activeItem.cta}
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
