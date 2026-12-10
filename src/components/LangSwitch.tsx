"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { Lang } from "@/lib/i18n";
import { ui } from "@/lib/content";

/**
 * Switching language swaps the whole [lang] tree, which would normally drop the visitor
 * back at the hero. Before switching we remember which element of <main> was being read
 * (as a child-index path, since both locales render the same structure) and how far into
 * it; after the switch we scroll that same element back to the same spot. Pixel offsets
 * alone would drift because Sinhala text is longer than English.
 */
const KEY = "fg-lang-pos";
const MAX_AGE = 15_000;

type Saved = { path: string; anchor: number[]; frac: number; y: number; ratio: number; t: number };

function capture(targetPath: string): Saved | null {
  const main = document.getElementById("main");
  if (!main || window.scrollY < 40) return null;
  const y = Math.round(window.innerHeight / 3);
  let el = document
    .elementsFromPoint(window.innerWidth / 2, y)
    .find((e) => e !== main && main.contains(e)) as HTMLElement | undefined;
  if (!el) return null;
  // Prefer a reasonably large block: small inline nodes are less stable across locales.
  while (el.parentElement && el.parentElement !== main && el.getBoundingClientRect().height < 120) {
    el = el.parentElement;
  }
  const anchor: number[] = [];
  for (let n: HTMLElement = el; n !== main; n = n.parentElement!) {
    anchor.unshift(Array.prototype.indexOf.call(n.parentElement!.children, n));
  }
  const rect = el.getBoundingClientRect();
  const max = document.documentElement.scrollHeight - window.innerHeight;
  return {
    path: targetPath,
    anchor,
    frac: rect.height ? (y - rect.top) / rect.height : 0,
    y,
    ratio: max > 0 ? window.scrollY / max : 0,
    t: Date.now(),
  };
}

function restore(s: Saved) {
  const main = document.getElementById("main");
  let el: Element | null | undefined = main;
  for (const i of s.anchor) el = el?.children[i];
  if (el) {
    const rect = el.getBoundingClientRect();
    const top = window.scrollY + rect.top + Math.max(0, Math.min(1, s.frac)) * rect.height - s.y;
    window.scrollTo({ top: Math.max(0, top), behavior: "instant" });
  } else {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({ top: s.ratio * max, behavior: "instant" });
  }
}

export function LangSwitch({ lang }: { lang: Lang }) {
  const router = useRouter();
  const pathname = usePathname() ?? `/${lang}`;
  const other: Lang = lang === "si" ? "en" : "si";
  const target = pathname.replace(/^\/(si|en)(?=\/|$)/, `/${other}`);

  // After the switch (soft navigation or full reload) put the reader back where they were.
  useEffect(() => {
    let saved: Saved | null = null;
    try {
      saved = JSON.parse(sessionStorage.getItem(KEY) ?? "null");
      sessionStorage.removeItem(KEY);
    } catch {
      return;
    }
    if (!saved || saved.path !== window.location.pathname || Date.now() - saved.t > MAX_AGE) return;
    const s = saved;

    // Re-apply a few times while fonts and images settle, unless the visitor scrolls first.
    let cancelled = false;
    const stop = () => { cancelled = true; };
    const opts = { passive: true, once: true } as const;
    window.addEventListener("wheel", stop, opts);
    window.addEventListener("touchmove", stop, opts);
    window.addEventListener("keydown", stop, { once: true });
    const run = () => { if (!cancelled) restore(s); };
    const raf = requestAnimationFrame(run);
    const timers = [150, 500, 1200].map((ms) => window.setTimeout(run, ms));
    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchmove", stop);
      window.removeEventListener("keydown", stop);
    };
  }, [lang]);

  return (
    <Link
      href={target}
      hrefLang={other}
      lang={other}
      scroll={false}
      onClick={(e) => {
        document.cookie = `lang=${other}; path=/; max-age=31536000; samesite=lax`;
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        try {
          const s = capture(target);
          if (s) sessionStorage.setItem(KEY, JSON.stringify(s));
        } catch {
          /* storage unavailable: switch without restoring */
        }
        router.push(target + window.location.search + window.location.hash, { scroll: false });
      }}
      aria-label={ui.nav.language[lang]}
      title={ui.nav.language[lang]}
      className="icon-btn !w-auto px-3 text-sm font-semibold"
    >
      {ui.nav.langShort[lang]}
    </Link>
  );
}
