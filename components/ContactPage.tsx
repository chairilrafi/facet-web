"use client";

import Link from "next/link";
import { useLang } from "./LangProvider";
import { Reveal, RevealGroup, RevealItem } from "./Reveal";
import SiteNav from "./SiteNav";
import SiteFooter from "./SiteFooter";

export default function ContactPage() {
  const { copy, lang, setLang } = useLang();
  const c = copy.contact;

  return (
    <div className="min-h-screen bg-paper">
      <SiteNav copy={copy} lang={lang} onLangChange={setLang} variant="solid" />

      <main>
        <section className="border-b border-hairline bg-paper">
          <Reveal className="mx-auto max-w-shell px-6 pb-16 pt-16 md:px-10 md:pb-20 md:pt-20">
            <Link
              href="/"
              className="font-body text-sm text-ink/55 underline-offset-4 hover:text-ink hover:underline"
            >
              ← {c.backHome}
            </Link>
            <p className="mt-8 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-facet-600">
              {c.label}
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-3xl font-semibold leading-[1.12] tracking-tight text-ink md:text-5xl">
              {c.title}
            </h1>
            <p className="mt-4 max-w-xl font-body text-base leading-relaxed text-ink/55">
              {c.body}
            </p>
          </Reveal>
        </section>

        <section className="bg-white">
          <div className="mx-auto max-w-shell px-6 py-20 md:px-10 md:py-24">
            <RevealGroup className="grid gap-px overflow-hidden rounded-card border border-hairline bg-hairline md:grid-cols-3">
              {c.channels.map((ch) => (
                <RevealItem key={ch.label} className="flex flex-col bg-white p-6 md:p-8">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/40">
                    {ch.label}
                  </p>
                  <a
                    href={ch.href}
                    className="mt-4 font-display text-lg font-semibold text-ink underline-offset-4 transition hover:text-facet-700 hover:underline"
                  >
                    {ch.value}
                  </a>
                  <p className="mt-2 font-body text-sm leading-relaxed text-ink/55">{ch.note}</p>
                </RevealItem>
              ))}
            </RevealGroup>

            <Reveal delay={0.08}>
              <div className="mt-10 flex flex-col gap-1 rounded-card border border-hairline bg-paper px-6 py-5 sm:flex-row sm:items-center sm:gap-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/40">
                  {c.hoursLabel}
                </p>
                <p className="font-body text-sm text-ink/70">{c.hours}</p>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-hairline pt-10 md:flex-row md:items-center">
                <div className="max-w-xl">
                  <h2 className="font-display text-xl font-semibold tracking-tight text-ink md:text-2xl">
                    {c.ctaTitle}
                  </h2>
                  <p className="mt-2 font-body text-sm leading-relaxed text-ink/55">{c.ctaBody}</p>
                </div>
                <Link
                  href="/trial"
                  className="inline-flex shrink-0 rounded-full bg-facet-600 px-7 py-3.5 font-body text-sm font-semibold text-white transition hover:bg-facet-800"
                >
                  {c.cta}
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
