"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Copy, Lang } from "@/lib/i18n";
import { LANGS } from "@/lib/i18n";
import FacetMark from "./FacetMark";

const LANG_LABEL: Record<Lang, string> = { id: "ID", en: "EN" };

interface Props {
  copy: Copy;
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  variant?: "overlay" | "solid";
}

export default function SiteNav({ copy, lang, onLangChange, variant = "overlay" }: Props) {
  const overlay = variant === "overlay";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!overlay) return;
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [overlay]);

  // Lock body scroll while the mobile sheet is open.
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  // Close on Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  // Overlay nav sits on the hero: light text until the page scrolls,
  // then it gets a solid paper backdrop so the white text stays legible.
  // While the mobile sheet is open the bar is always solid.
  const onDark = overlay && !scrolled && !menuOpen;
  const solidBar = !onDark;

  const links = [
    { href: "/features", label: copy.nav.features },
    { href: "/#harga", label: copy.nav.pricing },
    { href: "/blog", label: copy.nav.blog },
    { href: "/about", label: copy.nav.about },
    { href: "/contact", label: copy.nav.contact },
  ];

  const iconColor = onDark ? "text-white" : "text-ink";

  return (
    <header
      className={
        overlay
          ? "fixed inset-x-0 top-0 z-50 transition-colors duration-300 " +
            (solidBar
              ? "border-b border-hairline bg-paper/95 backdrop-blur"
              : "border-b border-transparent")
          : "sticky top-0 z-50 border-b border-hairline bg-paper/95 backdrop-blur"
      }
    >
      <nav className="mx-auto flex max-w-shell items-center justify-between px-6 py-4 md:px-10 md:py-5">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setMenuOpen(false)}>
          <span className={onDark ? "text-white" : "text-ink"}>
            <FacetMark size={22} />
          </span>
          <span
            className={
              "font-display text-sm font-semibold tracking-[0.18em] " +
              (onDark ? "text-white" : "text-ink")
            }
          >
            FACET
          </span>
        </Link>

        {/* Desktop / iPad landscape links */}
        <div className="hidden items-center gap-6 lg:flex xl:gap-8">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={
                "font-body text-sm transition " +
                (onDark ? "text-white/75 hover:text-white" : "text-ink/65 hover:text-ink")
              }
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3 md:gap-4">
          <div
            className={
              "flex items-center rounded-full border p-0.5 transition-colors " +
              (onDark ? "border-white/25" : "border-hairline")
            }
            role="group"
            aria-label={copy.ui.language}
          >
            {LANGS.map((l) => {
              const active = lang === l;
              return (
                <button
                  key={l}
                  type="button"
                  onClick={() => onLangChange(l)}
                  aria-pressed={active}
                  className={
                    "rounded-full px-3 py-2 font-mono text-xs font-medium transition " +
                    (active
                      ? onDark
                        ? "bg-white text-facet-900"
                        : "bg-facet-600 text-white"
                      : onDark
                        ? "text-white/70 hover:text-white"
                        : "text-ink/55 hover:text-ink")
                  }
                >
                  {LANG_LABEL[l]}
                </button>
              );
            })}
          </div>

          <Link
            href="/trial"
            className={
              "hidden rounded-full px-4 py-1.5 font-body text-xs font-medium transition sm:inline-block " +
              (onDark
                ? "border border-white/30 text-white hover:bg-white/10"
                : "bg-facet-600 text-white hover:bg-facet-800")
            }
          >
            {copy.nav.cta}
          </Link>

          {/* Hamburger — mobile & portrait tablet */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? copy.ui.menuClose : copy.ui.menuOpen}
            className={
              "-mr-1 flex h-10 w-10 items-center justify-center rounded-full transition lg:hidden " +
              (solidBar ? "hover:bg-ink/5" : "hover:bg-white/10") +
              " " +
              iconColor
            }
          >
            <span className="relative block h-4 w-5" aria-hidden="true">
              <span
                className={
                  "absolute left-0 block h-[1.5px] w-5 bg-current transition-all duration-300 " +
                  (menuOpen ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0.5")
                }
              />
              <span
                className={
                  "absolute left-0 top-1/2 block h-[1.5px] w-5 -translate-y-1/2 bg-current transition-all duration-300 " +
                  (menuOpen ? "opacity-0" : "opacity-100")
                }
              />
              <span
                className={
                  "absolute left-0 block h-[1.5px] w-5 bg-current transition-all duration-300 " +
                  (menuOpen ? "bottom-1/2 translate-y-1/2 -rotate-45" : "bottom-0.5")
                }
              />
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile menu sheet */}
      <div
        id="mobile-menu"
        className={
          "overflow-hidden border-hairline bg-paper transition-[max-height,opacity] duration-300 lg:hidden " +
          (menuOpen ? "max-h-[32rem] border-t opacity-100" : "max-h-0 opacity-0")
        }
      >
        <div className="mx-auto max-w-shell px-6 py-4 md:px-10">
          <ul className="divide-y divide-hairline">
            {links.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-4 font-body text-base text-ink/80 transition hover:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-col gap-2.5">
            <Link
              href="/trial"
              onClick={() => setMenuOpen(false)}
              className="flex w-full items-center justify-center rounded-full bg-facet-600 px-6 py-3.5 font-body text-sm font-semibold text-white transition hover:bg-facet-800"
            >
              {copy.nav.cta}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
