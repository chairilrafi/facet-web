"use client";

import Link from "next/link";
import { CATEGORY_LABEL, formatPostDate, getFeaturedPost, getPosts } from "@/lib/posts";
import { useLang } from "./LangProvider";
import { Reveal } from "./Reveal";

export default function NewsSection() {
  const { lang, copy } = useLang();
  const featured = getFeaturedPost();
  const rest = getPosts()
    .filter((p) => p.slug !== featured.slug)
    .slice(0, 2);

  return (
    <section id="artikel" className="bg-white py-24 md:py-28">
      <div className="mx-auto max-w-shell px-6 md:px-10">
        <Reveal className="flex flex-col gap-4 border-b border-hairline pb-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-facet-600">
              {copy.articles.label}
            </p>
            <h2 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-tight text-ink md:text-3xl">
              {copy.articles.title}
            </h2>
          </div>
          <Link
            href="/blog"
            className="shrink-0 font-body text-sm font-semibold text-facet-600 underline-offset-4 hover:underline"
          >
            {copy.articles.link} →
          </Link>
        </Reveal>

        <Reveal delay={0.08} className="mt-10 grid gap-8 md:grid-cols-2 md:gap-10">
          <Link href={`/blog/${featured.slug}`} className="group block">
            <div className="overflow-hidden rounded-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={featured.cover}
                alt=""
                aria-hidden="true"
                className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.02]"
              />
            </div>
            <p className="mt-5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-facet-600">
              {CATEGORY_LABEL[featured.category][lang]}
            </p>
            <h3 className="mt-2 font-display text-xl font-semibold leading-snug tracking-tight text-ink group-hover:text-facet-600 md:text-2xl">
              {featured.title[lang]}
            </h3>
            <p className="mt-2 font-body text-sm leading-relaxed text-ink/55">
              {featured.excerpt[lang]}
            </p>
            <p className="mt-3 font-mono text-[11px] text-ink/45">
              {formatPostDate(featured.date, lang)} · {featured.readingMinutes} {copy.blog.readTime}
            </p>
          </Link>

          <div className="flex flex-col divide-y divide-hairline">
            {rest.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex gap-5 py-6 first:pt-0 last:pb-0"
              >
                <div className="h-24 w-24 shrink-0 overflow-hidden rounded-control">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={post.cover}
                    alt=""
                    aria-hidden="true"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-facet-600">
                    {CATEGORY_LABEL[post.category][lang]}
                  </p>
                  <h3 className="mt-1.5 font-display text-base font-semibold leading-snug tracking-tight text-ink group-hover:text-facet-600">
                    {post.title[lang]}
                  </h3>
                  <p className="mt-2 font-mono text-[11px] text-ink/45">
                    {formatPostDate(post.date, lang)} · {post.readingMinutes} {copy.blog.readTime}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
