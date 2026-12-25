"use client";

import Link from "next/link";
import type { Copy } from "@/lib/i18n";
import { Reveal, RevealGroup, RevealItem } from "./Reveal";

interface Props {
  copy: Copy;
}

const SPAN: Record<"lg" | "md" | "sm", string> = {
  lg: "col-span-2 row-span-2",
  md: "col-span-1",
  sm: "col-span-1",
};

export default function ModuleBento({ copy }: Props) {
  const [lead, ...rest] = copy.modules.items;

  return (
    <section id="modul" className="bg-paper py-24 md:py-28">
      <div className="mx-auto max-w-shell px-6 md:px-10">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-facet-600">
            {copy.modules.label}
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight text-ink md:text-4xl">
            {copy.modules.title}
          </h2>
          <p className="mt-4 font-body text-base leading-relaxed text-ink/60">
            {copy.modules.body}
          </p>
          <Link
            href="/features"
            className="mt-6 inline-flex items-center gap-2 font-body text-sm font-semibold text-facet-600 underline-offset-4 hover:underline"
          >
            {copy.modules.link}
            <span aria-hidden="true">→</span>
          </Link>
        </Reveal>

        <RevealGroup
          className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-card border border-hairline bg-hairline md:grid-cols-4"
          stagger={0.05}
        >
          {/* Lead panel — calendar & capacity, with CSS week-grid mock */}
          <RevealItem
            as="article"
            className={`${SPAN[lead.size]} flex flex-col justify-between bg-white p-6 md:p-8`}
          >
            <div>
              <h3 className="font-display text-xl font-semibold text-ink">{lead.title}</h3>
              <p className="mt-2 max-w-sm font-body text-sm leading-relaxed text-ink/60">
                {lead.body}
              </p>
            </div>

            <div className="mt-8" aria-hidden="true">
              <div className="flex justify-between font-mono text-[10px] uppercase tracking-widest text-ink/40">
                {copy.ui.weekdaysShort.map((day) => (
                  <span key={day}>{day}</span>
                ))}
              </div>
              <div className="mt-3 grid grid-cols-6 gap-1.5">
                {Array.from({ length: 24 }).map((_, i) => {
                  const filled = [2, 3, 8, 9, 11, 14, 15, 17, 20, 22].includes(i);
                  const partial = [5, 12, 18].includes(i);
                  return (
                    <div
                      key={i}
                      className={
                        "h-6 rounded-[4px] " +
                        (filled ? "bg-facet-600" : partial ? "bg-facet-400/45" : "bg-surface")
                      }
                    />
                  );
                })}
              </div>
              <p className="mt-4 font-mono text-xs text-ink/40">
                {copy.pwa.mock.slot} · {copy.pwa.mock.capacity}
              </p>
            </div>
          </RevealItem>

          {rest.map((item) => (
            <RevealItem
              key={item.title}
              as="article"
              className={`${SPAN[item.size]} bg-white p-6`}
            >
              <h3 className="font-display text-sm font-semibold text-ink">{item.title}</h3>
              <p className="mt-1.5 font-body text-xs leading-relaxed text-ink/55">
                {item.body}
              </p>
            </RevealItem>
          ))}

          {/* Closing bento cell — accent block, primary action */}
          <RevealItem as="div" className="col-span-2 md:col-span-1">
            <Link
              href="/trial"
              className="flex h-full items-center justify-between bg-facet-800 p-6 transition hover:bg-facet-600"
            >
              <span className="font-body text-xs font-semibold text-white">{copy.nav.cta}</span>
              <span aria-hidden="true" className="text-white">
                →
              </span>
            </Link>
          </RevealItem>
        </RevealGroup>
      </div>
    </section>
  );
}
