"use client";

import { Reveal } from "./Reveal";
import { useLang } from "./LangProvider";

export default function MarketingFaq() {
  const { copy } = useLang();

  return (
    <section id="faq" className="rhythm-lines bg-paper py-24 md:py-28">
      <div className="mx-auto max-w-shell px-6 md:px-10">
        <div className="grid gap-12 md:grid-cols-[minmax(0,35%)_minmax(0,65%)] md:gap-16">
          <Reveal className="md:sticky md:top-24 md:self-start">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-facet-600">
              {copy.faq.label}
            </p>
            <h2 className="mt-4 font-display text-2xl font-semibold leading-tight tracking-tight text-ink md:text-3xl">
              {copy.faq.title}
            </h2>
            <p className="mt-4 font-body text-sm leading-relaxed text-ink/55">{copy.faq.body}</p>
            <a
              href="https://wa.me/6281200000000"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-full border border-facet-600 px-5 py-2.5 font-body text-sm font-semibold text-facet-600 transition hover:bg-facet-600 hover:text-white"
            >
              {copy.faq.cta}
              <span aria-hidden="true">→</span>
            </a>
          </Reveal>

          <Reveal delay={0.1} className="divide-y divide-hairline border-y border-hairline">
            {copy.faq.items.map((item) => (
              <details key={item.q} className="group">
                <summary className="flex cursor-pointer list-none items-center gap-4 py-5 [&::-webkit-details-marker]:hidden">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 shrink-0 rotate-45 bg-facet-600 transition group-open:bg-facet-400"
                  />
                  <span className="flex-1 font-display text-base font-semibold leading-snug tracking-tight text-ink">
                    {item.q}
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-mono text-sm text-facet-600 transition group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="pb-6 pl-[1.375rem] pr-8 font-body text-sm leading-relaxed text-ink/60">
                  {item.a}
                </p>
              </details>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
