/**
 * Product detection for the assistant. Keyword rules, no AI call, so it costs nothing.
 * Add words here when the "unanswered questions" log shows a product being missed.
 */
import type { ProductKey } from "./knowledge";

export type ChatProduct = Exclude<ProductKey, "company">;
export const chatProducts: ChatProduct[] = ["dsms", "academy", "events", "community", "giving"];

const RULES: Record<ChatProduct, string[]> = {
  dsms: ["dsms", "app", "ඇප්", "මෘදුකාංග", "management system", "කළමනාකරණ", "attendance", "පැමිණීම", "results", "grades", "ප්‍රතිඵල", "notice", "දැනුම්දීම්", "login", "log in", "sign in", "පිවිසුම", "principal", "විදුහල්පති", "dashboard"],
  academy: ["academy", "ඇකඩමි", "course", "පාඨමාලා", "nas.io", "nas.com", "notebooklm", "dhamma guru", "lesson", "පාඩම", "quiz", "flashcard", "scholarship", "ශිෂ්‍යත්ව", "dhammacharya", "ධර්මාචාර්ය", "abhidhamma", "අභිධර්ම", "pali", "පාලි", "exam", "විභාග", "a/l", "උසස් පෙළ", "zero-tute", "2nd shy", "teacher training", "ගුරු පුහුණු", "onboarding"],
  events: ["event", "pinkam", "pinkama", "පිංකම", "puja", "pooja", "පූජා", "exhibition", "ප්‍රදර්ශන", "led wall", "booth", "asu maha", "අසූ මහා", "thesaththa", "තෙසැත්තෑ", "viharaya", "විහාර", "zoom", "world wide", "worldwide", "ලෝක ව්‍යාප්ත", "workshop", "වැඩමුළු", "webinar", "district", "දිස්ත්‍රික්"],
  community: ["member", "සාමාජික", "join", "එක්වන්න", "volunteer", "ස්වේච්ඡා", "blog", "බ්ලොග්", "article", "ලිපිය", "community", "ප්‍රජාව"],
  giving: ["donat", "පරිත්‍යාග", "merit share", "කොටස්", "sponsor", "අනුග්‍රාහක", "csr", "bank", "බැංකු", "200,000", "fund", "අරමුදල"],
};

/** Returns the clearly most-mentioned product, or null when none or a tie. */
export function detectProduct(text: string): ChatProduct | null {
  const t = text.toLowerCase().replace(/[‌‍]/g, "");
  const has = (k: string) => {
    const key = k.replace(/[‌‍]/g, "");
    // short Latin words ("app", "led") must be whole words, so "apply" doesn't count as "app"
    return /^[a-z]{1,4}$/.test(key) ? new RegExp(`\\b${key}\\b`).test(t) : t.includes(key);
  };
  const scored = chatProducts
    .map((p) => ({ p, n: RULES[p].filter(has).length }))
    .sort((a, b) => b.n - a.n);
  if (scored[0].n === 0 || scored[0].n === scored[1].n) return null;
  return scored[0].p;
}

/** Questions that only make sense about one product ("how much is it?", "how do I install it?"). */
const PRODUCT_SPECIFIC = /\b(price|cost|how much|install|set ?up|download|features?|requirements?|troubleshoot|not working|error)\b|මිල|ගාස්තු|කීයද|ස්ථාපනය|බාගත|විශේෂාංග|දෝෂ|වැඩ කරන්නේ නැ/i;

export const needsProduct = (text: string) => PRODUCT_SPECIFIC.test(text);
