"use client";

import Link from "next/link";
import { useLang } from "./LangProvider";
import { Reveal, RevealGroup, RevealItem } from "./Reveal";
import SiteNav from "./SiteNav";
import SiteFooter from "./SiteFooter";
import FacetMark from "./FacetMark";

export default function AboutPage() {
  const { copy, lang, setLang } = useLang();
  const a = copy.about;

  return (
    <div className="min-h-screen bg-paper">
      <SiteNav copy={copy} lang={lang} onLangChange={setLang} variant="solid" />

      <main>
        {/* Masthead */}
        <section className="border-b border-hairline bg-paper">
          <Reveal className="mx-auto max-w-shell px-6 pb-16 pt-16 md:px-10 md:pb-20 md:pt-20">
            <Link
              href="/"
              className="font-body text-sm text-ink/55 underline-offset-4 hover:text-ink hover:underline"
            >
              ← {a.backHome}
            </Link>
            <p className="mt-8 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-facet-600">
              {a.label}
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-3xl font-semibold leading-[1.12] tracking-tight text-ink md:text-5xl">
              {a.title}
            </h1>
            <p className="mt-4 max-w-xl font-body text-base leading-relaxed text-ink/55">
              {a.body}
            </p>
          </Reveal>
        </section>

        {/* Mission — ink panel with crystal treatment */}
        <section className="bg-white">
          <div className="mx-auto max-w-shell px-6 py-20 md:px-10 md:py-24">
            <Reveal>
              <div className="facet-gem relative isolate overflow-hidden bg-facet-900 px-8 py-14 md:px-14 md:py-16">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 bg-gradient-to-br from-facet-800 via-facet-700 to-facet-900"
                />
                <div
                  aria-hidden="true"
                  className="facet-band pointer-events-none absolute inset-0 -z-10"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-8 -top-8 hidden text-white opacity-[0.07] md:block"
                >
                  <FacetMark size={280} />
                </span>

                <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-facet-300">
                  {a.missionLabel}
                </p>
                <h2 className="mt-4 max-w-2xl font-display text-2xl font-semibold leading-tight tracking-tight text-white md:text-3xl">
                  {a.missionTitle}
                </h2>
                <p className="mt-5 max-w-2xl font-body text-base leading-relaxed text-white/70">
                  {a.missionBody}
                </p>
              </div>
            </Reveal>

            {/* Stats */}
            <Reveal delay={0.08}>
              <dl className="mt-10 grid gap-px overflow-hidden rounded-card border border-hairline bg-hairline sm:grid-cols-3">
                {a.stats.map((s) => (
                  <div key={s.label} className="bg-white px-6 py-7">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/40">
                      {s.label}
                    </dt>
                    <dd className="mt-2 font-display text-3xl font-semibold tabular-nums text-ink">
                      {s.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </section>

        {/* Values */}
        <section className="border-t border-hairline bg-paper">
          <div className="mx-auto max-w-shell px-6 py-20 md:px-10 md:py-24">
            <Reveal className="max-w-2xl">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-ink md:text-3xl">
                {a.valuesTitle}
              </h2>
            </Reveal>

            <RevealGroup className="mt-10 grid gap-px overflow-hidden rounded-card border border-hairline bg-hairline md:grid-cols-3">
              {a.values.map((v, i) => (
                <RevealItem key={v.title} className="flex flex-col bg-white p-6 md:p-7">
                  <span className="font-mono text-xs font-semibold tabular-nums text-facet-500">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 font-display text-base font-semibold text-ink">{v.title}</h3>
                  <p className="mt-2 font-body text-sm leading-relaxed text-ink/55">{v.body}</p>
                </RevealItem>
              ))}
            </RevealGroup>

            {/* CTA */}
            <Reveal delay={0.1}>
              <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-hairline pt-10 md:flex-row md:items-center">
                <div className="max-w-xl">
                  <h3 className="font-display text-xl font-semibold tracking-tight text-ink md:text-2xl">
                    {a.ctaTitle}
                  </h3>
                  <p className="mt-2 font-body text-sm leading-relaxed text-ink/55">{a.ctaBody}</p>
                </div>
                <Link
                  href="/trial"
                  className="inline-flex shrink-0 rounded-full bg-facet-600 px-7 py-3.5 font-body text-sm font-semibold text-white transition hover:bg-facet-800"
                >
                  {a.cta}
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <SiteFooter copy={copy} />
    </div>
  );
}
