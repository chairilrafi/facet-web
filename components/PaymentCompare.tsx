"use client";

import Link from "next/link";
import type { Copy } from "@/lib/i18n";
import { Reveal } from "./Reveal";

interface Props {
  copy: Copy;
}

export default function PaymentCompare({ copy }: Props) {
  const c = copy.compare;
  const lastRow = c.rows.length - 1;

  return (
    <section id="bandingkan" className="bg-paper py-24 md:py-28">
      <div className="mx-auto max-w-shell px-6 md:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-facet-600">
            {c.label}
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight text-ink md:text-4xl">
            {c.title}
          </h2>
          <p className="mt-4 font-body text-base leading-relaxed text-ink/55">{c.body}</p>
        </Reveal>

        {/* Comparison matrix — one row per criterion, options side by side */}
        <Reveal delay={0.06} className="mt-14">
          <div
            role="region"
            aria-label={c.title}
            tabIndex={0}
            className="-mx-6 overflow-x-auto border-y border-hairline bg-white sm:mx-0 sm:rounded-card sm:border-x"
          >
          <table className="w-full min-w-[680px] border-separate border-spacing-0">
            <caption className="sr-only">{c.title}</caption>

            <thead>
              <tr>
                <th
                  scope="col"
                  className="w-[24%] border-b border-hairline px-6 py-6 text-left align-bottom"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/40">
                    {c.featureLabel}
                  </span>
                </th>

                {c.columns.map((col, ci) => {
                  const featured = ci === c.featured;
                  return (
                    <th
                      key={col.name}
                      scope="col"
                      className="border-b border-hairline px-6 py-6 text-left align-bottom"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-display text-lg font-semibold text-ink">
                          {col.name}
                        </span>
                        {featured ? (
                          <span className="shrink-0 rounded-full bg-facet-100 px-2.5 py-1 font-body text-[10px] font-semibold uppercase tracking-wide text-facet-700">
                            {c.badge}
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-1 font-body text-xs leading-relaxed text-ink/55">
                        {col.tagline}
                      </p>
                    </th>
                  );
                })}
              </tr>
            </thead>

            <tbody>
              {c.rows.map((row, ri) => (
                <tr key={row.label} className="group">
                  <th
                    scope="row"
                    className={
                      "border-b border-hairline/70 px-6 py-4 text-left font-body text-xs font-medium text-ink/55 " +
                      (ri === lastRow ? "border-b-0" : "")
                    }
                  >
                    {row.label}
                  </th>

                  {row.values.map((value, ci) => (
                    <td
                      key={ci}
                      className={
                        "border-b border-hairline/70 px-6 py-4 font-body text-sm transition-colors group-hover:bg-surface/40 " +
                        (ri === lastRow ? "border-b-0" : "")
                      }
                    >
                      <CompareValue value={value} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mt-10 flex flex-col items-center gap-4">
          <Link
            href="/trial"
            className="inline-flex rounded-full bg-facet-600 px-7 py-3.5 font-body text-sm font-semibold text-white transition hover:bg-facet-800"
          >
            {c.cta}
          </Link>
          <p className="font-mono text-[11px] text-ink/40">{c.note}</p>
        </Reveal>
      </div>
    </section>
  );
}

function CompareValue({ value }: { value: string }) {
  const norm = value.trim().toLowerCase();

  if (norm === "ya" || norm === "yes") {
    return (
      <span className="inline-flex items-center text-facet-600">
        <svg
          viewBox="0 0 20 20"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 10.5 8 14.5 16 6" />
        </svg>
        <span className="sr-only">{value}</span>
      </span>
    );
  }

  if (norm === "tidak" || norm === "no") {
    return (
      <span className="inline-flex items-center text-ink/35">
        <svg
          viewBox="0 0 20 20"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M6 6 14 14M14 6 6 14" />
        </svg>
        <span className="sr-only">{value}</span>
      </span>
    );
  }

  if (value === "—" || value === "-") {
    return (
      <span className="inline-block text-ink/25" aria-hidden="true">
        —
      </span>
    );
  }

  return <span className="font-medium text-ink">{value}</span>;
}
