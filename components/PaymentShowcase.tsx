"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Copy } from "@/lib/i18n";
import { Reveal } from "./Reveal";

interface Props {
  copy: Copy;
}

type ModeId = "direct" | "managed" | "manual";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function PaymentShowcase({ copy }: Props) {
  const p = copy.payments;
  const [active, setActive] = useState<ModeId>("direct");
  const mode = p.modes.find((m) => m.id === active) ?? p.modes[0];
  const reduce = useReducedMotion();

  return (
    <section id="pembayaran" className="bg-facet-900 py-24 md:py-28">
      <div className="mx-auto max-w-shell px-6 md:px-10">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-facet-400">
            {p.label}
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight text-white md:text-4xl">
            {p.title}
          </h2>
          <p className="mt-5 font-body text-base leading-relaxed text-white/65">{p.body}</p>
        </Reveal>

        {/* Segmented control */}
        <Reveal delay={0.08}>
          <div
            className="mt-10 flex w-full rounded-full border border-white/10 bg-white/[0.04] p-1 sm:inline-flex sm:w-auto"
            role="tablist"
            aria-label={p.label}
          >
            {p.modes.map((m) => {
              const isActive = m.id === active;
              return (
                <button
                  key={m.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActive(m.id)}
                  className={
                    "relative flex-1 whitespace-nowrap rounded-full px-3 py-2.5 font-body text-xs font-semibold transition sm:flex-none sm:px-5 md:text-sm " +
                    (isActive ? "text-facet-900" : "text-white/55 hover:text-white/90")
                  }
                >
                  {isActive ? (
                    <motion.span
                      layoutId="payment-mode-pill"
                      className="absolute inset-0 rounded-full bg-white"
                      transition={{ duration: reduce ? 0 : 0.4, ease: EASE }}
                    />
                  ) : null}
                  <span className="relative z-10">{m.name}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,55fr)_minmax(0,45fr)] lg:gap-14">
          {/* Steps — hairline rows, animate on mode change */}
          <div className="border-y border-white/10">
            <AnimatePresence mode="wait">
              <motion.ol
                key={active}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: reduce ? 0.01 : 0.45, ease: EASE }}
              >
                {mode.steps.map((step, i) => (
                  <li
                    key={step.title}
                    className="flex gap-5 border-b border-white/10 py-6 last:border-b-0 md:gap-6 md:py-7"
                  >
                    <span className="pt-0.5 font-mono text-xs font-semibold tabular-nums text-facet-400">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-base font-semibold text-white">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 max-w-md font-body text-sm leading-relaxed text-white/60">
                        {step.body}
                      </p>
                    </div>
                  </li>
                ))}
              </motion.ol>
            </AnimatePresence>
          </div>

          {/* Summary panel */}
          <Reveal delay={0.14} className="lg:pt-1">
            <div className="rounded-card border border-white/10 bg-white/[0.04] p-6 md:p-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: reduce ? 0.01 : 0.45, ease: EASE }}
                >
                  <h3 className="font-display text-xl font-semibold text-white">{mode.name}</h3>
                  <p className="mt-1 font-body text-sm text-white/55">{mode.tagline}</p>

                  <dl className="mt-7 space-y-5">
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/40">
                        {p.summary.holder}
                      </dt>
                      <dd className="mt-1.5 font-display text-base font-semibold text-white">
                        {mode.holder}
                      </dd>
                    </div>
                    <div className="grid grid-cols-2 gap-5">
                      <div>
                        <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/40">
                          {p.summary.speed}
                        </dt>
                        <dd className="mt-1.5 font-body text-sm text-white/85">{mode.speed}</dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/40">
                          {p.summary.who}
                        </dt>
                        <dd className="mt-1.5 font-body text-sm text-white/85">{mode.who}</dd>
                      </div>
                    </div>
                  </dl>

                  <p className="mt-6 border-t border-white/10 pt-5 font-body text-xs leading-relaxed text-white/50">
                    {mode.tradeoff}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <p className="mt-4 font-mono text-[11px] text-white/35">{p.note}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
