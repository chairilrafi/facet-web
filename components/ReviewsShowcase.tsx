"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Copy } from "@/lib/i18n";

interface Props {
  copy: Copy;
}

const AUTO_MS = 7000;

export default function ReviewsShowcase({ copy }: Props) {
  const r = copy.reviews;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = r.items.length;
  const timer = useRef<number | null>(null);
  const reduce = useReducedMotion();

  const go = useCallback((next: number) => setIndex(((next % count) + count) % count), [count]);

  useEffect(() => {
    if (paused || count < 2 || reduce) return;
    timer.current = window.setInterval(() => setIndex((i) => (i + 1) % count), AUTO_MS);
    return () => {
      if (timer.current) window.clearInterval(timer.current);
    };
  }, [paused, count, reduce]);

  const item = r.items[index];

  return (
    <section id="review" className="bg-white py-24 md:py-28">
      <div className="mx-auto max-w-shell px-6 md:px-10">
        <div className="max-w-xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-facet-600">
            {r.label}
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight text-ink md:text-4xl">
            {r.title}
          </h2>
          <p className="mt-4 font-body text-base leading-relaxed text-ink/55">{r.body}</p>
        </div>

        {/* Left: quote · Right: person photo */}
        <div
          className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,55fr)_minmax(0,45fr)] lg:items-center lg:gap-16"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          {/* Quote column */}
          <div className="order-2 lg:order-1">
            <div className="min-h-[240px] sm:min-h-[210px] md:min-h-[190px]">
              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={index}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
                  transition={{ duration: reduce ? 0.01 : 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="font-display text-xl font-medium leading-snug tracking-tight text-ink md:text-2xl">
                    “{item.quote}”
                  </p>
                  <footer className="mt-6 flex items-center gap-4">
                    <span aria-hidden="true" className="h-px w-8 bg-facet-600" />
                    <div>
                      <p className="font-display text-sm font-semibold text-ink">{item.author}</p>
                      <p className="mt-0.5 font-body text-xs text-ink/55">{item.role}</p>
                    </div>
                  </footer>
                </motion.blockquote>
              </AnimatePresence>
            </div>

            {/* Controls + rating */}
            <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-hairline pt-6">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => go(index - 1)}
                  aria-label={copy.ui.prev}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-hairline font-mono text-sm text-ink/50 transition hover:border-ink/25 hover:text-ink"
                >
                  ←
                </button>
                <div className="flex items-center gap-1.5">
                  {r.items.map((it, i) => (
                    <button
                      key={it.author}
                      type="button"
                      onClick={() => go(i)}
                      aria-label={it.author}
                      aria-current={i === index}
                      className="flex h-11 items-center justify-center px-1"
                    >
                      <span
                        className={
                          "block rounded-full transition-all " +
                          (i === index
                            ? "h-1.5 w-7 bg-ink"
                            : "h-1.5 w-1.5 bg-ink/20 hover:bg-ink/40")
                        }
                      />
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => go(index + 1)}
                  aria-label={copy.ui.next}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-hairline font-mono text-sm text-ink/50 transition hover:border-ink/25 hover:text-ink"
                >
                  →
                </button>
              </div>

              <div className="text-right">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/40">
                  {r.metricLabel}
                </p>
                <p className="mt-1 font-display text-sm font-semibold text-ink">{r.metricValue}</p>
              </div>
            </div>
          </div>

          {/* Photo column */}
          <div className="order-1 lg:order-2">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-card border border-hairline bg-paper lg:max-w-none">
              <AnimatePresence mode="wait">
                <motion.img
                  key={item.photo}
                  src={item.photo}
                  alt={item.author}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduce ? 0.01 : 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
