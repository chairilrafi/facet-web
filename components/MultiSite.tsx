"use client";

import type { Copy } from "@/lib/i18n";
import { Reveal, RevealGroup, RevealItem } from "./Reveal";

interface Props {
  copy: Copy;
}

const VENUE_IMAGE =
  "https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?w=2000&q=80&auto=format&fit=crop";

export default function MultiSite({ copy }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-facet-900 py-24 md:py-28">
      {/* Venue photo as a fixed top band that fades into solid facet well before
          the branch cards, so they don't collide with a busy image behind them */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={VENUE_IMAGE}
        alt=""
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-[400px] w-full object-cover object-center md:h-[440px]"
      />
      {/* Overlay: kuat di kiri (teks), lebih terang di kanan-atas agar foto terlihat */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-[400px] bg-gradient-to-r from-facet-900 via-facet-900/75 to-facet-900/40 md:h-[440px]"
      />
      {/* Fade photo → solid facet-900, no hard seam */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-[400px] bg-gradient-to-b from-transparent via-facet-900/30 to-facet-900 md:h-[440px]"
      />

      <div className="mx-auto max-w-shell px-6 md:px-10">
        {/* Top-left lead */}
        <Reveal className="max-w-xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-facet-400">
            {copy.sites.label}
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight text-white md:text-4xl">
            {copy.sites.title}
          </h2>
          <p className="mt-5 font-body text-base leading-relaxed text-white/70">
            {copy.sites.body}
          </p>
          <a
            href="/trial"
            className="mt-6 inline-flex items-center gap-2 font-body text-sm font-semibold text-white underline-offset-4 hover:underline"
          >
            {copy.sites.link}
            <span aria-hidden="true">→</span>
          </a>
        </Reveal>

        {/* Branch cards */}
        <RevealGroup className="mt-14 grid gap-3 md:grid-cols-3" stagger={0.08}>
          {copy.sites.branches.map((b) => {
            const soon =
              b.status.toLowerCase().includes("segera") ||
              b.status.toLowerCase().includes("soon");
            return (
              <RevealItem
                key={b.name}
                className={
                  "rounded-card border border-white/10 bg-white/[0.04] p-5 transition-colors hover:border-white/20 hover:bg-white/[0.07] " +
                  (soon ? "opacity-70" : "")
                }
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="font-display text-base font-semibold text-white">{b.name}</p>
                  <span
                    aria-hidden="true"
                    className={
                      "h-1.5 w-1.5 shrink-0 rounded-full " +
                      (soon ? "bg-white/25" : "bg-facet-400")
                    }
                  />
                </div>
                <p className="mt-1 font-body text-xs text-white/50">{b.city}</p>
                <span
                  className={
                    "mt-4 inline-block rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] " +
                    (soon ? "bg-white/[0.07] text-white/50" : "bg-facet-400/15 text-facet-400")
                  }
                >
                  {b.status}
                </span>
              </RevealItem>
            );
          })}
        </RevealGroup>

        {/* Stats */}
        <Reveal delay={0.15}>
          <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-6 border-t border-white/10 pt-8">
            {copy.sites.stats.map((s) => (
              <div key={s.label}>
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
                  {s.label}
                </dt>
                <dd className="mt-1 font-display text-3xl font-semibold tabular-nums text-white">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
