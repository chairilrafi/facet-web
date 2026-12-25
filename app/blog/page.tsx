import type { Metadata } from "next";
import BlogIndex from "@/components/BlogIndex";
import { requestCopy } from "@/lib/lang-server";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, copy } = await requestCopy();
  return pageMetadata(copy.meta.blog, { path: "/blog", lang });
}

export default function BlogPage() {
  return <BlogIndex />;
}
