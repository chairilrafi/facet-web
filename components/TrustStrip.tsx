"use client";

import type { Copy } from "@/lib/i18n";
import { Reveal, RevealGroup, RevealItem } from "./Reveal";

interface Props {
  copy: Copy;
}

export default function TrustStrip({ copy }: Props) {
  return (
    <section className="bg-facet-900 py-20 md:py-24">
      <div className="mx-auto max-w-shell px-6 md:px-10">
        <Reveal>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-facet-400">
            {copy.trust.label}
          </p>
        </Reveal>

        <div className="mt-10 grid gap-12 md:grid-cols-2 md:gap-16">
          <Reveal delay={0.06}>
            <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-white md:text-4xl">
              {copy.trust.title}
            </h2>
            <div className="mt-8 border-l border-white/15 pl-6">
              <p className="font-display text-lg font-semibold text-white">
                {copy.trust.paymentTitle}
              </p>
              <p className="mt-3 max-w-md font-body text-sm leading-relaxed text-white/65">
                {copy.trust.paymentBody}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">
              {copy.trust.verticalTitle}
            </p>
            <RevealGroup className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-card border border-white/10 bg-white/10">
              {copy.trust.verticals.map((v) => (
                <RevealItem key={v.name} className="bg-facet-900 p-6">
                  <p className="font-display text-base font-semibold text-white">{v.name}</p>
                  <p className="mt-1 font-body text-xs text-white/55">{v.note}</p>
                </RevealItem>
              ))}
            </RevealGroup>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
