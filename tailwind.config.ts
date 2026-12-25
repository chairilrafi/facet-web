import type { Config } from "tailwindcss";

/**
 * Warna didefinisikan lewat primitive CSS var (globals.css) dibungkus color-mix
 * supaya modifier opacity Tailwind (`text-ink/55`, `border-hairline/60`) bekerja.
 * Tanpa pembungkus ini, kelas ber-opacity tidak ter-generate sama sekali.
 */
const varColor = (name: string) =>
  `color-mix(in srgb, var(${name}) calc(<alpha-value> * 100%), transparent)`;

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "var(--brand-primary)",
        facet: {
          100: varColor("--facet-100"),
          200: varColor("--facet-200"),
          300: varColor("--facet-300"),
          400: varColor("--facet-400"),
          500: varColor("--facet-500"),
          600: varColor("--facet-600"),
          700: varColor("--facet-700"),
          800: varColor("--facet-800"),
          900: varColor("--facet-900"),
        },
        prism: varColor("--prism-100"),
        paper: varColor("--paper"),
        surface: varColor("--surface"),
        hairline: varColor("--hairline"),
        ink: varColor("--facet-900"),
      },
      fontFamily: {
        brand: ["var(--brand-font)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        card: "20px",
        control: "12px",
      },
      maxWidth: {
        shell: "1200px",
        reading: "720px",
      },
      boxShadow: {
        device: "var(--shadow-device)",
      },
    },
  },
  plugins: [],
};

export default config;
