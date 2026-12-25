import Link from "next/link";
import type { Copy } from "@/lib/i18n";
import FacetMark from "./FacetMark";
import { Reveal, RevealGroup, RevealItem } from "./Reveal";

interface Props {
  copy: Copy;
}

export default function SiteFooter({ copy }: Props) {
  const year = new Date().getFullYear();

  const columns = [
    {
      label: copy.footer.product,
      links: [
        { href: "/features", label: copy.nav.features },
        { href: "/#harga", label: copy.nav.pricing },
        { href: "/blog", label: copy.nav.blog },
        { href: "/padel-a/kuningan", label: copy.nav.demo },
      ],
    },
    {
      label: copy.footer.company,
      links: [
        { href: "/about", label: copy.footer.about },
        { href: "/contact", label: copy.footer.contact },
        { href: "/trial", label: copy.nav.cta },
      ],
    },
    {
      label: copy.footer.legal,
      links: [
        { href: "/privacy", label: copy.footer.privacy },
        { href: "/terms", label: copy.footer.terms },
        { href: "/security", label: copy.footer.security },
      ],
    },
  ];

  return (
    <footer className="border-t border-hairline bg-paper text-ink">
      <div className="mx-auto max-w-shell px-6 pt-20 md:px-10">
        <RevealGroup
          className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.5fr)_repeat(3,minmax(0,1fr))] lg:gap-10"
          stagger={0.07}
        >
          <RevealItem className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <span className="text-facet-700">
                <FacetMark size={26} />
              </span>
              <span className="font-display text-sm font-semibold tracking-[0.18em] text-ink">
                FACET
              </span>
            </div>
            <p className="mt-4 max-w-xs font-body text-sm leading-relaxed text-ink/55">
              {copy.footer.tagline}
            </p>
          </RevealItem>

          {columns.map((col) => (
            <RevealItem key={col.label}>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/40">
                {col.label}
              </p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="font-body text-sm text-ink/70 transition hover:text-facet-700"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </RevealItem>
          ))}
        </RevealGroup>

        <div className="mt-16 flex flex-col gap-3 border-t border-ink/10 py-8 font-mono text-[11px] text-ink/40 md:flex-row md:items-center md:justify-between">
          <p>© {year} Facet. {copy.footer.rights}</p>
          <p>{copy.footer.partOf}</p>
        </div>

        {/* Signature: giant sapphire wordmark, crystal-faceted, flush to the bottom edge */}
        <Reveal className="select-none" aria-hidden="true">
          <svg
            viewBox="0 74 1000 218"
            className="block w-full"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <linearGradient id="footer-wordmark" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="var(--facet-900)" />
                <stop offset="55%" stopColor="var(--facet-700)" />
                <stop offset="100%" stopColor="var(--facet-600)" />
              </linearGradient>
              <clipPath id="footer-wordmark-clip">
                <text
                  x="0"
                  y="292"
                  textLength="1000"
                  lengthAdjust="spacing"
                  fontSize="300"
                  fontWeight="600"
                  style={{ fontFamily: "var(--font-display), system-ui, sans-serif" }}
                >
                  FACET
                </text>
              </clipPath>
              {/* Facet planes — opaque fills, no wash over the letters */}
              <clipPath id="footer-facet-a">
                <polygon points="0,0 600,0 0,340" />
              </clipPath>
              <clipPath id="footer-facet-b">
                <polygon points="1000,0 1000,150 660,0" />
              </clipPath>
            </defs>

            <text
              x="0"
              y="292"
              textLength="1000"
              lengthAdjust="spacing"
              fontSize="300"
              fontWeight="600"
              fill="url(#footer-wordmark)"
              style={{ fontFamily: "var(--font-display), system-ui, sans-serif" }}
            >
              FACET
            </text>

            {/* Facet planes: solid sapphire tones cut by the letterforms (nested clip = intersection) */}
            <g clipPath="url(#footer-wordmark-clip)">
              <g clipPath="url(#footer-facet-a)">
                <rect x="0" y="0" width="1000" height="340" fill="var(--facet-400)" />
              </g>
              <g clipPath="url(#footer-facet-b)">
                <rect x="0" y="0" width="1000" height="340" fill="var(--facet-300)" />
              </g>
            </g>

            {/* Converging facet hairlines — crisp 1px, not a veil */}
            <g
              clipPath="url(#footer-wordmark-clip)"
              fill="none"
              stroke="var(--facet-900)"
              strokeWidth="1.5"
              strokeOpacity="0.35"
            >
              <path d="M0 0 L600 0 L0 340 Z" />
              <path d="M1000 0 L1000 150 L660 0 Z" />
            </g>
          </svg>
        </Reveal>
      </div>
    </footer>
  );
}
