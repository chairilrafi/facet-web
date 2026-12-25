import Link from "next/link";
import type { ReactNode } from "react";
import FacetMark from "@/components/FacetMark";
import StateIllustration, { type StateIllustrationVariant } from "./StateIllustration";

export interface StatePageAction {
  label: string;
  href?: string;
  onClick?: () => void;
  icon?: "arrow" | "refresh" | "none";
}

export interface StatePageHeaderConfig {
  brandName: string;
  brandHref?: string;
  monogram?: string;
  navItems?: { label: string; href: string }[];
  cta?: { label: string; href: string };
}

export interface StatePageProps {
  illustration: Extract<StateIllustrationVariant, "404" | "500" | "detail" | "offline">;
  /** Optional code label drawn inside the illustration (e.g. "404", "500"). */
  codeLabel?: string;
  /** @deprecated Pill badge removed from layout; kept optional for caller compatibility. */
  badgeText?: string;
  /** @deprecated Pill badge removed from layout; kept optional for caller compatibility. */
  badgeTone?: "brand" | "amber";
  title: string;
  subtitle: string;
  primaryAction: StatePageAction;
  secondaryAction?: StatePageAction;
  /** Optional reference/digest code shown calmly beneath actions. */
  digest?: string;
  /** Optional minimal top header; pass null to hide completely. */
  header?: StatePageHeaderConfig | null;
  footerLeft?: string;
  /** @deprecated Footer link removed because home CTA is centered above. */
  footerRight?: { label: string; href: string };
}

function ActionIcon({ icon }: { icon?: "arrow" | "refresh" | "none" }) {
  if (icon === "none") return null;
  if (icon === "refresh") {
    return (
      <svg
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
        className="h-4 w-4 shrink-0"
      >
        <path
          d="M13.5 8a5.5 5.5 0 1 1-1.6-3.9l1.6 1.4M13.5 2.5v3h-3"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="h-4 w-4 shrink-0"
    >
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ActionButton({
  action,
  variant,
}: {
  action: StatePageAction;
  variant: "primary" | "secondary";
}): ReactNode {
  const isPrimary = variant === "primary";
  const baseClass =
    "bk-press inline-flex h-[48px] items-center justify-center gap-2 px-6 text-[14px] font-semibold transition-[filter,border-color]";
  const className = isPrimary
    ? `${baseClass} text-white hover:brightness-110`
    : `${baseClass} border hover:opacity-90`;
  const style = isPrimary
    ? {
        background: "var(--brand-primary, #2F5FE0)",
        borderRadius: "var(--brand-btn-radius, 9999px)",
      }
    : {
        borderColor: "var(--brand-border, #DFE5EE)",
        color: "var(--brand-ink, #0A1533)",
        background: "var(--brand-surface, #FFFFFF)",
        borderRadius: "var(--brand-btn-radius, 9999px)",
      };

  const content = (
    <>
      {action.icon === "refresh" ? <ActionIcon icon="refresh" /> : null}
      <span>{action.label}</span>
      {action.icon !== "refresh" && action.icon !== "none" && isPrimary ? (
        <ActionIcon icon="arrow" />
      ) : null}
    </>
  );

  if (action.href) {
    return (
      <Link href={action.href} className={className} style={style}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" onClick={action.onClick} className={className} style={style}>
      {content}
    </button>
  );
}

export default function StatePage({
  illustration,
  codeLabel,
  title,
  subtitle,
  primaryAction,
  secondaryAction,
  digest,
  header,
}: StatePageProps) {
  const isHero = illustration === "404" || illustration === "500";

  return (
    <div
      className="flex min-h-screen flex-col"
      style={{
        background: "var(--brand-bg, #F8FAFC)",
        color: "var(--brand-ink, #0A1533)",
        fontFamily: "var(--brand-font, Inter, system-ui, sans-serif)",
      }}
    >
      {header ? (
        <header
          className="border-b"
          style={{
            borderColor: "var(--brand-border, #DFE5EE)",
            background: "var(--brand-bg, #F8FAFC)",
          }}
        >
          <div className="mx-auto flex h-[72px] w-full max-w-[1440px] items-center justify-between gap-4 px-6 sm:px-10 lg:px-16">
            <Link
              href={header.brandHref ?? "/"}
              className="inline-flex items-center gap-2.5 text-[18px] font-semibold tracking-[-0.01em]"
              style={{
                color: "var(--brand-ink, #0A1533)",
                fontFamily: "var(--brand-font-display, 'Plus Jakarta Sans', system-ui, sans-serif)",
              }}
            >
              {header.monogram ? (
                <span
                  aria-hidden="true"
                  className="inline-flex h-[34px] w-[34px] items-center justify-center text-[12px] font-bold text-white"
                  style={{
                    background: "var(--brand-primary, #2F5FE0)",
                    borderRadius: "var(--brand-btn-radius, 9999px)",
                  }}
                >
                  {header.monogram}
                </span>
              ) : null}
              <span>{header.brandName}</span>
            </Link>

            {header.navItems && header.navItems.length > 0 ? (
              <nav className="hidden items-center gap-7 md:flex">
                {header.navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-[13.5px] font-medium opacity-70 transition-opacity hover:opacity-100"
                    style={{ color: "var(--brand-ink, #0A1533)" }}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            ) : null}

            {header.cta ? (
              <Link
                href={header.cta.href}
                className="bk-press inline-flex h-10 items-center px-5 text-[13px] font-semibold text-white transition-[filter] hover:brightness-110"
                style={{
                  background: "var(--brand-primary, #2F5FE0)",
                  borderRadius: "var(--brand-btn-radius, 9999px)",
                }}
              >
                {header.cta.label}
              </Link>
            ) : null}
          </div>
        </header>
      ) : null}

      <main className="mx-auto flex w-full max-w-[960px] flex-1 flex-col items-center justify-center px-6 py-12 text-center sm:px-10 sm:py-16">
        <StateIllustration
          variant={illustration}
          size="lg"
          hero={isHero}
          framed={!isHero}
          label={codeLabel}
          className={isHero ? "w-full max-w-[520px] aspect-[520/300]" : "w-[312px] max-w-full h-[200px]"}
        />

        <h1
          className="mt-4 max-w-[680px] text-[34px] font-semibold leading-[1.18] tracking-[-0.02em] sm:text-[44px]"
          style={{
            color: "var(--brand-ink, #0A1533)",
            fontFamily: "var(--brand-font-display, 'Plus Jakarta Sans', system-ui, sans-serif)",
          }}
        >
          {title}
        </h1>

        <p
          className="mt-3.5 max-w-[560px] text-[15px] leading-[1.65] opacity-75"
          style={{ color: "var(--brand-ink, #0A1533)" }}
        >
          {subtitle}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <ActionButton action={primaryAction} variant="primary" />
          {secondaryAction ? (
            <ActionButton action={secondaryAction} variant="secondary" />
          ) : null}
        </div>

        {digest ? (
          <p
            className="mt-6 text-[11px] opacity-45"
            style={{
              fontFamily:
                "var(--brand-font-mono, 'JetBrains Mono', ui-monospace, monospace)",
            }}
          >
            ref: {digest}
          </p>
        ) : null}
      </main>

      <footer
        className="border-t"
        style={{ borderColor: "var(--brand-border, #DFE5EE)" }}
      >
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-center px-6 py-5 text-[12px] sm:justify-start sm:px-10 lg:px-16">
          <span className="inline-flex items-center gap-2 opacity-70">
            <FacetMark size={16} />
            <span>Booking online oleh Facet</span>
          </span>
        </div>
      </footer>
    </div>
  );
}
