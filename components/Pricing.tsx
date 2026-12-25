"use client";

import Link from "next/link";
import type { Copy } from "@/lib/i18n";
import { Reveal, RevealGroup, RevealItem } from "./Reveal";

interface Props {
  copy: Copy;
}

export default function Pricing({ copy }: Props) {
  const p = copy.pricing;

  return (
    <section
      id="harga"
      className="scroll-mt-24 bg-gradient-to-b from-paper to-surface/60 py-24 md:py-28"
    >
      <div className="mx-auto max-w-shell px-6 md:px-10">
        <Reveal className="mx-auto max-w-xl text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-facet-600">
            {p.label}
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight text-ink md:text-4xl">
            {p.title}
          </h2>
          <p className="mt-4 font-body text-base leading-relaxed text-ink/60">{p.body}</p>
        </Reveal>

        <RevealGroup
          className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          stagger={0.08}
          delay={0.05}
        >
          {p.plans.map((plan, i) => {
            const featured = i === p.plans.length - 2;
            const custom = Boolean(plan.custom);
            return (
              <RevealItem
                key={plan.name}
                as="article"
                className={
                  "flex flex-col rounded-card border p-6 md:p-7 " +
                  (featured
                    ? "border-facet-800 bg-facet-900 text-white"
                    : "border-hairline bg-white text-ink")
                }
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold">{plan.name}</h3>
                  {featured ? (
                    <span className="shrink-0 rounded-full bg-facet-400 px-2.5 py-1 font-body text-[10px] font-semibold uppercase tracking-wide text-facet-900">
                      {p.popular}
                    </span>
                  ) : null}
                </div>

                <p
                  className={
                    "mt-1 font-body text-sm leading-relaxed " +
                    (featured ? "text-white/60" : "text-ink/55")
                  }
                >
                  {plan.tagline}
                </p>

                <p className="mt-6 flex flex-wrap items-baseline gap-1">
                  <span
                    className={
                      "font-display tracking-tight " +
                      (custom ? "text-2xl font-semibold md:text-[1.75rem]" : "text-4xl font-semibold")
                    }
                  >
                    {plan.price}
                  </span>
                  {!custom ? (
                    <span
                      className={
                        "font-body text-sm " + (featured ? "text-white/55" : "text-ink/50")
                      }
                    >
                      {p.per}
                    </span>
                  ) : null}
                </p>

                <div className={"mt-7 h-px w-full " + (featured ? "bg-white/10" : "bg-hairline")} />

                <ul className="mt-6 mb-8 flex-1 space-y-3">
                  {plan.feats.map((f) => (
                    <li
                      key={f}
                      className={
                        "flex items-start gap-3 font-body text-sm leading-snug " +
                        (featured ? "text-white/80" : "text-ink/70")
                      }
                    >
                      <span
                        aria-hidden="true"
                        className={
                          "mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 " +
                          (featured ? "bg-facet-400" : "bg-facet-600")
                        }
                      />
                      {f}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/trial"
                  className={
                    "rounded-full py-3 text-center font-body text-sm font-semibold transition " +
                    (featured
                      ? "bg-facet-600 text-white hover:bg-facet-400 hover:text-facet-900"
                      : "bg-facet-900 text-white hover:bg-facet-600")
                  }
                >
                  {custom ? p.ctaEnterprise : p.cta}
                </Link>
              </RevealItem>
            );
          })}
        </RevealGroup>

        <Reveal delay={0.12} className="mt-10 flex flex-col items-center gap-3">
          <Link
            href="/features"
            className="font-body text-sm font-semibold text-facet-600 underline-offset-4 hover:underline"
          >
            {p.featureLink} →
          </Link>
          <p className="mx-auto max-w-2xl text-center font-body text-xs leading-relaxed text-ink/45">
            {p.note}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
