import type { Metadata } from "next";
import TrialPage from "@/components/TrialPage";
import { requestCopy } from "@/lib/lang-server";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, copy } = await requestCopy();
  return pageMetadata(copy.meta.trial, { path: "/trial", lang });
}

export default function Trial() {
  return <TrialPage />;
}
