import type { Metadata } from "next";
import ContactPage from "@/components/ContactPage";
import { requestCopy } from "@/lib/lang-server";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, copy } = await requestCopy();
  return pageMetadata(copy.meta.contact, { path: "/contact", lang });
}

export default function Contact() {
  return <ContactPage />;
}
