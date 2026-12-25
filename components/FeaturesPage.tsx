"use client";

import Link from "next/link";
import { Fragment } from "react";
import { useLang } from "./LangProvider";
import { Reveal } from "./Reveal";
import SiteNav from "./SiteNav";
import SiteFooter from "./SiteFooter";
import CrystalDivider from "./CrystalDivider";

export default function FeaturesPage() {
  const { copy, lang, setLang } = useLang();
  const f = copy.features;
  const planNames = copy.pricing.plans.map((p) => p.name);

  return (
    <div className="min-h-screen bg-white">
      <SiteNav copy={copy} lang={lang} onLangChange={setLang} variant="solid" />

      <main>
        {/* Masthead */}
        <section className="border-b border-hairline bg-paper">
          <Reveal className="mx-auto max-w-shell px-6 pb-16 pt-16 md:px-10 md:pb-20 md:pt-20">
            <Link
              href="/"
              className="font-body text-sm text-ink/55 underline-offset-4 hover:text-ink hover:underline"
            >
              ← {f.backHome}
            </Link>
            <p className="mt-8 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-facet-600">
              {f.label}
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-3xl font-semibold leading-[1.12] tracking-tight text-ink md:text-5xl">
              {f.title}
            </h1>
            <p className="mt-4 max-w-xl font-body text-base leading-relaxed text-ink/55">
              {f.body}
            </p>
          </Reveal>
        </section>

        {/* Compare table */}
        <section className="mx-auto max-w-shell px-6 py-20 md:px-10">
          <Reveal className="max-w-2xl">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-ink md:text-3xl">
              {f.compareTitle}
            </h2>
            <p className="mt-3 font-body text-base leading-relaxed text-ink/55">{f.compareBody}</p>
          </Reveal>

          <Reveal delay={0.1} className="-mx-6 mt-10 overflow-x-auto px-6 md:mx-0 md:px-0">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="border-b border-hairline">
                  <th className="py-4 pr-6 align-bottom font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-ink/40">
                    {f.planRowLabel}
                  </th>
                  {planNames.map((name, i) => {
                    const featured = i === copy.pricing.plans.length - 2;
                    return (
                      <th
                        key={name}
                        className="w-[22%] py-4 pr-6 align-bottom font-display text-sm font-semibold"
                      >
                        <span className={featured ? "text-ink" : "text-ink/70"}>{name}</span>
                        {featured ? (
                          <span className="ml-2 inline-block rounded-full bg-facet-400/20 px-2 py-0.5 align-middle font-body text-[9px] font-semibold uppercase tracking-wide text-facet-800">
                            {copy.pricing.popular}
                          </span>
                        ) : null}
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {f.categories.map((cat) => (
                  <Fragment key={cat.name}>
                    <tr className="border-b border-hairline bg-paper/70">
                      <th
                        colSpan={planNames.length + 1}
                        className="py-3 pr-6 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-facet-600"
                      >
                        {cat.name}
                      </th>
                    </tr>
                    {cat.items.map((item) => (
                      <tr key={item.name} className="border-b border-hairline/60">
                        <th
                          scope="row"
                          className="py-3.5 pr-6 font-body text-sm font-normal text-ink/70"
                        >
                          {item.name}
                        </th>
                        {item.values.map((v, vi) => (
                          <td key={vi} className="py-3.5 pr-6 font-body text-sm">
                            <Cell value={v} included={f.included} excluded={f.excluded} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mt-8 max-w-3xl font-body text-xs leading-relaxed text-ink/45">{f.note}</p>

          <div className="mt-10">
            <Link
              href="/trial"
              className="inline-flex rounded-full bg-facet-600 px-7 py-3.5 font-body text-sm font-semibold text-white transition hover:bg-facet-800"
            >
              {f.cta}
            </Link>
          </div>
          </Reveal>
        </section>

        <CrystalDivider from="#ffffff" to="#0a1533" />
      </main>

      <SiteFooter copy={copy} />
    </div>
  );
}

function Cell({
  value,
  included,
  excluded,
}: {
  value: boolean | string;
  included: string;
  excluded: string;
}) {
  if (value === true) {
    return (
      <span className="inline-flex items-center gap-2 text-ink">
        <span
          aria-hidden="true"
          className="flex h-4 w-4 items-center justify-center rounded-full bg-facet-600/10 text-[10px] font-bold text-facet-600"
        >
          ✓
        </span>
        <span className="sr-only">{included}</span>
      </span>
    );
  }
  if (value === false) {
    return (
      <span className="inline-flex items-center gap-2 text-ink/25" title={excluded}>
        <span aria-hidden="true" className="text-base leading-none">
          —
        </span>
        <span className="sr-only">{excluded}</span>
      </span>
    );
  }
  return <span className="text-ink/80">{value}</span>;
}
