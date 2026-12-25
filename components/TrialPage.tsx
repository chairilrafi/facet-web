"use client";

import Link from "next/link";
import { useLang } from "./LangProvider";
import { Reveal } from "./Reveal";
import SiteNav from "./SiteNav";
import SiteFooter from "./SiteFooter";
import TrialForm from "./TrialForm";

export default function TrialPage() {
  const { copy, lang, setLang } = useLang();
  const t = copy.trial;

  return (
    <div className="min-h-screen bg-paper">
      <SiteNav copy={copy} lang={lang} onLangChange={setLang} variant="solid" />

      <main className="relative isolate overflow-hidden">
        {/* Faint facet crystal backdrop */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 -z-10 h-80 bg-gradient-to-b from-facet-100/60 to-transparent"
        />

        <div className="mx-auto max-w-shell px-6 pb-24 pt-16 md:px-10 md:pt-20">
          <Reveal className="max-w-2xl">
            <Link
              href="/"
              className="font-body text-sm text-ink/55 underline-offset-4 hover:text-ink hover:underline"
            >
              ← {t.backHome}
            </Link>
            <p className="mt-8 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-facet-600">
              {t.label}
            </p>
            <h1 className="mt-4 max-w-2xl font-display text-3xl font-semibold leading-[1.12] tracking-tight text-ink md:text-5xl">
              {t.title}
            </h1>
            <p className="mt-4 max-w-xl font-body text-base leading-relaxed text-ink/55">
              {t.body}
            </p>
          </Reveal>

          <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,480px)] lg:gap-12">
            {/* Benefits rail */}
            <Reveal delay={0.08} className="order-2 lg:order-1">
              <div className="rounded-card border border-hairline bg-white/60 p-6 md:p-8">
                <ul className="grid gap-5">
                  {t.benefits.map((b, i) => (
                    <li key={b} className="flex gap-4">
                      <span className="mt-0.5 font-mono text-xs font-semibold tabular-nums text-facet-500">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-body text-sm leading-relaxed text-ink/80">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.14} className="order-1 lg:order-2">
              <TrialForm />
            </Reveal>
          </div>
        </div>
      </main>

      <SiteFooter copy={copy} />
    </div>
  );
}
