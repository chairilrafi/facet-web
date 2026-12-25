"use client";

import Link from "next/link";
import { useState } from "react";
import {
  CATEGORIES,
  CATEGORY_LABEL,
  formatPostDate,
  getFeaturedPost,
  getPosts,
  getPostsByCategory,
  type PostCategory,
} from "@/lib/posts";
import { useLang } from "./LangProvider";
import SiteNav from "./SiteNav";
import SiteFooter from "./SiteFooter";
import CrystalDivider from "./CrystalDivider";
import { Reveal } from "./Reveal";

type Filter = PostCategory | "semua";

export default function BlogIndex() {
  const { lang, copy, setLang } = useLang();
  const [filter, setFilter] = useState<Filter>("semua");

  const posts = getPostsByCategory(filter);
  const featured = filter === "semua" ? getFeaturedPost() : undefined;
  const list = featured ? posts.filter((p) => p.slug !== featured.slug) : posts;

  const chips: { value: Filter; label: string }[] = [
    { value: "semua", label: copy.blog.all },
    ...CATEGORIES.map((c) => ({ value: c, label: CATEGORY_LABEL[c][lang] })),
  ];

  return (
    <div className="min-h-screen bg-paper">
      <SiteNav copy={copy} lang={lang} onLangChange={setLang} variant="solid" />

      <main>
        <Reveal className="mx-auto max-w-shell px-6 pb-10 pt-16 md:px-10 md:pt-20">
          <h1 className="max-w-2xl font-display text-3xl font-semibold leading-[1.12] tracking-tight text-ink md:text-5xl">
            {copy.blog.title}
          </h1>
          <p className="mt-4 max-w-xl font-body text-base leading-relaxed text-ink/55">
            {copy.blog.body}
          </p>

          <div className="mt-9 flex flex-wrap gap-2">
            {chips.map((chip) => {
              const active = filter === chip.value;
              return (
                <button
                  key={chip.value}
                  type="button"
                  onClick={() => setFilter(chip.value)}
                  aria-pressed={active}
                  className={
                    "rounded-full border px-4 py-1.5 font-body text-xs font-medium transition " +
                    (active
                      ? "border-facet-600 bg-facet-600 text-white"
                      : "border-hairline bg-white text-ink/70 hover:border-facet-500/40 hover:text-ink")
                  }
                >
                  {chip.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {featured ? (
          <Reveal className="mx-auto max-w-shell px-6 pb-16 md:px-10 md:pb-20">
            <Link href={`/blog/${featured.slug}`} className="group grid gap-8 md:grid-cols-2 md:gap-12">
              <div className="overflow-hidden rounded-card">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={featured.cover}
                  alt=""
                  aria-hidden="true"
                  className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex flex-col justify-center">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-facet-600">
                  {copy.blog.featured} · {CATEGORY_LABEL[featured.category][lang]}
                </p>
                <h2 className="mt-3 font-display text-2xl font-semibold leading-snug tracking-tight text-ink group-hover:text-facet-600 md:text-3xl">
                  {featured.title[lang]}
                </h2>
                <p className="mt-4 font-body text-base leading-relaxed text-ink/55">
                  {featured.excerpt[lang]}
                </p>
                <p className="mt-5 font-mono text-[11px] text-ink/45">
                  {formatPostDate(featured.date, lang)} · {featured.readingMinutes} {copy.blog.readTime}
                </p>
                <span className="mt-5 font-body text-sm font-semibold text-facet-600 underline-offset-4 group-hover:underline">
                  {copy.blog.readMore} →
                </span>
              </div>
            </Link>
          </Reveal>
        ) : null}

        <Reveal className="mx-auto max-w-shell px-6 pb-16 md:px-10 md:pb-20">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="group block">
                <div className="overflow-hidden rounded-card">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={post.cover}
                    alt=""
                    aria-hidden="true"
                    className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-facet-600">
                  {CATEGORY_LABEL[post.category][lang]}
                </p>
                <h3 className="mt-2 font-display text-lg font-semibold leading-snug tracking-tight text-ink group-hover:text-facet-600">
                  {post.title[lang]}
                </h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-ink/55">
                  {post.excerpt[lang]}
                </p>
                <p className="mt-3 font-mono text-[11px] text-ink/45">
                  {formatPostDate(post.date, lang)} · {post.readingMinutes} {copy.blog.readTime}
                </p>
              </Link>
            ))}
          </div>

          {list.length === 0 && !featured ? (
            <p className="font-body text-sm text-ink/50">{copy.blog.notFound}</p>
          ) : null}
        </Reveal>

        <CrystalDivider from="#f8fafc" to="#0a1533" />
      </main>

      <SiteFooter copy={copy} />
    </div>
  );
}
