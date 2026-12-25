import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { requestCopy } from "@/lib/lang-server";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, copy } = await requestCopy();
  return pageMetadata(copy.meta.terms, { path: "/terms", lang });
}

export default function Terms() {
  return <LegalPage docKey="terms" />;
}
