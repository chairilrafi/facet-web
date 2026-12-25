import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { requestCopy } from "@/lib/lang-server";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, copy } = await requestCopy();
  return pageMetadata(copy.meta.privacy, { path: "/privacy", lang });
}

export default function Privacy() {
  return <LegalPage docKey="privacy" />;
}
