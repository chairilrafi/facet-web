import type { Metadata } from "next";
import FeaturesPage from "@/components/FeaturesPage";
import { requestCopy } from "@/lib/lang-server";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, copy } = await requestCopy();
  return pageMetadata(copy.meta.features, { path: "/features", lang });
}

export default function Features() {
  return <FeaturesPage />;
}
