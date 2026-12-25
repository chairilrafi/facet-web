"use client";

import { useLang } from "./LangProvider";
import FacetMark from "./FacetMark";

const CMS_URL =
  (process.env.NEXT_PUBLIC_CMS_URL as string | undefined) ?? "http://localhost:3111";

const FEATURED_VERTICAL = "padel";

export default function TrialForm() {
  const { copy } = useLang();
  const t = copy.trial;

  const href = `${CMS_URL}/register?vertical=${FEATURED_VERTICAL}`;

  return (
    <div className="rounded-card border border-hairline bg-white p-6 md:p-8">
      <div className="flex items-center gap-2.5">
        <span className="text-facet-700">
          <FacetMark size={22} />
        </span>
        <h2 className="font-display text-lg font-semibold tracking-tight text-ink">
          {t.ctaTitle}
        </h2>
      </div>
      <p className="mt-1 font-body text-sm text-ink/55">{t.ctaBody}</p>

      <ol className="mt-7 grid gap-5">
        {t.steps.map((s, i) => (
          <li key={s.title} className="flex gap-4">
            <span className="mt-0.5 font-mono text-xs font-semibold tabular-nums text-facet-500">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span>
              <span className="block font-body text-sm font-semibold text-ink">{s.title}</span>
              <span className="mt-0.5 block font-body text-sm leading-relaxed text-ink/55">
                {s.body}
              </span>
            </span>
          </li>
        ))}
      </ol>

      <a
        href={href}
        className="mt-7 inline-flex w-full justify-center rounded-full bg-facet-600 px-6 py-3.5 font-body text-sm font-semibold text-white transition hover:bg-facet-800"
      >
        {t.cta}
      </a>

      <p className="mt-4 text-center font-body text-xs text-ink/45">{t.ctaNote}</p>
      <p className="mt-1 text-center font-body text-xs text-ink/45">{t.trust}</p>
    </div>
  );
}
