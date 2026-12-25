import type { Metadata } from "next";
import AboutPage from "@/components/AboutPage";
import { requestCopy } from "@/lib/lang-server";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, copy } = await requestCopy();
  return pageMetadata(copy.meta.about, { path: "/about", lang });
}

export default function About() {
  return <AboutPage />;
}
