"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import technologyPhoto from "../../public/blog/technology.jpg";
import educationPhoto from "../../public/blog/education.jpg";
import communityPhoto from "../../public/blog/community.jpg";
import dhammaPhoto from "../../public/blog/dhamma.jpg";
import type { Lang } from "@/lib/i18n";
import { ui, type PostCategory } from "@/lib/content";
import { Icon } from "./Icon";
import { Lit } from "./Lit";

const photos = {
  technology: technologyPhoto,
  education: educationPhoto,
  community: communityPhoto,
  dhamma: dhammaPhoto,
};

/** Accent colour per category: used for dots, chips and the card's top rule. */
export const categoryAccent: Record<PostCategory, string> = {
  dhamma: "#f3a51d",
  education: "#3b78e8",
  community: "#c2414b",
  technology: "#2f9d8f",
};

export type PostCard = {
  slug: string;
  url: string;
  category: PostCategory;
  title: string;
  excerpt: string;
  dateLabel: string;
  readLabel: string;
  seed: number;
};

const cats: PostCategory[] = ["dhamma", "education", "community", "technology"];

function CategoryPill({ category, label }: { category: PostCategory; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-black/40 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: categoryAccent[category] }} />
      {label}
    </span>
  );
}

/**
 * Article list with category filter and search.
 * `featured` (blog page) shows the first result as a large spotlight card above the grid.
 */
export function BlogExplorer({ lang, posts, limit, featured = false }: { lang: Lang; posts: PostCard[]; limit?: number; featured?: boolean }) {
  const t = ui.blog;
  const [cat, setCat] = useState<PostCategory | "all">("all");
  const [q, setQ] = useState("");

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: posts.length };
    for (const p of posts) c[p.category] = (c[p.category] ?? 0) + 1;
    return c;
  }, [posts]);

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return posts.filter(
      (p) => (cat === "all" || p.category === cat) && (!s || `${p.title} ${p.excerpt}`.toLowerCase().includes(s)),
    );
  }, [posts, cat, q]);

  const shown = list.slice(0, limit ?? list.length);
  const [lead, ...rest] = featured ? shown : [undefined, ...shown];

  return (
    <div>
      <div className={featured ? "glass sticky top-20 z-20 -mx-2 rounded-[1.75rem] p-2 sm:mx-0" : ""}>
        <div className="flex min-w-0 flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
          <div role="group" aria-label={lang === "si" ? "ලිපි කාණ්ඩ" : "Article categories"} className="flex min-w-0 max-w-full gap-2 overflow-x-auto overscroll-x-contain p-0.5">
            {(["all", ...cats] as const).map((c) => {
              const active = cat === c;
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCat(c)}
                  className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-all duration-300 ${
                    active ? "border-fg bg-fg text-bg shadow-lg" : "border-line bg-card hover:-translate-y-0.5 hover:border-fg/30"
                  }`}
                >
                  {c !== "all" && <span className="h-2 w-2 rounded-full" style={{ background: categoryAccent[c] }} />}
                  {c === "all" ? t.all[lang] : t.cat[c][lang]}
                  <span className={`rounded-full px-1.5 text-[0.7rem] tabular-nums ${active ? "bg-bg/20" : "bg-bg2 text-muted"}`}>{counts[c] ?? 0}</span>
                </button>
              );
            })}
          </div>
          <label className="relative block w-full xl:w-72 xl:shrink-0">
            <span className="sr-only">{t.search[lang]}</span>
            <Icon name="search" size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.search[lang]} className="field !rounded-full !py-2.5 pl-11" />
          </label>
        </div>
      </div>

      {shown.length === 0 ? (
        <div className="mt-12 grid place-items-center gap-4 rounded-4xl border border-dashed border-line px-6 py-16 text-center">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-bg2 text-muted"><Icon name="search" size={24} /></span>
          <p className="text-muted">{t.none[lang]}</p>
        </div>
      ) : (
        <>
          {lead && (
            <Lit href={lead.url} className="surface group mt-8 grid overflow-hidden rounded-[2rem] lg:grid-cols-[1.25fr_1fr]">
              <div className="relative min-h-64 overflow-hidden lg:min-h-[26rem]">
                <Image
                  src={photos[lead.category]}
                  alt=""
                  fill
                  priority
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  placeholder="blur"
                  className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-black/20" />
                <div className="absolute left-5 top-5"><CategoryPill category={lead.category} label={t.cat[lead.category][lang]} /></div>
              </div>
              <div className="relative flex flex-col justify-center p-7 sm:p-10">
                <span className="absolute inset-x-0 top-0 h-1 lg:inset-y-0 lg:left-0 lg:right-auto lg:h-auto lg:w-1" style={{ background: categoryAccent[lead.category] }} />
                <p className="flex items-center gap-2 text-sm text-muted">
                  <Icon name="calendar" size={15} /> {lead.dateLabel}
                  <span className="opacity-40">•</span>
                  <Icon name="clock" size={15} /> {lead.readLabel}
                </p>
                <h2 className="display mt-4 text-3xl leading-tight sm:text-4xl">{lead.title}</h2>
                <p className="mt-4 line-clamp-4 text-lg text-muted">{lead.excerpt}</p>
                <span className="mt-8 grid h-12 w-12 place-items-center rounded-full bg-fg text-bg transition duration-300 group-hover:translate-x-1 group-hover:bg-lamp group-hover:text-[#1b0f02]">
                  <Icon name="arrowRight" size={20} />
                </span>
              </div>
            </Lit>
          )}

          {rest.length > 0 && (
            <ul className={`grid gap-6 sm:grid-cols-2 lg:grid-cols-3 ${featured ? "mt-6" : "mt-8"}`}>
              {rest.map((p) =>
                p ? (
                  <li key={p.slug}>
                    <Lit href={p.url} className="surface group flex h-full flex-col overflow-hidden rounded-[1.75rem] transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
                      <div className="relative h-48 overflow-hidden">
                        <Image
                          src={photos[p.category]}
                          alt=""
                          fill
                          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                          placeholder="blur"
                          className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
                        <div className="absolute left-4 top-4"><CategoryPill category={p.category} label={t.cat[p.category][lang]} /></div>
                        <span className="absolute bottom-4 right-4 grid h-10 w-10 translate-y-2 place-items-center rounded-full bg-white text-[#1b0f02] opacity-0 shadow-lg transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                          <Icon name="arrowUpRight" size={17} />
                        </span>
                      </div>
                      <div className="h-0.5 w-0 transition-all duration-500 group-hover:w-full" style={{ background: categoryAccent[p.category] }} />
                      <div className="flex flex-1 flex-col p-6">
                        <h3 className="title text-lg leading-snug">{p.title}</h3>
                        <p className="mt-2 line-clamp-3 flex-1 text-[0.95rem] text-muted">{p.excerpt}</p>
                        <p className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-line pt-4 text-sm text-muted">
                          <Icon name="calendar" size={14} /> {p.dateLabel}
                          <span className="opacity-40">•</span>
                          <Icon name="clock" size={14} /> {p.readLabel}
                        </p>
                      </div>
                    </Lit>
                  </li>
                ) : null,
              )}
            </ul>
          )}
        </>
      )}
    </div>
  );
}
