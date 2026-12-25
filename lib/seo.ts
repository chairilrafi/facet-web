import type { Metadata } from "next";
import type { PageMeta } from "./i18n";

const SITE_NAME = "Facet";

/** URL kanonis situs; dipakai metadataBase supaya og:url absolut. */
export function siteBaseUrl(): string {
  const raw = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://facet.app").trim();
  return raw.replace(/\/+$/, "");
}

/** Metadata halaman main-site dari dictionary bahasa aktif. */
export function pageMetadata(
  meta: PageMeta,
  opts?: {
    path?: string;
    lang?: "id" | "en";
    type?: "website" | "article";
    images?: string[];
    /** Origin kanonis (mis. https://padela.com untuk domain custom). */
    origin?: string;
  }
): Metadata {
  const origin = (opts?.origin ?? siteBaseUrl()).replace(/\/+$/, "");
  const url = `${origin}${opts?.path ?? "/"}`;
  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: url },
    openGraph: {
      title: meta.title,
      description: meta.description,
      type: opts?.type ?? "website",
      url,
      siteName: SITE_NAME,
      locale: opts?.lang === "en" ? "en_US" : "id_ID",
      images: opts?.images,
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: opts?.images,
    },
  };
}
