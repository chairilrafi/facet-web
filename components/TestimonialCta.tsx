"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { Copy } from "@/lib/i18n";
import FacetMark from "./FacetMark";

interface Props {
  copy: Copy;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export default function TestimonialCta({ copy }: Props) {
  const reduce = useReducedMotion();

  return (
    <section className="bg-paper py-20 md:py-24">
      <div className="mx-auto max-w-shell px-6 md:px-10">
        <motion.div
          className="facet-gem relative isolate overflow-hidden bg-facet-900 px-8 py-20 md:px-16 md:py-28"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: reduce ? 0.01 : 0.75, ease: EASE }}
        >
          {/* Crystal background — facet fields echoing the FacetMark geometry */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 520"
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-0 -z-10 h-full w-full"
          >
            <defs>
              <linearGradient id="cta-crystal" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="var(--facet-800)" />
                <stop offset="52%" stopColor="var(--facet-700)" />
                <stop offset="100%" stopColor="var(--facet-900)" />
              </linearGradient>
            </defs>
            <rect width="1200" height="520" fill="url(#cta-crystal)" />

            {/* Facet fields — top-left light, right mid, bottom deep (logo order) */}
            <g>
              <polygon points="0,0 560,0 0,440" fill="var(--facet-400)" opacity="0.16" />
              <polygon points="0,0 380,0 0,300" fill="var(--facet-200)" opacity="0.12" />
              <polygon points="1200,0 1200,320 720,0" fill="var(--facet-400)" opacity="0.18" />
              <polygon points="1200,0 1200,220 880,0" fill="var(--facet-300)" opacity="0.12" />
              <polygon points="1200,520 1200,230 800,520" fill="var(--facet-500)" opacity="0.14" />
              <polygon points="0,520 320,520 0,300" fill="var(--facet-600)" opacity="0.16" />
              <polygon points="600,0 780,0 600,150" fill="var(--facet-300)" opacity="0.06" />
            </g>

            {/* Converging facet hairlines */}
            <g fill="none" stroke="var(--facet-300)" strokeWidth="1" opacity="0.2">
              <path d="M0 0 L560 0 L0 440 Z" />
              <path d="M0 0 L380 0 L0 300 Z" />
              <path d="M1200 0 L1200 320 L720 0 Z" />
              <path d="M1200 0 L1200 220 L880 0 Z" />
              <path d="M1200 520 L1200 230 L800 520 Z" />
              <path d="M0 520 L320 520 L0 300 Z" />
            </g>
          </svg>

          {/* Watermark — the mark itself, oversized and faint */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 top-1/2 -z-10 hidden -translate-y-1/2 text-white opacity-[0.08] lg:block"
          >
            <FacetMark size={420} />
          </span>

          {/* Satu momen refraction — pita cahaya prismatik ter-clip */}
          <div aria-hidden="true" className="facet-band pointer-events-none absolute inset-0 -z-10" />

          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-white md:text-4xl">
              {copy.closing.title}
            </h2>
            <p className="mx-auto mt-5 max-w-xl font-body text-base leading-relaxed text-white/70">
              {copy.closing.body}
            </p>

            <Link
              href="/trial"
              className="mt-9 inline-block rounded-full bg-white px-8 py-4 font-body text-sm font-semibold text-facet-900 transition hover:bg-facet-400"
            >
              {copy.closing.cta}
            </Link>

            <p className="mt-6 font-body text-xs text-white/50">{copy.closing.trust}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
