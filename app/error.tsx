"use client";

import type { CSSProperties } from "react";
import StatePage from "@/components/states/StatePage";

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

export default function GlobalSegmentError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div style={FACET_VARS}>
      <StatePage
        illustration="500"
        codeLabel="500"
        badgeText="500 · Server gagal memproses"
        badgeTone="amber"
        title="Ada yang terputus di tengah jalan"
        subtitle="Terjadi gangguan sementara saat memuat halaman ini. Tidak ada data yang berubah. Silakan coba muat ulang sebentar lagi."
        primaryAction={{
          label: "Coba lagi",
          onClick: reset,
          icon: "refresh",
        }}
        secondaryAction={{
          label: "Kembali ke beranda",
          href: "/",
          icon: "none",
        }}
        digest={error?.digest}
        header={{
          brandName: "Facet",
          brandHref: "/",
          monogram: "S",
        }}
        footerLeft="Facet · Platform booking online"
        footerRight={{ label: "Kembali ke beranda →", href: "/" }}
      />
    </div>
  );
}
