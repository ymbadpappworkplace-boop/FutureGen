/**
 * In-memory knowledge base: curated docs + bilingual site copy from content.ts, searched with BM25.
 * The whole base is small (a few hundred short chunks), so this is instant, free and has no quota,
 * and Sinhala questions match the Sinhala site copy directly.
 */
import { courses, events, posts, products, ui, worldwideEvent } from "@/lib/content";
import { members } from "@/lib/members";
import { formatDate, formatTime, type Lang } from "@/lib/i18n";
import { curatedDocs, type KnowledgeDoc, type ProductKey } from "./knowledge";

function siteDocs(): KnowledgeDoc[] {
  const out: KnowledgeDoc[] = [];
  for (const lang of ["si", "en"] as Lang[]) {
    const add = (d: Omit<KnowledgeDoc, "lang" | "id"> & { id: string }) => out.push({ ...d, id: `${d.id}-${lang}`, lang });
    const a = ui.about;

    add({
      id: "site-about-story", product: "company", title: a.timelineTitle[lang], url: "/about",
      text: a.chapters.map((c) => `${c.year[lang]}: ${c.title[lang]}. ${c.text[lang]}`).join("\n"),
    });
    add({
      id: "site-about-mission", product: "company", title: `${a.mission[lang]} / ${a.vision[lang]}`, url: "/about",
      text: [`${a.mission[lang]}: ${a.missionText[lang]}`, `${a.vision[lang]}: ${a.visionText[lang]}`, a.platformText[lang],
        ...a.values.map((v) => `${v.title[lang]}: ${v.text[lang]}`), ...a.audiences.map((v) => `${v.title[lang]}: ${v.text[lang]}`)].join("\n"),
    });
    add({
      id: "site-leaders", product: "company", title: ui.home.leadersTitle[lang], url: "/community",
      text: members.map((m) => `${m.name[lang]}: ${m.role[lang]}`).join("\n"),
    });

    const s = ui.software;
    add({
      id: "site-dsms", product: "dsms", title: `${s.title[lang]}: ${s.subtitle[lang]}`, url: "/software",
      text: [s.intro[lang], ...s.features.map((f) => `- ${f.title[lang]}: ${f.text[lang]}`)].join("\n"),
    });

    const ac = ui.academy;
    add({
      id: "site-academy", product: "academy", title: ac.title[lang], url: "/academy",
      text: [ac.intro[lang], ac.howTitle[lang] + ":", ...ac.steps.map((st, i) => `${i + 1}. ${st.title[lang]}: ${st.text[lang]}`), ui.products.hostedNote[lang]].join("\n"),
    });
    add({
      id: "site-courses", product: "academy", title: lang === "si" ? "පාඨමාලා" : "Courses", url: "/academy",
      text: courses.map((c) => `- ${c.title[lang]}: ${c.subtitle[lang]} (${ac.level[c.level][lang]})`).join("\n"),
    });
    for (const p of products) {
      add({
        id: `site-product-${p.id}`, product: "academy", title: p.title[lang], url: p.url,
        text: [p.description[lang], `${p.items} ${ui.products.items[lang]}${p.sections ? `, ${p.sections} ${ui.products.sections[lang]}` : ""}.`, ui.products.hostedNote[lang]].join("\n"),
      });
    }

    for (const e of events) {
      if (e.sample) continue; // demo content is never presented as fact
      add({
        id: `site-event-${e.slug}`, product: "events", title: e.title[lang], url: `/events/${e.slug}`,
        text: [`${formatDate(e.date, lang, { weekday: "long" })}, ${formatTime(e.date, lang)}. ${e.venue[lang]}.`, e.summary[lang], ...e.story[lang]].join("\n"),
      });
    }
    add({
      id: "site-worldwide", product: "events", title: ui.events.worldwide.title[lang], url: "/events/worldwide",
      text: [
        lang === "si"
          ? `දිනය: ${formatDate(worldwideEvent.date, lang)} (ආරම්භක වේලාව තහවුරු කිරීමට ඇත). Zoom හරහා, නොමිලේ, ඕනෑම රටක සිට.`
          : `Date: ${formatDate(worldwideEvent.date, lang)} (start time to be confirmed). Online on Zoom, free, from any country.`,
      ].join("\n"),
    });

    const c = ui.community;
    add({
      id: "site-community", product: "community", title: c.waysTitle[lang], url: "/community",
      text: [c.intro[lang], ...c.ways.map((w) => `- ${w.title[lang]}: ${w.text[lang]}`), ui.home.ctaText[lang]].join("\n"),
    });
    for (const [i, f] of ui.contact.join.faqs.entries()) {
      add({ id: `site-join-faq-${i}`, product: "community", title: f.q[lang], url: "/join", text: f.a[lang] });
    }
    for (const p of posts) {
      add({ id: `site-post-${p.slug}`, product: "community", title: p.title[lang], url: `/blog/${p.slug}`, text: p.excerpt[lang] });
    }

    const d = ui.donate;
    add({
      id: "site-donate", product: "giving", title: d.title[lang], url: "/donate",
      text: [d.intro[lang], `${d.usesTitle[lang]}:`, ...d.uses.map((u) => `- ${u.title[lang]}: ${u.text[lang]}`)].join("\n"),
    });
  }
  return out;
}

/* ---------------- BM25 ---------------- */

const STOP = new Set("the a an and or of to in on for is are was be it this that with as by at from what how do does can i you your we our me my about tell".split(" "));

export function tokenize(text: string): string[] {
  const words = text.toLowerCase().replace(/[‌‍]/g, "").split(/[^\p{L}\p{M}\p{N}]+/u);
  const out: string[] = [];
  for (const w of words) {
    if (w.length < 2 || STOP.has(w)) continue;
    out.push(w);
    // crude stemming that works for English and Sinhala inflections: also index a 5-character prefix
    const chars = Array.from(w);
    if (chars.length > 6) out.push("~" + chars.slice(0, 5).join(""));
  }
  return out;
}

type Indexed = KnowledgeDoc & { tf: Map<string, number>; len: number };

const docs: Indexed[] = [...curatedDocs, ...siteDocs()].map((d) => {
  const toks = [...tokenize(d.title), ...tokenize(d.title), ...tokenize(d.text), ...(d.keywords ?? []).flatMap(tokenize)];
  const tf = new Map<string, number>();
  for (const t of toks) tf.set(t, (tf.get(t) ?? 0) + 1);
  return { ...d, tf, len: toks.length };
});
const avgLen = docs.reduce((s, d) => s + d.len, 0) / docs.length;
const df = new Map<string, number>();
for (const d of docs) for (const t of d.tf.keys()) df.set(t, (df.get(t) ?? 0) + 1);

/** Changes whenever the knowledge changes, so cached answers expire on deploy. */
export const KB_VERSION = (() => {
  let h = 5381;
  for (const d of docs) for (const ch of d.id + d.text) h = ((h << 5) + h + ch.charCodeAt(0)) | 0;
  return (h >>> 0).toString(36);
})();

export type Hit = KnowledgeDoc & { score: number };

/** BM25 search. `product` restricts results to that product plus company-wide docs. */
export function search(query: string, product: ProductKey | null, k = 6): Hit[] {
  const q = [...new Set(tokenize(query))];
  const N = docs.length;
  const hits: Hit[] = [];
  for (const d of docs) {
    if (product && d.product !== product && d.product !== "company") continue;
    let s = 0;
    for (const t of q) {
      const f = d.tf.get(t);
      if (!f) continue;
      const n = df.get(t) ?? 0;
      const idf = Math.log(1 + (N - n + 0.5) / (n + 0.5));
      s += (idf * f * 2.2) / (f + 1.2 * (0.25 + 0.75 * (d.len / avgLen)));
    }
    if (s > 0) hits.push({ ...d, score: s });
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, k);
}

export function coreDocs(product: ProductKey | null): KnowledgeDoc[] {
  return docs.filter((d) => d.core && (d.product === "company" || d.product === product));
}

export const kbStats = () => ({ docs: docs.length, version: KB_VERSION });
