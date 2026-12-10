"use client";

import { Fragment, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ui } from "@/lib/content";
import { href, type Lang } from "@/lib/i18n";
import { Icon, type IconName } from "@/components/Icon";
import { Wheel } from "@/components/Logo";

/**
 * Floating AI assistant. Launcher sits just above the WhatsApp button; the panel is full screen on
 * phones and a card on desktop. Answers stream from /api/chat (NDJSON). The conversation is kept in
 * localStorage on this device only. Model text is rendered with a tiny safe markdown subset
 * (bold, lists, links, [n] citations): never as HTML.
 */

type Product = "auto" | "dsms" | "academy" | "events" | "community" | "giving";
type Source = { n: number; title: string; url?: string };
type Msg = {
  role: "user" | "assistant";
  content: string;
  id?: string;
  sources?: Source[];
  status?: "streaming" | "done" | "partial" | "error";
  rating?: "up" | "down";
};

const STORE_KEY = "fg-chat-v1";
const PRODUCTS: Product[] = ["auto", "dsms", "academy", "events", "community", "giving"];
const t = ui.chat;
/** One icon per quick question, in the order of `ui.chat.quick`. */
const QUICK_ICONS: IconName[] = ["sparkles", "chart", "smartphone", "cap", "calendar", "users", "heart"];

/* small stroke icons that the shared Icon set doesn't have */
const svg = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;
const Glyph = {
  trash: (s = 18) => <svg {...svg} width={s} height={s}><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" /></svg>,
  copy: (s = 15) => <svg {...svg} width={s} height={s}><rect x="9" y="9" width="12" height="12" rx="2" /><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" /></svg>,
  retry: (s = 14) => <svg {...svg} width={s} height={s}><path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5" /></svg>,
  up: (s = 15) => <svg {...svg} width={s} height={s}><path d="M7 10v11H3V10zM7 10l4-8a3 3 0 0 1 3 3v4h6a2 2 0 0 1 2 2.3l-1.4 8A2 2 0 0 1 18.6 21H7" /></svg>,
  down: (s = 15) => <svg {...svg} width={s} height={s}><path d="M17 14V3h4v11zM17 14l-4 8a3 3 0 0 1-3-3v-4H4a2 2 0 0 1-2-2.3l1.4-8A2 2 0 0 1 5.4 3H17" /></svg>,
  shield: (s = 13) => <svg {...svg} width={s} height={s}><path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z" /></svg>,
};

/** Gold avatar with the dhamma wheel, used in the header, the welcome screen and beside answers. */
function Avatar({ className, wheel }: { className: string; wheel: string }) {
  return (
    <span aria-hidden="true" className={`grid shrink-0 place-items-center bg-gradient-to-br from-lamp2 to-lamp text-[#1b0f02] ${className}`}>
      <Wheel className={wheel} />
    </span>
  );
}

/* ---------------- safe mini markdown ---------------- */

const PAGES = "events|blog|academy|software|community|about|donate|contact|join";
const INLINE = new RegExp(
  [
    String.raw`\*\*([^*\n]+)\*\*`, // 1 bold
    String.raw`\[([^\]\n]+)\]\(((?:https?:\/\/|\/)[^\s)]+)\)`, // 2,3 [text](url)
    String.raw`(https?:\/\/[^\s<>()]+[^\s<>().,;:!?'"])`, // 4 bare url
    String.raw`\[(\d{1,2})\]`, // 5 citation
    String.raw`(^|[\s(])(\/(?:${PAGES})(?:\/[\w-]+)*)`, // 6 prefix, 7 site path (no lookbehind: older Safari)
  ].join("|"),
  "g",
);

function linkProps(url: string, lang: Lang) {
  if (url.startsWith("/")) {
    const path = url.replace(/^\/(si|en)(?=\/|$)/, "") || "/";
    return { href: href(lang, path) };
  }
  return { href: url, target: "_blank", rel: "noopener noreferrer" };
}

function Inline({ text, lang, sources }: { text: string; lang: Lang; sources: Source[] }) {
  const out: ReactNode[] = [];
  let last = 0;
  let i = 0;
  for (const m of text.matchAll(INLINE)) {
    const at = m.index ?? 0;
    if (at > last) out.push(text.slice(last, at));
    last = at + m[0].length;
    const k = i++;
    const link = "font-semibold text-gen underline decoration-gen/30 underline-offset-2 hover:decoration-gen";
    if (m[1]) out.push(<strong key={k}>{m[1]}</strong>);
    else if (m[2] && m[3]) out.push(<a key={k} className={link} {...linkProps(m[3], lang)}>{m[2]}</a>);
    else if (m[4]) out.push(<a key={k} className={`${link} break-all`} {...linkProps(m[4], lang)}>{m[4]}</a>);
    else if (m[5]) {
      const s = sources.find((x) => x.n === Number(m[5]));
      if (s?.url)
        out.push(
          <a key={k} {...linkProps(s.url, lang)} title={s.title} className="mx-0.5 inline-grid h-4 min-w-4 place-items-center rounded-full bg-gen/15 px-1 align-[0.15em] text-[0.65rem] font-bold text-gen no-underline hover:bg-gen/25">
            {m[5]}
          </a>,
        );
    } else if (m[7]) {
      out.push(m[6] ?? "", <a key={k} className={link} {...linkProps(m[7], lang)}>{m[7]}</a>);
    }
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

function Markdown({ text, lang, sources }: { text: string; lang: Lang; sources: Source[] }) {
  const blocks: ReactNode[] = [];
  let list: { ordered: boolean; items: string[] } | null = null;
  const flush = () => {
    if (!list) return;
    const L = list.ordered ? "ol" : "ul";
    blocks.push(
      <L key={blocks.length} className={`my-1.5 space-y-1 pl-5 ${list.ordered ? "list-decimal" : "list-disc"} marker:text-muted`}>
        {list.items.map((it, j) => <li key={j}><Inline text={it} lang={lang} sources={sources} /></li>)}
      </L>,
    );
    list = null;
  };
  for (const raw of text.split("\n")) {
    const line = raw.trim();
    const bullet = line.match(/^[-*•]\s+(.*)$/);
    const num = line.match(/^\d+[.)]\s+(.*)$/);
    if (bullet || num) {
      const ordered = !!num;
      if (list && list.ordered !== ordered) flush();
      list ??= { ordered, items: [] };
      list.items.push((bullet ?? num)![1]);
      continue;
    }
    flush();
    if (!line) continue;
    const heading = line.match(/^#{1,4}\s+(.*)$/);
    blocks.push(
      <p key={blocks.length} className={heading ? "mt-2 font-semibold" : "my-1.5 first:mt-0 last:mb-0"}>
        <Inline text={heading ? heading[1] : line} lang={lang} sources={sources} />
      </p>,
    );
  }
  flush();
  return <>{blocks}</>;
}

/* ---------------- widget ---------------- */

export function ChatWidget({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [product, setProduct] = useState<Product>("auto");
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState<number | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const loaded = useRef(false);

  // restore the saved conversation
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE_KEY) ?? "null") as { msgs?: Msg[]; product?: Product } | null;
      if (saved?.msgs) setMsgs(saved.msgs.filter((m) => m.status !== "streaming"));
      if (saved?.product && PRODUCTS.includes(saved.product)) setProduct(saved.product);
    } catch {
      /* ignore */
    }
    loaded.current = true;
  }, []);

  useEffect(() => {
    if (!loaded.current || busy) return;
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({ msgs: msgs.slice(-30), product }));
    } catch {
      /* storage full or blocked */
    }
  }, [msgs, product, busy]);

  // keep the latest message in view
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs, open]);

  const close = useCallback(() => {
    setOpen(false);
    launcherRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    // stop the page scrolling behind the full-screen panel on phones
    const mq = window.matchMedia("(max-width: 1023px)");
    const prev = document.body.style.overflow;
    if (mq.matches) document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, close]);

  const update = (fn: (m: Msg) => Msg) =>
    setMsgs((all) => {
      const copy = all.slice();
      copy[copy.length - 1] = fn(copy[copy.length - 1]);
      return copy;
    });

  async function ask(question: string, base: Msg[] = msgs) {
    const q = question.trim().slice(0, 1000);
    if (!q || busy) return;
    const history = base
      .filter((m) => m.status !== "error" && m.content)
      .slice(-8)
      .map((m) => ({ role: m.role, content: m.content }));
    setMsgs([...base, { role: "user", content: q }, { role: "assistant", content: "", status: "streaming" }]);
    setInput("");
    if (inputRef.current) inputRef.current.style.height = "auto";
    setBusy(true);
    const ctrl = new AbortController();
    abortRef.current = ctrl;

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: q, lang, product: product === "auto" ? undefined : product, history }),
        signal: ctrl.signal,
      });
      if (!res.ok || !res.body) {
        const err = (await res.json().catch(() => null)) as { message?: string } | null;
        update((m) => ({ ...m, content: err?.message ?? t.network[lang], status: "error" }));
        return;
      }
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let buf = "";
      let finished = false;
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buf += dec.decode(value, { stream: true });
        let nl: number;
        while ((nl = buf.indexOf("\n")) >= 0) {
          const line = buf.slice(0, nl);
          buf = buf.slice(nl + 1);
          if (!line.trim()) continue;
          const ev = JSON.parse(line) as { t: string; v?: string; id?: string; path?: string; sources?: Source[]; message?: string };
          if (ev.t === "d") update((m) => ({ ...m, content: m.content + (ev.v ?? "") }));
          else if (ev.t === "err") update((m) => ({ ...m, content: m.content || (ev.message ?? t.network[lang]), status: "error" }));
          else if (ev.t === "done") {
            finished = true;
            update((m) => ({
              ...m,
              id: ev.id,
              sources: ev.sources ?? [],
              status: m.status === "error" || ev.path === "error" ? "error" : ev.path === "partial" ? "partial" : "done",
            }));
          }
        }
      }
      if (!finished) update((m) => ({ ...m, status: m.content ? "partial" : "error", content: m.content || t.network[lang] }));
    } catch (e) {
      const aborted = (e as Error)?.name === "AbortError";
      update((m) => ({ ...m, status: m.content ? "partial" : aborted ? "partial" : "error", content: m.content || (aborted ? "" : t.network[lang]) }));
    } finally {
      setBusy(false);
      abortRef.current = null;
    }
  }

  function retry() {
    const lastUser = [...msgs].reverse().findIndex((m) => m.role === "user");
    if (lastUser < 0) return;
    const idx = msgs.length - 1 - lastUser;
    ask(msgs[idx].content, msgs.slice(0, idx));
  }

  async function rate(i: number, rating: "up" | "down") {
    const m = msgs[i];
    if (!m.id || m.rating) return;
    setMsgs((all) => all.map((x, j) => (j === i ? { ...x, rating } : x)));
    fetch("/api/chat/feedback", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: m.id, rating }) }).catch(() => {});
  }

  async function copy(i: number) {
    try {
      await navigator.clipboard.writeText(msgs[i].content);
      setCopied(i);
      setTimeout(() => setCopied(null), 1500);
    } catch {
      /* clipboard blocked */
    }
  }

  function clear() {
    abortRef.current?.abort();
    setMsgs([]);
    try {
      localStorage.removeItem(STORE_KEY);
    } catch {
      /* ignore */
    }
    inputRef.current?.focus();
  }

  const last = msgs[msgs.length - 1];
  const actionBtn = "grid h-8 w-8 place-items-center rounded-full transition-colors hover:bg-bg2 hover:text-fg";
  const headBtn = "grid h-10 w-10 place-items-center rounded-full text-white/80 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60";

  return (
    <>
      {/* launcher: stacked above the WhatsApp button */}
      <button
        ref={launcherRef}
        type="button"
        onClick={() => (open ? close() : setOpen(true))}
        aria-label={t.open[lang]}
        aria-expanded={open}
        aria-controls="fg-chat"
        className={`group fixed right-4 z-40 flex items-center rounded-full bg-gradient-to-br from-lamp2 to-lamp p-3 text-[#1b0f02] shadow-[0_12px_32px_-10px_rgba(232,154,0,0.8)] ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-lamp/40 bottom-[calc(max(0.75rem,env(safe-area-inset-bottom))+9.25rem)] lg:bottom-[5.5rem] lg:right-6 lg:hover:gap-2 lg:hover:pr-5 ${open ? "max-lg:hidden" : ""}`}
      >
        {!open && msgs.length === 0 && (
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-full bg-lamp/50 motion-safe:animate-ping motion-safe:[animation-iteration-count:3]" />
        )}
        <Icon name={open ? "x" : "sparkles"} size={28} className="relative shrink-0" />
        <span className="relative hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold opacity-0 transition-all duration-300 group-hover:max-w-[12rem] group-hover:opacity-100 lg:inline">
          {t.launcher[lang]}
        </span>
      </button>

      {open && (
        <section
          id="fg-chat"
          role="dialog"
          aria-modal="false"
          aria-label={t.title[lang]}
          className="fixed inset-0 z-[70] flex flex-col bg-bg motion-safe:animate-[fgChatIn_.24s_cubic-bezier(.2,.8,.2,1)] lg:inset-auto lg:bottom-[10rem] lg:right-6 lg:h-[min(42rem,calc(100dvh-12rem))] lg:w-[26rem] lg:origin-bottom-right lg:overflow-hidden lg:rounded-4xl lg:border lg:border-line lg:shadow-[0_40px_90px_-30px_rgba(0,0,0,0.55)]"
        >
          <style>{`@keyframes fgChatIn{from{opacity:0;transform:translateY(14px) scale(.97)}to{opacity:1;transform:none}}`}</style>

          {/* header: the panel's one maroon band */}
          <header className="grain relative shrink-0 overflow-hidden bg-vihara px-4 pb-4 pt-[max(1rem,env(safe-area-inset-top))] text-white">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(70% 120% at 85% 0%, var(--glow), transparent 70%)" }} />
            <Wheel className="spin-slow pointer-events-none absolute -right-10 -top-12 h-44 w-44 text-lamp2 opacity-10" />
            <div className="relative flex items-center gap-3">
              <span className="relative">
                <Avatar className="h-11 w-11 rounded-2xl shadow-[0_10px_24px_-10px_rgba(0,0,0,0.6)]" wheel="h-6 w-6" />
                <span aria-hidden="true" className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-vihara bg-lamp2" />
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="truncate text-base font-bold leading-tight">{t.title[lang]}</h2>
                <p className="mt-0.5 flex items-center gap-1.5 truncate text-xs text-white/70">
                  <span aria-hidden="true" className="relative flex h-1.5 w-1.5">
                    <span className="absolute inset-0 rounded-full bg-lamp2 motion-safe:animate-ping" />
                    <span className="relative h-1.5 w-1.5 rounded-full bg-lamp2" />
                  </span>
                  {t.online[lang]}
                </p>
              </div>
              {msgs.length > 0 && (
                <button type="button" onClick={clear} className={headBtn} aria-label={t.clear[lang]} title={t.clear[lang]}>
                  {Glyph.trash(18)}
                </button>
              )}
              <button type="button" onClick={close} className={headBtn} aria-label={t.close[lang]} title={t.close[lang]}>
                <Icon name="x" size={20} />
              </button>
            </div>
          </header>

          {/* topic chips */}
          <div className="shrink-0 border-b border-line bg-solid">
            <div className="flex gap-1.5 overflow-x-auto px-4 py-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" role="group" aria-label={t.topic[lang]}>
              {PRODUCTS.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setProduct(p)}
                  aria-pressed={product === p}
                  className={`min-h-8 shrink-0 rounded-full px-3.5 text-xs font-semibold transition-colors ${product === p ? "bg-fg text-bg" : "bg-bg2 text-muted hover:bg-lamp/15 hover:text-fg"}`}
                >
                  {t.products[p][lang]}
                </button>
              ))}
            </div>
          </div>

          {/* messages */}
          <div ref={listRef} className="flex-1 space-y-5 overflow-y-auto overscroll-contain px-4 py-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" aria-live="polite">
            {msgs.length === 0 && (
              <div className="motion-safe:animate-[fgChatIn_.4s_ease-out]">
                <div className="flex flex-col items-center px-2 pt-2 text-center">
                  <div className="relative">
                    <div aria-hidden="true" className="absolute -inset-6 rounded-full" style={{ background: "radial-gradient(circle, var(--glow), transparent 70%)" }} />
                    <Avatar className="relative h-16 w-16 rounded-3xl shadow-[0_18px_40px_-14px_rgba(232,154,0,0.75)]" wheel="h-9 w-9" />
                  </div>
                  <h3 className="mt-5 text-2xl font-bold tracking-tight">{t.greeting[lang]}</h3>
                  <p className="mt-2 max-w-[21rem] text-sm leading-relaxed text-muted">{t.welcome[lang]}</p>
                </div>

                <p className="mb-2.5 mt-7 text-xs font-semibold uppercase tracking-[0.18em] text-lamp">{t.suggestions[lang]}</p>
                <div className="divide-y divide-line overflow-hidden rounded-3xl border border-line bg-card">
                  {t.quick.map((q, i) => (
                    <button
                      key={q.en}
                      type="button"
                      onClick={() => ask(q[lang])}
                      className="group flex min-h-12 w-full items-center gap-3 px-3.5 py-2.5 text-left text-sm transition-colors hover:bg-lamp/10 focus-visible:bg-lamp/10 focus-visible:outline-none"
                    >
                      <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-lamp/15 text-lamp">
                        <Icon name={QUICK_ICONS[i % QUICK_ICONS.length]} size={16} />
                      </span>
                      <span className="min-w-0 flex-1">{q[lang]}</span>
                      <Icon name="arrowUpRight" size={16} className="shrink-0 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lamp" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {msgs.map((m, i) =>
              m.role === "user" ? (
                <div key={i} className="flex justify-end">
                  <p className="sr-only">{t.you[lang]}:</p>
                  <p className="max-w-[85%] whitespace-pre-wrap break-words rounded-3xl rounded-br-md bg-fg px-4 py-2.5 text-sm leading-relaxed text-bg shadow-sm">{m.content}</p>
                </div>
              ) : (
                <div key={i} className="flex gap-2.5">
                  <Avatar className="mt-6 h-7 w-7 rounded-full" wheel="h-4 w-4" />
                  <div className="min-w-0 flex-1">
                    <p className="mb-1 pl-1 text-xs font-semibold text-muted">{t.title[lang]}</p>
                    <div
                      className={`break-words rounded-3xl rounded-tl-md border px-4 py-3 text-sm leading-relaxed shadow-sm ${
                        m.status === "error" ? "border-vihara/25 bg-vihara/10 text-vihara dark:text-fg" : "border-line bg-card"
                      }`}
                    >
                      {m.content ? (
                        <Markdown text={m.content} lang={lang} sources={m.sources ?? []} />
                      ) : m.status === "streaming" ? (
                        <span className="inline-flex items-center gap-2.5 text-muted">
                          <span className="flex gap-1" aria-hidden="true">
                            {[0, 1, 2].map((d) => (
                              <span key={d} className="h-1.5 w-1.5 rounded-full bg-lamp motion-safe:animate-bounce" style={{ animationDelay: `${d * 0.15}s` }} />
                            ))}
                          </span>
                          {t.thinking[lang]}
                        </span>
                      ) : null}
                      {m.status === "partial" && m.content && <p className="mt-2 border-t border-line pt-2 text-xs italic text-muted">{t.interrupted[lang]}</p>}
                    </div>

                    {!!m.sources?.some((s) => s.url) && (
                      <div className="mt-2.5 pl-1">
                        <p className="mb-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-muted">{t.sources[lang]}</p>
                        <div className="flex flex-wrap gap-1.5">
                          {m.sources.filter((s) => s.url).map((s) => (
                            <a
                              key={s.n}
                              {...linkProps(s.url!, lang)}
                              className="group inline-flex max-w-full items-center gap-1.5 rounded-full border border-line bg-card py-1 pl-1 pr-2.5 text-xs text-muted transition-colors hover:border-lamp/50 hover:text-fg"
                            >
                              <span className="grid h-5 min-w-5 place-items-center rounded-full bg-gen/15 px-1 text-[0.65rem] font-bold tabular-nums text-gen">{s.n}</span>
                              <span className="max-w-[12rem] truncate">{s.title}</span>
                              <Icon name="arrowUpRight" size={12} className="shrink-0 transition-transform group-hover:-translate-y-px group-hover:translate-x-px" />
                            </a>
                          ))}
                        </div>
                      </div>
                    )}

                    {m.status && m.status !== "streaming" && (
                      <div className="mt-1.5 flex items-center gap-0.5 text-muted">
                        {(m.status === "error" || m.status === "partial") && i === msgs.length - 1 && (
                          <button
                            type="button"
                            onClick={retry}
                            disabled={busy}
                            className="mr-1 inline-flex min-h-8 items-center gap-1.5 rounded-full border border-line bg-card px-3 text-xs font-semibold text-fg transition-colors hover:border-lamp/50 disabled:opacity-50"
                          >
                            {Glyph.retry(14)}
                            {t.retry[lang]}
                          </button>
                        )}
                        {m.status !== "error" && m.content && (
                          <>
                            <button type="button" onClick={() => copy(i)} className={actionBtn} aria-label={copied === i ? t.copied[lang] : t.copy[lang]} title={copied === i ? t.copied[lang] : t.copy[lang]}>
                              {copied === i ? <Icon name="check" size={15} className="text-lamp" /> : Glyph.copy(15)}
                            </button>
                            {m.id &&
                              (m.rating ? (
                                <span className="inline-flex items-center gap-1.5 px-2 text-xs">
                                  <Icon name="check" size={13} className="text-lamp" />
                                  {t.thanks[lang]}
                                </span>
                              ) : (
                                <Fragment>
                                  <button type="button" onClick={() => rate(i, "up")} aria-label={t.helpful[lang]} title={t.helpful[lang]} className={actionBtn}>
                                    {Glyph.up(15)}
                                  </button>
                                  <button type="button" onClick={() => rate(i, "down")} aria-label={t.notHelpful[lang]} title={t.notHelpful[lang]} className={actionBtn}>
                                    {Glyph.down(15)}
                                  </button>
                                </Fragment>
                              ))}
                          </>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ),
            )}
          </div>

          {/* composer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
            className="shrink-0 border-t border-line bg-solid px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3"
          >
            <div className="flex items-end gap-2 rounded-3xl border border-line bg-card p-1.5 pl-4 transition-[border-color,box-shadow] duration-200 focus-within:border-lamp/60 focus-within:shadow-[0_0_0_4px_var(--glow)]">
              <label htmlFor="fg-chat-input" className="sr-only">{t.placeholder[lang]}</label>
              <textarea
                id="fg-chat-input"
                ref={inputRef}
                rows={1}
                value={input}
                maxLength={1000}
                placeholder={t.placeholder[lang]}
                onChange={(e) => {
                  setInput(e.target.value);
                  e.target.style.height = "auto";
                  e.target.style.height = `${Math.min(e.target.scrollHeight, 128)}px`;
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                    e.preventDefault();
                    ask(input);
                  }
                }}
                className="max-h-32 min-h-10 min-w-0 flex-1 resize-none bg-transparent py-2 text-base leading-6 placeholder:text-muted focus:outline-none [scrollbar-width:none] sm:text-[0.95rem]"
              />
              {input.length > 800 && (
                <span className="self-center text-[0.7rem] tabular-nums text-muted" aria-hidden="true">
                  {input.length}/1000
                </span>
              )}
              {busy ? (
                <button type="button" onClick={() => abortRef.current?.abort()} className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-fg text-bg transition-transform hover:scale-105" aria-label={t.stop[lang]} title={t.stop[lang]}>
                  <span className="h-3 w-3 rounded-[3px] bg-current" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!input.trim()}
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-lamp2 to-lamp text-[#1b0f02] shadow-[0_8px_20px_-8px_rgba(232,154,0,0.8)] transition-all hover:scale-105 disabled:scale-100 disabled:opacity-40 disabled:shadow-none"
                  aria-label={t.send[lang]}
                  title={t.send[lang]}
                >
                  <Icon name="arrowRight" size={19} className="-rotate-90" />
                </button>
              )}
            </div>
            <div className="mt-2 flex flex-wrap items-start justify-between gap-x-3 gap-y-1 px-1 text-[0.7rem] leading-snug text-muted">
              <p className="flex min-w-0 flex-1 gap-1.5">
                <span className="mt-px shrink-0">{Glyph.shield(13)}</span>
                <span>{t.privacy[lang]}</span>
              </p>
              <a href={href(lang, "/contact")} className="group inline-flex shrink-0 items-center gap-1 font-semibold text-fg hover:text-lamp">
                {t.human[lang]}
                <Icon name="arrowRight" size={12} className="transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>
          </form>
          {last?.status === "streaming" && <span className="sr-only" role="status">{t.thinking[lang]}</span>}
        </section>
      )}
    </>
  );
}
