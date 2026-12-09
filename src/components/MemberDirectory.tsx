"use client";

import { useState } from "react";
import Image from "next/image";
import type { Lang } from "@/lib/i18n";
import { members, memberCategories, memberCopy as t, type MemberCategory } from "@/lib/members";
import { Icon } from "./Icon";

const initials = (name: string) =>
  name.replace(/^(Most Venerable|Mr\.?|Mrs\.?|Ms\.?)\s+/, "").split(" ").slice(0, 2).map((part) => part[0]).join("");

export function MemberDirectory({ lang }: { lang: Lang }) {
  const [category, setCategory] = useState<MemberCategory | "all">("advisors");
  const [query, setQuery] = useState("");
  const term = query.trim().toLocaleLowerCase();
  const filtered = members.filter((m) => (category === "all" || m.category === category) &&
    `${m.name.en} ${m.name.si} ${m.role.en} ${m.role.si}`.toLocaleLowerCase().includes(term));
  const categories = Object.keys(memberCategories) as MemberCategory[];
  const tally = (key: MemberCategory | "all") => key === "all" ? members.length : members.filter((m) => m.category === key).length;

  return (
    <section className="wrap pb-20" aria-label={t.title[lang]}>
      <div className="rounded-4xl border border-line bg-card p-4 sm:p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-3 text-sm font-semibold" aria-live="polite" aria-atomic="true">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-lamp/15 text-lamp"><Icon name="users" size={20} /></span>
            <span><span className="text-lg tabular-nums">{filtered.length}</span> <span className="text-muted">{t.count[lang]}</span></span>
          </p>
          <label className="relative w-full sm:w-80">
            <span className="sr-only">{t.search[lang]}</span>
            <Icon name="search" size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t.search[lang]} className="field !rounded-full !pl-11" />
          </label>
        </div>

        <div role="group" aria-label={t.categories[lang]} className="-mx-4 mt-4 flex gap-2 overflow-x-auto border-t border-line px-4 pt-4 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
          {[...categories, "all" as const].map((key) => {
            const active = category === key;
            return (
              <button key={key} type="button" aria-pressed={active} onClick={() => setCategory(key)} className={`inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${active ? "bg-fg text-bg shadow-sm" : "bg-bg2 text-muted hover:bg-lamp/15 hover:text-fg"}`}>
                {key === "all" ? t.all[lang] : memberCategories[key][lang]}
                <span className={`min-w-5 rounded-full px-1.5 text-center text-xs tabular-nums ${active ? "bg-bg/20" : "bg-solid"}`}>{tally(key)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length ? (
        <ul className="mt-5 grid gap-5 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((member) => (
            <li key={member.id} className="group relative flex flex-col overflow-hidden rounded-4xl border border-line bg-solid transition-all duration-300 hover:-translate-y-1 hover:border-lamp/40 hover:shadow-xl">
              <div className="relative aspect-[5/4] overflow-hidden bg-gradient-to-br from-lamp/20 via-bg2 to-gen/15">
                <div aria-hidden="true" className="absolute left-1/2 top-[18%] h-[70%] w-[70%] -translate-x-1/2 rounded-full bg-lamp/15 opacity-60 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                {member.image ? (
                  <Image src={member.image} alt={member.name[lang]} fill sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 480px) 50vw, 100vw" className="object-contain object-bottom px-4 pt-6 transition-transform duration-500 motion-safe:group-hover:scale-105" />
                ) : (
                  <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
                    <span className="grid h-28 w-28 place-items-center rounded-full bg-gradient-to-br from-lamp2 to-lamp p-[3px] shadow-lg shadow-lamp/20">
                      <span className="grid h-full w-full place-items-center rounded-full bg-card text-3xl font-semibold tracking-wide text-fg">{initials(member.name.en)}</span>
                    </span>
                  </div>
                )}
                {member.category && (
                  <span className="absolute left-3 top-3 rounded-full bg-black/40 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                    {memberCategories[member.category][lang]}
                  </span>
                )}
                <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-lamp/60 to-transparent" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-semibold leading-snug">{member.name[lang]}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{member.role[lang]}</p>
                <div aria-hidden="true" className="mt-5 h-0.5 w-8 rounded-full bg-lamp/60 transition-all duration-500 group-hover:w-16 group-hover:bg-lamp" />
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-5 rounded-4xl border border-dashed border-line px-6 py-16 text-center">
          <span className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-lamp/15 text-lamp"><Icon name="users" size={28} /></span>
          <p className="text-muted">{term ? t.none[lang] : t.pending[lang]}</p>
          <button type="button" onClick={() => { setCategory("all"); setQuery(""); }} className="btn btn-ghost mt-5">{t.clear[lang]}</button>
        </div>
      )}
    </section>
  );
}
