"use client";

import Link from "next/link";
import { useState } from "react";
import {
  CATEGORY_LABEL,
  formatPostDate,
  getRelatedPosts,
  type Post,
  type PostBlock,
} from "@/lib/posts";
import { useLang } from "./LangProvider";
import SiteNav from "./SiteNav";
import SiteFooter from "./SiteFooter";
import CrystalDivider from "./CrystalDivider";
import { Reveal } from "./Reveal";

interface Props {
  post: Post;
  headings: string[];
}

export default function BlogArticle({ post, headings }: Props) {
  const { lang, copy, setLang } = useLang();
  const [copied, setCopied] = useState(false);
  const related = getRelatedPosts(post.slug, 3);
  const blocks = post.body[lang];

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const shareText = encodeURIComponent(post.title[lang]);

  return (
    <div className="min-h-screen bg-white">
      <SiteNav copy={copy} lang={lang} onLangChange={setLang} variant="solid" />

      <main>
        <article className="mx-auto max-w-shell px-6 pt-14 md:px-10 md:pt-20">
          <Reveal className="mx-auto max-w-reading">
            <Link
              href="/blog"
              className="font-body text-sm text-ink/55 underline-offset-4 hover:text-ink hover:underline"
            >
              ← {copy.blog.backToAll}
            </Link>

            <p className="mt-8 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-facet-600">
              {CATEGORY_LABEL[post.category][lang]}
            </p>
            <h1 className="mt-3 font-display text-3xl font-semibold leading-[1.12] tracking-tight text-ink md:text-[2.75rem]">
              {post.title[lang]}
            </h1>
            <p className="mt-4 font-body text-lg leading-relaxed text-ink/55">{post.subtitle[lang]}</p>
            <p className="mt-5 font-mono text-[11px] text-ink/45">
              {formatPostDate(post.date, lang)} · {post.readingMinutes} {copy.blog.readTime} ·{" "}
              {copy.blog.by} {post.author ?? "Tim Facet"}
            </p>

            <div className="mt-8 h-px w-full bg-hairline" />
          </Reveal>

          <Reveal delay={0.08} className="mx-auto mt-10 max-w-reading overflow-hidden rounded-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.cover}
              alt=""
              aria-hidden="true"
              className="aspect-[21/9] w-full object-cover"
            />
          </Reveal>

          <div className="mx-auto mt-12 grid gap-12 lg:max-w-shell lg:grid-cols-[minmax(0,720px)_minmax(0,1fr)] lg:gap-16">
            <div className="mx-auto w-full max-w-reading">
              {blocks.map((block, i) => (
                <Block key={i} block={block} headingIndex={headingIndexFor(blocks, i)} />
              ))}

              <div className="mt-14 h-px w-full bg-hairline" />

              <div className="mt-6 flex flex-wrap items-center gap-5 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/45">
                <span>{copy.blog.share}</span>
                <a
                  href={`https://wa.me/?text=${shareText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink/70 underline-offset-4 hover:text-facet-600 hover:underline"
                >
                  {copy.blog.shareWhatsapp}
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?text=${shareText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink/70 underline-offset-4 hover:text-facet-600 hover:underline"
                >
                  {copy.blog.shareX}
                </a>
                <button
                  type="button"
                  onClick={copyLink}
                  className="text-ink/70 underline-offset-4 hover:text-facet-600 hover:underline"
                >
                  {copied ? "✓" : copy.blog.shareCopy}
                </button>
              </div>
            </div>

            {headings.length > 0 ? (
              <aside className="hidden lg:block">
                <div className="sticky top-28 border-l border-hairline pl-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/40">
                    {copy.blog.onThisPage}
                  </p>
                  <ul className="mt-4 space-y-3">
                    {headings.map((h, i) => (
                      <li key={h}>
                        <a
                          href={`#h-${i}`}
                          className={
                            "font-body text-sm underline-offset-4 hover:underline " +
                            (i === 0 ? "text-facet-600" : "text-ink/60")
                          }
                        >
                          {h}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            ) : null}
          </div>
        </article>

        <section className="mx-auto max-w-shell px-6 py-20 md:px-10">
          <h2 className="font-display text-xl font-semibold tracking-tight text-ink">
            {copy.blog.related}
          </h2>
          <div className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <Link key={r.slug} href={`/blog/${r.slug}`} className="group block">
                <div className="overflow-hidden rounded-card">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={r.cover}
                    alt=""
                    aria-hidden="true"
                    className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-facet-600">
                  {CATEGORY_LABEL[r.category][lang]}
                </p>
                <h3 className="mt-2 font-display text-base font-semibold leading-snug tracking-tight text-ink group-hover:text-facet-600">
                  {r.title[lang]}
                </h3>
              </Link>
            ))}
          </div>
        </section>

        <CrystalDivider from="#ffffff" to="#0a1533" />
      </main>

      <SiteFooter copy={copy} />
    </div>
  );
}

function headingIndexFor(blocks: PostBlock[], i: number): number | undefined {
  if (blocks[i]?.type !== "h2") return undefined;
  return blocks.slice(0, i).filter((b) => b.type === "h2").length;
}

function Block({ block, headingIndex }: { block: PostBlock; headingIndex?: number }) {
  switch (block.type) {
    case "h2":
      return (
        <h2
          id={headingIndex !== undefined ? `h-${headingIndex}` : undefined}
          className="mt-12 scroll-mt-28 font-display text-2xl font-semibold leading-snug tracking-tight text-ink"
        >
          {block.text}
        </h2>
      );
    case "quote":
      return (
        <blockquote className="my-10 border-l-2 border-facet-600 pl-6">
          <p className="font-display text-lg italic leading-relaxed text-ink">{block.text}</p>
        </blockquote>
      );
    case "list":
      return (
        <ul className="my-6 space-y-3">
          {block.items.map((item, i) => (
            <li key={item} className="flex items-start gap-3 font-body leading-relaxed text-ink/70">
              {block.ordered ? (
                <span className="mt-0.5 font-mono text-xs text-facet-600">
                  {String(i + 1).padStart(2, "0")}
                </span>
              ) : (
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-facet-600" />
              )}
              {item}
            </li>
          ))}
        </ul>
      );
    case "figure":
      return (
        <figure className="my-10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={block.src}
            alt={block.alt}
            className="aspect-[16/9] w-full rounded-control object-cover"
          />
          <figcaption className="mt-3 font-mono text-[11px] text-ink/45">{block.caption}</figcaption>
        </figure>
      );
    case "p":
    default:
      return <p className="mt-5 font-body text-base leading-[1.75] text-ink/75">{block.text}</p>;
  }
}
