import type { CSSProperties } from "react";
import { LoadingState } from "@/components/states/StateViews";

const FACET_VARS = {
  "--brand-primary": "#2F5FE0",
  "--brand-ink": "#0A1533",
  "--brand-bg": "#F8FAFC",
  "--brand-surface": "#FFFFFF",
  "--brand-tint": "#EAF1FF",
  "--brand-border": "#DFE5EE",
} as CSSProperties;

export default function Loading() {
  return (
    <div style={FACET_VARS}>
      <LoadingState size="md" label="Memuat halaman" fullPage />
    </div>
  );
}
