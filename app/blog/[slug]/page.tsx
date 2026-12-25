import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogArticle from "@/components/BlogArticle";
import { requestLang } from "@/lib/lang-server";
import { POSTS, getPost } from "@/lib/posts";
import { pageMetadata, siteBaseUrl } from "@/lib/seo";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [{ slug }, lang] = await Promise.all([params, requestLang()]);
  const post = getPost(slug);
  if (!post) {
    return { title: lang === "en" ? "Article not found — Facet" : "Artikel tidak ditemukan — Facet" };
  }
  const title = post.title[lang];
  const description = post.excerpt[lang];
  const base = pageMetadata(
    { title: `${title} — Facet`, description },
    { path: `/blog/${post.slug}`, lang, images: [post.cover] }
  );
  return {
    ...base,
    openGraph: {
      type: "article",
      title: `${title} — Facet`,
      description,
      url: `${siteBaseUrl()}/blog/${post.slug}`,
      siteName: "Facet",
      locale: lang === "en" ? "en_US" : "id_ID",
      publishedTime: post.date,
      authors: [post.author ?? "Facet"],
      images: [post.cover],
    },
  };
}

export default async function BlogArticlePage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const lang = await requestLang();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title[lang],
    description: post.excerpt[lang],
    image: post.cover,
    datePublished: post.date,
    dateModified: post.date,
    mainEntityOfPage: `${siteBaseUrl()}/blog/${post.slug}`,
    author: { "@type": "Organization", name: post.author ?? "Facet" },
    publisher: { "@type": "Organization", name: "Facet" },
    inLanguage: lang,
  };

  const headings = post.body[lang].filter((b) => b.type === "h2").map((b) => ("text" in b ? b.text : ""));

  return (
    <>
      <BlogArticle post={post} headings={headings} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
