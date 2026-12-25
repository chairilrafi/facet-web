import type { Metadata } from "next";
import {
  Inter,
  JetBrains_Mono,
  Lora,
  Manrope,
  Playfair_Display,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { LangProvider } from "@/components/LangProvider";
import { requestLang } from "@/lib/lang-server";
import { siteBaseUrl } from "@/lib/seo";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-lora",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair-display",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const fontClasses = [
  inter.variable,
  manrope.variable,
  plusJakartaSans.variable,
  lora.variable,
  playfairDisplay.variable,
  jetbrainsMono.variable,
].join(" ");

export const metadata: Metadata = {
  metadataBase: new URL(siteBaseUrl()),
  title: "Facet — Platform booking online multi-vertikal",
  description:
    "Facet untuk padel, futsal, pilates, yoga, dan klinik. Pembayaran langsung lewat gateway sendiri, multi-cabang, situs booking mandiri, dan custom domain.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = await requestLang();
  return (
    <html lang={lang} className={fontClasses}>
      <body className="min-h-screen bg-paper font-body text-ink antialiased">
        <LangProvider initialLang={lang}>
          {children}
        </LangProvider>
      </body>
    </html>
  );
}
