export type TemplateId = "sporty" | "clinical" | "wellness" | "athletic";

/**
 * Spesifikasi gaya penuh per template — bukan sekadar warna.
 * Tema harus berbeda dalam tipografi, permukaan, bentuk, dan densitas.
 */
export interface TemplateStyle {
  primary: string;
  ink: string;
  bg: string;
  surface: string;
  tint: string;
  heroBg: string;
  heroInk: string;
  accentDark: string;
  border: string;
  fontDisplay: string;
  fontBody: string;
  fontMono: string;
  radius: number;
  btnRadius: number;
  density: "tight" | "structured" | "airy";
  button: "sharp" | "caps" | "pill";
  headlineCase: "none" | "uppercase";
  headlineTracking: string;
  headlineWeight: number;
  headlineLeading: number;
  heroBand: "solid" | "tint";
  divider: "hairline" | "soft";
  badge: string;
  styleName: string;
}

export const TEMPLATE_STYLE: Record<TemplateId, TemplateStyle> = {
  sporty: {
    primary: "#16A34A",
    ink: "#0A1533",
    bg: "#F8FAFC",
    surface: "#FFFFFF",
    tint: "#EEF2F7",
    heroBg: "#071A12",
    heroInk: "#FFFFFF",
    accentDark: "#0A1533",
    border: "#DFE5EE",
    fontDisplay:
      "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', system-ui, sans-serif",
    fontBody: "var(--font-inter), 'Inter', system-ui, sans-serif",
    fontMono:
      "var(--font-jetbrains-mono), 'JetBrains Mono', ui-monospace, monospace",
    radius: 4,
    btnRadius: 4,
    density: "tight",
    button: "caps",
    headlineCase: "uppercase",
    headlineTracking: "-0.03em",
    headlineWeight: 700,
    headlineLeading: 1.02,
    heroBand: "solid",
    divider: "hairline",
    badge: "SP",
    styleName: "Sporty",
  },
  wellness: {
    primary: "#7D8F73",
    ink: "#243027",
    bg: "#FAF8F4",
    surface: "#FFFFFF",
    tint: "#EDF1E6",
    heroBg: "#EDF1E6",
    heroInk: "#243027",
    accentDark: "#2F3D33",
    border: "#E6E3DA",
    fontDisplay: "var(--font-lora), 'Lora', Georgia, serif",
    fontBody: "var(--font-inter), 'Inter', system-ui, sans-serif",
    fontMono:
      "var(--font-jetbrains-mono), 'JetBrains Mono', ui-monospace, monospace",
    radius: 24,
    btnRadius: 9999,
    density: "airy",
    button: "pill",
    headlineCase: "none",
    headlineTracking: "-0.02em",
    headlineWeight: 500,
    headlineLeading: 1.12,
    heroBand: "tint",
    divider: "soft",
    badge: "WL",
    styleName: "Wellness",
  },
  clinical: {
    primary: "#0EA5E9",
    ink: "#0A1533",
    bg: "#F8FAFC",
    surface: "#FFFFFF",
    tint: "#E0F2FE",
    heroBg: "#EFF6FF",
    heroInk: "#0A1533",
    accentDark: "#0F172A",
    border: "#DFE5EE",
    fontDisplay: "var(--font-manrope), 'Manrope', system-ui, sans-serif",
    fontBody: "var(--font-inter), 'Inter', system-ui, sans-serif",
    fontMono:
      "var(--font-jetbrains-mono), 'JetBrains Mono', ui-monospace, monospace",
    radius: 10,
    btnRadius: 10,
    density: "structured",
    button: "sharp",
    headlineCase: "none",
    headlineTracking: "-0.01em",
    headlineWeight: 600,
    headlineLeading: 1.18,
    heroBand: "tint",
    divider: "hairline",
    badge: "CL",
    styleName: "Clinical",
  },
  athletic: {
    primary: "#F25C19",
    ink: "#111318",
    bg: "#FFFFFF",
    surface: "#FFFFFF",
    tint: "#F5F7FA",
    heroBg: "#0F4D5E",
    heroInk: "#FFFFFF",
    accentDark: "#121417",
    border: "#E4E7EC",
    fontDisplay:
      "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', var(--font-inter), system-ui, sans-serif",
    fontBody:
      "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', var(--font-inter), system-ui, sans-serif",
    fontMono:
      "var(--font-jetbrains-mono), 'JetBrains Mono', ui-monospace, monospace",
    radius: 22,
    btnRadius: 9999,
    density: "airy",
    button: "pill",
    headlineCase: "none",
    headlineTracking: "-0.03em",
    headlineWeight: 800,
    headlineLeading: 1.06,
    heroBand: "solid",
    divider: "hairline",
    badge: "AT",
    styleName: "Athletic",
  },
};

export function resolveTemplate(t?: string | null): TemplateId {
  const v = (t ?? "").toLowerCase();
  if (v === "clinical" || v === "wellness" || v === "sporty" || v === "athletic") return v;
  return "sporty";
}

export function getTemplateStyle(t?: string | null): TemplateStyle {
  return TEMPLATE_STYLE[resolveTemplate(t)];
}
