"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { getTemplateStyle, type TemplateStyle } from "@/lib/theme";
import type { Copy } from "@/lib/i18n";
import { Reveal } from "./Reveal";

interface Props {
  copy: Copy;
}

type ThemeItem = Copy["theme"]["items"][number];

const AUTO_MS = 6500;

/** Jarak/rotasi tiap posisi relatif terhadap kartu aktif. */
const OFFSET = [
  { x: -74, rotate: -14, scale: 0.82, y: 26, opacity: 0.55 },
  { x: 0, rotate: -1.5, scale: 1, y: 0, opacity: 1 },
  { x: 74, rotate: 14, scale: 0.82, y: 26, opacity: 0.55 },
];

export default function ThemeShowcase({ copy }: Props) {
  const t = copy.theme;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = t.items.length;
  const timer = useRef<number | null>(null);

  const go = useCallback((next: number) => setIndex(((next % count) + count) % count), [count]);

  useEffect(() => {
    if (paused || count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    timer.current = window.setInterval(() => setIndex((i) => (i + 1) % count), AUTO_MS);
    return () => {
      if (timer.current) window.clearInterval(timer.current);
    };
  }, [paused, count]);

  return (
    <section id="tema" className="relative overflow-hidden bg-paper py-24 md:py-28">
      {/* ambient glow di bawah deck — rendah kroma, bukan gradient AI */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 -z-0 hidden h-[520px] w-[820px] -translate-y-1/2 translate-x-1/4 rounded-full opacity-60 blur-[120px] md:block"
        style={{ background: "radial-gradient(ellipse at center, rgba(30,58,138,0.14), transparent 70%)" }}
      />

      <div className="relative mx-auto max-w-shell px-6 md:px-10">
        <div className="grid items-center gap-14 md:grid-cols-[minmax(0,38fr)_minmax(0,62fr)] md:gap-10">
          {/* LEFT — copy + vertical selector */}
          <Reveal>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-facet-600">
              {t.label}
            </p>
            <h2 className="mt-4 font-display text-2xl font-semibold leading-tight tracking-tight text-ink md:text-3xl">
              {t.title}
            </h2>
            <p className="mt-4 font-body text-base leading-relaxed text-ink/55">{t.body}</p>

            <div className="mt-8 flex flex-col" role="tablist" aria-label={t.label}>
              {t.items.map((item, i) => {
                const style = getTemplateStyle(item.template);
                const active = i === index;
                return (
                  <button
                    key={item.chip}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => go(i)}
                    className={
                      "group relative flex items-start gap-3 border-l-2 py-4 pl-4 pr-2 text-left transition " +
                      (active ? "border-ink bg-paper" : "border-transparent hover:border-ink/20")
                    }
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ background: style.primary }}
                    />
                    <span className="min-w-0">
                      <span
                        className={
                          "block font-body text-sm font-semibold transition " +
                          (active ? "text-ink" : "text-ink/60 group-hover:text-ink")
                        }
                      >
                        {item.chip}
                      </span>
                      <span className="mt-0.5 block font-body text-xs leading-relaxed text-ink/45">
                        {item.desc}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <Link
              href="/trial"
              className="mt-8 inline-block rounded-full bg-facet-600 px-6 py-3 font-body text-sm font-semibold text-white transition hover:bg-facet-800"
            >
              {t.cta}
            </Link>
            <p className="mt-4 font-mono text-[11px] text-ink/40">{t.hint}</p>
          </Reveal>

          {/* RIGHT — floating 3D deck */}
          <div
            className="relative"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            <div
              className="relative h-[520px] md:h-[500px]"
              style={{ perspective: "1600px" }}
            >
              {t.items.map((item, i) => {
                let rel = i - index;
                if (rel > count / 2) rel -= count;
                if (rel < -count / 2) rel += count;
                const clamped = Math.max(-1, Math.min(1, rel));
                const o = OFFSET[clamped + 1];
                const isActive = rel === 0;

                return (
                  <button
                    key={item.chip}
                    type="button"
                    tabIndex={isActive ? 0 : -1}
                    aria-hidden={!isActive}
                    onClick={() => go(i)}
                    className="absolute left-1/2 top-1/2 w-full max-w-[420px] cursor-pointer transition-all duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-facet-600"
                    style={{
                      transform: `translate(-50%, -50%) translateX(${o.x}%) translateY(${o.y}px) rotateY(${o.rotate}deg) scale(${o.scale})`,
                      zIndex: isActive ? 30 : 10 + Math.abs(clamped),
                      opacity: o.opacity,
                      pointerEvents: isActive ? "auto" : "none",
                    }}
                  >
                    <ThemeCard copy={copy} item={item} raised={isActive} />
                  </button>
                );
              })}
            </div>

            {/* Controls */}
            <div className="mt-6 flex items-center justify-center gap-2 sm:gap-6">
              <button
                type="button"
                onClick={() => go(index - 1)}
                aria-label={copy.ui.prev}
                className="flex h-11 w-11 items-center justify-center rounded-full font-mono text-sm text-ink/40 transition hover:bg-ink/5 hover:text-ink"
              >
                ←
              </button>
              <div className="flex items-center gap-1.5">
                {t.items.map((item, i) => (
                  <button
                    key={item.chip}
                    type="button"
                    onClick={() => go(i)}
                    aria-label={item.chip}
                    aria-current={i === index}
                    className="flex h-11 items-center justify-center px-1"
                  >
                    <span
                      className={
                        "block rounded-full transition-all " +
                        (i === index ? "h-1.5 w-8 bg-ink" : "h-1.5 w-1.5 bg-ink/20 hover:bg-ink/40")
                      }
                    />
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => go(index + 1)}
                aria-label={copy.ui.next}
                className="flex h-11 w-11 items-center justify-center rounded-full font-mono text-sm text-ink/40 transition hover:bg-ink/5 hover:text-ink"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {t.items[index].chip} · {t.items[index].badge}
      </p>
    </section>
  );
}

/**
 * ThemeCard — merender situs booking tenant dengan gaya penuh tema:
 * tipografi, radius, densitas, dan bentuk tombol berbeda per template.
 */
function ThemeCard({
  copy,
  item,
  raised,
}: {
  copy: Copy;
  item: ThemeItem;
  raised: boolean;
}) {
  const s: TemplateStyle = getTemplateStyle(item.template);

  const pad = s.density === "airy" ? "p-7" : s.density === "tight" ? "p-4" : "p-5";
  const gap = s.density === "airy" ? "space-y-5" : s.density === "tight" ? "space-y-2.5" : "space-y-3.5";
  const heroPad = s.density === "airy" ? "px-7 py-9" : s.density === "tight" ? "px-4 py-5" : "px-5 py-6";
  const dividerCls = s.divider === "soft" ? "border-transparent" : "";

  const btnRadius =
    s.button === "pill" ? "9999px" : `${s.radius}px`;

  const heroStyle =
    s.heroBand === "solid"
      ? { background: s.primary }
      : { background: `${s.primary}12`, borderBottom: `1px solid ${s.primary}22` };

  const heroTextColor = s.heroBand === "solid" ? "#ffffff" : s.primary;

  return (
    <div
      className={
        "overflow-hidden border border-hairline bg-white transition-shadow duration-500 " +
        (raised ? "shadow-[0_40px_90px_-40px_rgba(10,21,51,0.55)]" : "shadow-[0_20px_50px_-30px_rgba(10,21,51,0.4)]")
      }
      style={{ borderRadius: `${s.radius}px` }}
    >
      {/* Browser chrome */}
      <div
        className="flex items-center gap-2 border-b border-hairline bg-white px-3 py-2.5"
        style={{ borderRadius: 0 }}
      >
        <span aria-hidden="true" className="flex gap-1.5">
          <i className="h-2 w-2 rounded-full bg-surface" />
          <i className="h-2 w-2 rounded-full bg-surface" />
          <i className="h-2 w-2 rounded-full bg-surface" />
        </span>
        <div className="ml-2 flex-1 truncate bg-paper px-3 py-1 font-body text-[10px] text-ink/45"
          style={{ borderRadius: `${Math.min(s.radius, 10)}px` }}
        >
          {copy.theme.browser}
        </div>
        <span
          className="shrink-0 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider"
          style={{ background: `${s.primary}1a`, color: s.primary, borderRadius: `${Math.min(s.radius, 8)}px` }}
        >
          {s.badge}
        </span>
      </div>

      {/* Hero band — tipografi per tema */}
      <div className={heroPad} style={heroStyle}>
        <p
          style={{
            fontFamily: s.fontDisplay,
            color: heroTextColor,
            textTransform: s.headlineCase,
            letterSpacing: s.headlineTracking,
            fontWeight: s.headlineWeight,
            lineHeight: s.headlineLeading,
          }}
          className="text-lg"
        >
          {item.venue}
        </p>
        <p
          className="mt-1.5 text-[11px]"
          style={{
            fontFamily: s.fontBody,
            color: s.heroBand === "solid" ? "rgba(255,255,255,0.82)" : `${s.primary}cc`,
          }}
        >
          {item.caption}
        </p>
      </div>

      {/* Body — densitas per tema */}
      <div className={`${pad} ${gap} bg-white`}>
        {item.kind === "slots" ? (
          <div className={gap}>
            <div className="flex flex-wrap gap-1.5">
              {item.days.map((d, i) => (
                <span
                  key={d}
                  className={
                    "px-2.5 py-1 text-[10px] " +
                    (i === item.activeDay ? "text-white" : "border border-hairline text-ink/55")
                  }
                  style={{
                    borderRadius: `${Math.min(s.radius, 10)}px`,
                    background: i === item.activeDay ? s.primary : undefined,
                    textTransform: s.headlineCase === "uppercase" ? "uppercase" : "none",
                    letterSpacing: s.headlineCase === "uppercase" ? "0.04em" : "0",
                  }}
                >
                  {d}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-2">
              {item.slots.map((slot) => (
                <span
                  key={slot.label}
                  className={
                    "px-2 py-2.5 text-center text-[11px] " +
                    (slot.state === "selected"
                      ? "text-white"
                      : slot.state === "full"
                        ? "border border-hairline bg-surface text-ink/30 line-through"
                        : "border border-hairline bg-white text-ink/65")
                  }
                  style={{
                    borderRadius: `${Math.min(s.radius, 12)}px`,
                    background: slot.state === "selected" ? s.primary : undefined,
                    fontFamily: s.fontBody,
                  }}
                >
                  {slot.label}
                </span>
              ))}
            </div>
          </div>
        ) : (
          <ul className={s.density === "airy" ? "space-y-4" : "divide-y divide-hairline"}>
            {item.rows.map((r) => (
              <li
                key={r.label}
                className={
                  "flex items-center justify-between gap-3 " +
                  (s.density === "airy" ? "" : "py-2.5")
                }
              >
                <span
                  className="text-xs text-ink"
                  style={{
                    fontFamily: s.fontDisplay,
                    fontWeight: s.headlineWeight >= 600 ? 500 : 400,
                    textTransform: s.headlineCase,
                  }}
                >
                  {r.label}
                </span>
                <span
                  className="shrink-0 px-2 py-0.5 text-[10px]"
                  style={{
                    fontFamily: s.fontBody,
                    borderRadius: `${Math.min(s.radius, 9999)}px`,
                    background: r.state === "full" ? "var(--surface)" : `${s.primary}18`,
                    color: r.state === "full" ? "rgba(10,21,51,0.4)" : s.primary,
                  }}
                >
                  {r.note}
                </span>
              </li>
            ))}
          </ul>
        )}

        <div className={`flex items-baseline justify-between border-t border-hairline pt-4 ${dividerCls}`}>
          <span className="text-[11px] text-ink/50" style={{ fontFamily: s.fontBody }}>
            {item.priceLabel}
          </span>
          <span
            className="text-lg text-ink"
            style={{ fontFamily: s.fontDisplay, fontWeight: s.headlineWeight, letterSpacing: s.headlineTracking }}
          >
            {item.price}
          </span>
        </div>

        <div
          className={
            "py-2.5 text-center text-xs text-white " +
            (s.button === "caps" ? "uppercase" : "")
          }
          style={{
            background: s.primary,
            borderRadius: btnRadius,
            fontFamily: s.fontBody,
            fontWeight: 600,
            letterSpacing: s.button === "caps" ? "0.08em" : "0.01em",
          }}
        >
          {item.pay}
        </div>

        <div className="flex items-center gap-2 border-t border-hairline pt-4">
          <span className="font-mono text-[10px] uppercase tracking-widest text-ink/40">
            {copy.theme.domainLabel}
          </span>
          <span
            className="px-2 py-0.5 text-[10px] font-medium"
            style={{
              background: `${s.primary}18`,
              color: s.primary,
              borderRadius: `${Math.min(s.radius, 9999)}px`,
            }}
          >
            Pro
          </span>
        </div>
      </div>
    </div>
  );
}
