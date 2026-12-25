"use client";

import Link from "next/link";
import { useLang } from "./LangProvider";
import { Reveal } from "./Reveal";
import SiteNav from "./SiteNav";
import SiteFooter from "./SiteFooter";

interface Props {
  docKey: "privacy" | "terms" | "security";
}

export default function LegalPage({ docKey }: Props) {
  const { copy, lang, setLang } = useLang();
  const l = copy.legal;
  const doc = l[docKey];

  return (
    <div className="min-h-screen bg-paper">
      <SiteNav copy={copy} lang={lang} onLangChange={setLang} variant="solid" />

      <main>
        <section className="border-b border-hairline bg-paper">
          <Reveal className="mx-auto max-w-shell px-6 pb-14 pt-16 md:px-10 md:pb-16 md:pt-20">
            <Link
              href="/"
              className="font-body text-sm text-ink/55 underline-offset-4 hover:text-ink hover:underline"
            >
              ← {l.backHome}
            </Link>
            <h1 className="mt-8 max-w-3xl font-display text-3xl font-semibold leading-[1.12] tracking-tight text-ink md:text-5xl">
              {doc.title}
            </h1>
            <p className="mt-4 max-w-2xl font-body text-base leading-relaxed text-ink/55">
              {doc.intro}
            </p>
            <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/40">
              {l.updatedLabel} · {l.updated}
            </p>
          </Reveal>
        </section>

        <section className="bg-white">
          <div className="mx-auto max-w-reading px-6 py-16 md:px-0 md:py-20">
            <div className="grid gap-12">
              {doc.sections.map((s, i) => (
                <Reveal key={s.heading} delay={i * 0.03}>
                  <section>
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-xs font-semibold tabular-nums text-facet-500">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h2 className="font-display text-xl font-semibold tracking-tight text-ink md:text-2xl">
                        {s.heading}
                      </h2>
                    </div>

                    {s.body ? (
                      <p className="mt-3 font-body text-base leading-relaxed text-ink/70">
                        {s.body}
                      </p>
                    ) : null}

                    {s.items ? (
                      <ul className="mt-4 grid gap-3">
                        {s.items.map((item) => (
                          <li key={item} className="flex gap-3">
                            <span
                              aria-hidden="true"
                              className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-facet-500"
                            />
                            <span className="font-body text-base leading-relaxed text-ink/70">
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </section>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter copy={copy} />
    </div>
  );
}
