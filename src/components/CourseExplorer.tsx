"use client";

import { useMemo, useState } from "react";
import type { Lang } from "@/lib/i18n";
import { courses, ui, type Course } from "@/lib/content";
import { Icon } from "./Icon";
import { Book } from "./Cover";

const levels = ["all", "beginner", "intermediate", "advanced"] as const;

const levelColor: Record<Course["level"], string> = {
  beginner: "#2f9d8f",
  intermediate: "#f3a51d",
  advanced: "#c2414b",
};

export function CourseExplorer({ lang }: { lang: Lang }) {
  const t = ui.academy;
  const [level, setLevel] = useState<(typeof levels)[number]>("all");
  const [q, setQ] = useState("");

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: courses.length };
    for (const x of courses) c[x.level] = (c[x.level] ?? 0) + 1;
    return c;
  }, []);

  const list = useMemo<Course[]>(() => {
    const s = q.trim().toLowerCase();
    return courses.filter(
      (c) => (level === "all" || c.level === level) && (!s || `${c.title.si} ${c.title.en} ${c.subtitle.si} ${c.subtitle.en}`.toLowerCase().includes(s)),
    );
  }, [level, q]);

  return (
    <div>
      <div className="glass flex min-w-0 flex-col gap-3 rounded-[1.75rem] p-2 xl:flex-row xl:items-center xl:justify-between">
        <div role="group" aria-label="Level" className="flex min-w-0 max-w-full gap-1 overflow-x-auto overscroll-x-contain rounded-full bg-bg2/70 p-1">
          {levels.map((l) => {
            const active = level === l;
            return (
              <button
                key={l}
                type="button"
                aria-pressed={active}
                onClick={() => setLevel(l)}
                className={`inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-all duration-300 ${
                  active ? "bg-fg text-bg shadow-md" : "text-muted hover:text-fg"
                }`}
              >
                {l !== "all" && <span className="h-2 w-2 rounded-full" style={{ background: levelColor[l] }} />}
                {t.level[l][lang]}
                <span className={`rounded-full px-1.5 text-[0.7rem] tabular-nums ${active ? "bg-bg/20" : "bg-card"}`}>{counts[l] ?? 0}</span>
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

      {list.length === 0 ? (
        <div className="mt-12 grid place-items-center gap-4 rounded-4xl border border-dashed border-line px-6 py-16 text-center">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-bg2 text-muted"><Icon name="book" size={24} /></span>
          <p className="text-muted">{t.none[lang]}</p>
        </div>
      ) : (
        <ul className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 min-[400px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          {list.map((c) => (
            <li key={c.id} id={c.id} className="group scroll-mt-28">
              <div className="relative px-3 pt-2">
                <div className="transition-transform duration-500 group-hover:-translate-y-2">
                  <Book seed={c.seed} title={c.title[lang]} badge={c.kind === "pdf" ? "PDF" : undefined} />
                </div>
                {/* shelf */}
                <div aria-hidden="true" className="absolute -bottom-3 left-0 right-0 h-3 rounded-md bg-gradient-to-b from-[#b07a3b] to-[#6e4418] shadow-[0_10px_18px_-8px_rgba(0,0,0,.6)] dark:from-[#5a3a1a] dark:to-[#2e1c0b]" />
              </div>
              <div className="mt-7 px-1">
                <p className="text-sm font-semibold leading-snug">{c.subtitle[lang]}</p>
                <p className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-0.5 font-medium">
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: levelColor[c.level] }} />
                    {t.level[c.level][lang]}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-bg2 px-2.5 py-0.5 text-muted">
                    <Icon name={c.kind === "pdf" ? "book" : "cap"} size={12} />
                    {t.kind[c.kind][lang]}
                  </span>
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
