import type { CSSProperties } from "react";
import StatePage from "@/components/states/StatePage";
import { requestLang } from "@/lib/lang-server";

const FACET_VARS = {
  "--brand-primary": "#2F5FE0",
  "--brand-ink": "#0A1533",
  "--brand-bg": "#F8FAFC",
  "--brand-surface": "#FFFFFF",
  "--brand-tint": "#EAF1FF",
  "--brand-border": "#DFE5EE",
  "--brand-radius": "12px",
  "--brand-btn-radius": "9999px",
} as CSSProperties;

export default async function NotFound() {
  const lang = await requestLang();
  const isEn = lang === "en";

  return (
    <div style={FACET_VARS}>
      <StatePage
        illustration="404"
        codeLabel="404"
        badgeText={isEn ? "404 · Page not found" : "404 · Halaman tidak ditemukan"}
        title={
          isEn
            ? "This page is no longer on our schedule"
            : "Halaman ini sudah tidak ada di jadwal kami"
        }
        subtitle={
          isEn
            ? "The address you opened may be mistyped, moved, or removed. Try heading back home or exploring Facet features."
            : "Alamat yang Anda buka mungkin salah ketik, sudah dipindah, atau tidak lagi tersedia. Coba kembali ke beranda atau lihat fitur Facet."
        }
        primaryAction={{
          label: isEn ? "Back to Facet home" : "Kembali ke beranda",
          href: "/",
        }}
        secondaryAction={{
          label: isEn ? "Explore features" : "Lihat fitur",
          href: "/features",
          icon: "none",
        }}
        header={{
          brandName: "Facet",
          brandHref: "/",
          monogram: "S",
          cta: { label: isEn ? "Try free" : "Coba gratis", href: "/trial" },
        }}
        footerLeft={
          isEn
            ? "Facet · Online booking platform"
            : "Facet · Platform booking online"
        }
        footerRight={{
          label: isEn ? "Back to home →" : "Kembali ke beranda →",
          href: "/",
        }}
      />
    </div>
  );
}
