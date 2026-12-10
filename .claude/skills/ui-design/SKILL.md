---
name: ui-design
description: YMBA FutureGen design language. Use before creating, redesigning or restyling any page, section or component in this site (heroes, cards, filter bars, CTAs, banners), or when the user asks to make something "more beautiful", "more professional", "cleaner" or "modern".
---

# YMBA FutureGen UI design

Follow CLAUDE.md first (bilingual copy in `content.ts`, `href()`, server components by default, `npm run typecheck`). This skill covers how pages should *look*. The reference pages are `/blog`, `/academy` and `/community`: open one of them before building a new page and match it.

## Page anatomy
1. **Hero** (not `PageHeader` for main pages): `<header className="relative overflow-hidden pb-14 pt-32 sm:pb-20 sm:pt-40">` with
   - a radial glow: `style={{ background: "radial-gradient(55% 75% at 70% 0%, var(--glow), transparent 72%)" }}` on an absolute `h-[520px]` div,
   - a faint spinning `Wheel` (`spin-slow text-lamp opacity-[0.06]`, positioned off the edge),
   - a two-column grid `lg:grid-cols-[1.1fr_1fr]`: left = optional `.chip` eyebrow, `h1.display` with `.text-gradient`, intro `text-lg text-muted sm:text-xl`, buttons (`btn btn-lamp` + `btn btn-ghost`), then a row of stat tiles; right = a visual (photo mosaic, book fan, portrait collage) wrapped in `<Reveal className="hidden sm:block">`.
   - Stat tiles: `surface relative overflow-hidden rounded-2xl px-4 py-3` with a `h-0.5` gold top bar, `text-2xl font-bold tabular-nums` number, `text-sm text-muted` label. Derive numbers from data, never hardcode them.
2. **Numbered sections**: use `<SectionHead n="01" kicker=… title=… text? action? center? />` from `@/components/SectionHead` (pass `tone="light"` on maroon). It renders: kicker `text-sm font-semibold uppercase tracking-[0.18em] text-lamp` reading `01 · Label`, then `h2.title text-3xl sm:text-4xl`, optional `max-w-md text-muted` text aligned right on `lg`.
3. **Alternate bands**: tint every other section with `border-y border-line bg-bg2`.
4. **Closing band**: maroon `grain relative overflow-hidden rounded-5xl bg-vihara p-8 text-white sm:p-12` with a `Wheel text-lamp2 opacity-10` watermark; buttons on maroon use `border border-white/25 bg-white/10 text-white backdrop-blur hover:bg-white/20`, or `btn-lamp` for the main action.

## Cards
- `rounded-4xl border border-line bg-card` (or `bg-solid`), `p-6`/`p-7`.
- Hover: `transition-all duration-300 hover:-translate-y-1 hover:border-lamp/40 hover:shadow-xl`; images `motion-safe:group-hover:scale-105`.
- Link cards use `Lit` for the cursor glow; whole card clickable, CTA text `text-lamp` + `arrowRight` that slides on `group-hover:translate-x-1`.
- Icon badge: `grid h-14 w-14 place-items-center rounded-3xl bg-gradient-to-br from-lamp2 to-lamp text-[#1b0f02]`.
- Labels over photos: `rounded-full bg-black/40 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md`.
- Stagger lists with `<Reveal delay={i * 120}>`.

## Filter / toolbar bars (lessons learned)
- **Never show a visible scrollbar** and never squeeze a search box beside a row of chips that can overflow.
- Two rows in one card: top row = count (left) + search `sm:w-80` (right); bottom row, after `border-t border-line`, the chips with `sm:flex-wrap`. On mobile allow sideways swipe but hide the bar: `overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden`.
- Chips: filled pills, `bg-bg2 text-muted hover:bg-lamp/15` idle, `bg-fg text-bg` active, count in a small `rounded-full text-xs tabular-nums` badge. Use `aria-pressed`.

## Palette and type
- Only theme tokens: `bg bg2 fg muted card solid line lamp lamp2 vihara gen`. Gold (`lamp`) is the accent, maroon (`vihara`) is for one strong band per page, blue (`gen`) sparingly.
- Must look right in both light and `.dark`; avoid raw hex except `text-[#1b0f02]` on gold.
- Sinhala text is longer than English: allow wrapping, avoid fixed widths on text, test both locales.

## Quality checklist
- Mobile first: hide decorative visuals below `sm`, keep tap targets `min-h-10`+.
- Respect reduced motion (`motion-safe:`, existing animation classes already opt out).
- Empty states: dashed `rounded-4xl` box, icon badge, message, reset button.
- Real `alt` text for people, `alt=""` for decorative images, `aria-hidden` on ornaments.
- Run `npm run typecheck` and update CLAUDE.md's route table.
