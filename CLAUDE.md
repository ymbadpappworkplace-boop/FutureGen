# CLAUDE.md: YMBA FutureGen

> **For Claude:** this file is the full project map. Use it instead of exploring the repository. Open only the specific files a task touches, and use Grep with a line range for the large `src/lib/content.ts` (about 1135 lines). **When you add or move a page, component, content export, env var or convention, update this file in the same change.**

This is a bilingual (Sinhala `si` / English `en`) Next.js website for the Colombo Young Men's Buddhist Association. It is static content with one API route, and it has no database or CMS.

## Stack and commands
- Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 3. Dependencies are kept minimal, so don't add libraries without a clear need.
- `npm run dev`, `npm run build`, `npm start`, `npm run typecheck` (`tsc --noEmit`). **There are no tests and no linter, so run `npm run typecheck` after every change.**
- Node >= 20. The dev build outputs to `.next-dev` and the production build to `.next` (set in `next.config.ts`), so they don't clash.
- Path alias: `@/` maps to `src/`. `src/types/css.d.ts` declares `*.css` modules so newer TypeScript accepts `import "../globals.css"`.
- Env vars (see `.env.example`): `NEXT_PUBLIC_SITE_URL` (sitemap, canonical URLs, OG), `NEXT_PUBLIC_DONATE_URL` (when empty, the Donate page shows bank details instead) and `NEXT_PUBLIC_WORLDWIDE_ZOOM_URL` (Zoom link for `/events/worldwide`; when empty, the page offers a "request the link" WhatsApp button). AI assistant (server-only, never `NEXT_PUBLIC_`): provider keys `GEMINI_API_KEY`, `GROQ_API_KEY`, `CEREBRAS_API_KEY`, `MISTRAL_API_KEY`, `GITHUB_MODELS_TOKEN`, `OPENROUTER_API_KEY`, `CLOUDFLARE_ACCOUNT_ID` + `CLOUDFLARE_AI_TOKEN`, optional paid `OPENAI_API_KEY` / `ANTHROPIC_API_KEY`; `<PROVIDER>_MODELS` overrides; `UPSTASH_REDIS_REST_URL` / `_TOKEN` (shared limits and cache); `CHAT_RATE_PER_MINUTE` / `_PER_DAY`; `CHAT_ADMIN_TOKEN` (health endpoint); `CHAT_HASH_SALT`; `POLLINATIONS_API_KEY`; `CHAT_KEYLESS=off` turns off the built-in no-key Pollinations tier (1 reply per 45 s per server IP, so it is a last resort only).
- `next.config.ts`: security headers. Remote images are allowed only from `d2oi1rqwb0pj00.cloudfront.net`.

## Routing
- `src/middleware.ts` redirects every path without a locale to `/si/...` or `/en/...`, using the `lang` cookie (default `si`). It skips `_next`, `api` and paths that contain a dot.
- `src/app/[lang]/layout.tsx` is the root layout. It sets `<html lang>`, the Inter and Noto Sans Sinhala fonts, the metadata from `ui.site`, an inline theme script (reads `localStorage.theme` and toggles the `.dark` class) and the skip link. It renders `Navbar` and `Sidebar` (a desktop rail, with content offset by `lg:pl-[4.75rem]`), `<main id="main">`, `Footer`, `WhatsAppButton` (on every page), `ChatWidget` (on every page) and `CommandPalette`. `generateStaticParams` returns both locales.
- `src/app/robots.ts` and `src/app/sitemap.ts`. **The sitemap has a hardcoded `staticPaths` list, so add new pages to it.** `favicon.ico` and `icon.svg` are in `src/app/`.

| Route `/[lang]/...` | Components used | Data |
|---|---|---|
| `/` (home: hero, partner logo strip, then numbered sections via `SectionHead`: 01 pillars, 02 blog, centred quote, 03 academy shelf, 04 software + feature tiles, 05 leadership, maroon join band) | LampHero, Countdown, PillarsSection, DeviceMockup, Leaders, BlogExplorer, Cover, Reveal, Logo, **DevelopmentNotice** (popup) | `ui.home` (incl. `kickers`, `partners`), `ui.software.features`, events, posts, courses |
| `/events` (hub: hero, three programme cards, then sections 01 District Events `#district-events`, 02 World Wide banner, 03 Maha Puja `#maha-puja` which expands via HashDetails to show the puja cards + PinkamaProgramme) | HashDetails, PinkamaProgramme, Countdown, Icon | `events` (grouped by `programme`), `worldwideEvent`, `ui.events` (`hub`, `tracks`, `district`, `puja`) |
| `/events/worldwide` (FutureGen World Wide Event on Zoom: hero + countdown, about, agenda, world-clock table, how to join, share) | Countdown, Icon, Wheel | `worldwideEvent`, `ui.events.worldwide`, `siteConfig.worldwideZoomUrl` |
| `/events/[slug]` | PinkamaProgramme, Countdown, Icon | `events`, `getEvent`, `ui.events` |
| `/blog` (hero with category photo mosaic + counts, spotlight post, grid), `/blog/[slug]` | BlogExplorer (`featured`), Wheel, Reveal / Cover, Lit | `posts`, `getPost`, `ui.blog` |
| `/academy` (hero with fanned Books, maroon intro card with counts, courses on shelves, products, steps) | CourseExplorer, ProductCard, Book, Wheel, Reveal | `courses`, `products`, `ui.academy`, `ui.products` |
| `/software` | DeviceMockup | `ui.software`, `siteConfig.appUrl` (DSMS app) |
| `/community` (hero with floating leader-portrait collage + stats, 01 leadership `#members` (6 compact portrait cards in `leadership` order, President highlighted), 02 maroon founder & coordinator band `#team` (heading left, compact horizontal cards right), 03 "get involved" cards, 04 follow card). Every person card opens a profile popup. Only the 8 people in `members` appear on the site | ProfileButton, SectionHead, Lit, Reveal, Wheel, Icon | `members.ts` (`leadership`, `team`, `members`, `memberCategories`, `memberCopy`), `leaders` (hero only), `ui.community` |
| `/about` ("who we are" story page: hero with stats + brand emblem orbited by platform pills, word strip, 01 beginning `#journey`, 02 milestones timeline, 03 audiences, 04 purpose (mission/vision/platform), 05 values, 06 leadership, maroon closing band with motto) | SectionHead, Leaders, Lit, Reveal, Logo | `ui.about` (incl. `kickers`), `leaders` |
| `/donate` | PageHeader, DonateWidget | `ui.donate`, `siteConfig.bank` / `donateUrl` |
| `/contact` | PageHeader, ContactForm (`type="contact"`) | `ui.contact` |
| `/join` (hero with sticky intro + trust list + leader avatars beside the form `#apply`, 01 steps, 02 perks, 03 FAQ accordions, maroon WhatsApp/contact help band) | ContactForm (`type="membership"`: adds a "join as" radio group sent as `interest`), SectionHead, Lit, Reveal, Wheel | `ui.contact` + `ui.contact.join`, `leaders` |
| `[...rest]` | calls `notFound()` and shows `[lang]/not-found.tsx` | |

The page pattern is `export default async function Page({ params }: { params: Promise<{ lang: string }> })`, followed by `const lang = await getLang(params)`. Dynamic pages also export `generateStaticParams` and `generateMetadata`.

**API:** `POST /api/contact` (`src/app/api/contact/route.ts`) takes `{type, name, email, phone, interest, message, website}`. `website` is a honeypot: when it's filled, the route returns a silent ok. The route validates the input (name at least 2 characters, a valid email, and a message of at least 5 characters for the contact type) and returns 422 when that fails. **Submissions are only `console.log`ged for now. Email or storage delivery is still a TODO.**

**AI assistant API:**
- `POST /api/chat`: takes `{message, lang, product?, history?}` and streams NDJSON events (`meta`, `d` text, `done` with `path` and `sources`, `err`).
  - Before any model call it runs, in order: a same-origin check, a per-IP rate limit, a "which product?" clarify shortcut, the answer cache (first-turn questions only, the key includes `KB_VERSION`), and single-flight joining of identical questions.
  - When every model is unavailable, it answers from the documents alone (`path: "fallback"`).
- `POST /api/chat/feedback` takes `{id, rating}` and is only logged.
- `GET /api/chat/health` needs `Authorization: Bearer CHAT_ADMIN_TOKEN`. Without the token it returns 404.
- Everything is logged as JSON lines (`evt: "chat"` / `"chat_feedback"`; `notFound: true` marks unanswered questions). There is no database yet. A draft Supabase schema and the design report are in `docs/ai-assistant/`.

## Data: `src/lib/`
- **`i18n.ts`**: `Lang = "si" | "en"`, `L = Record<Lang,string>`, `locales`, `isLang`, `href(lang, path)` (returns `/si/events`), `getLang(params)` (404 on an unknown locale), `formatDate(iso, lang, opts?)` and `formatTime(iso, lang)`. Both format functions use Asia/Colombo time (UTC+5:30), and the Sinhala month and day names are hardcoded arrays. `inZone(iso, timeZone)` re-expresses an instant so those two functions show another zone's wall-clock time (used by the world-clock table).
- **`content.ts`**: **all site copy.**
  - `ui` holds the per-page text. Its top-level keys and their approximate line numbers are: `site` 9, `nav` 24, `common` 46, `home` 59, `events` 152 (includes the `worldwide` sub-page copy), `blog` 312, `academy` 332, `products` 383, `software` 401, `community` 466, `about` 506, `donate` 677, `contact` 725, `footer` 765 and `chat` 883 (ChatWidget text plus the server replies `notFound`, `clarify`, `busy`, `rateLimited` and others). Each leaf is `{ si, en }`.
  - `events: EventItem[]` (about line 792): `{slug, programme: "district"|"puja", date (ISO with +05:30), title, venue, summary, story: {si: string[], en: string[]}, quote?, seed, image? (photo in public/ shown on the card), sample?}`. `programme` decides which section of `/events` shows it.
  - `worldwideEvent` (right after `events`): `{date, durationMinutes, zones: {tz, city: L}[]}` for `/events/worldwide`. The start time is still a TODO placeholder.
  - `posts: Post[]` (about line 900): `{slug, category: "dhamma"|"education"|"community"|"technology", date, read (minutes), seed, title, excerpt, author, body: {si[], en[]}}`.
  - `courses: Course[]` (about line 1017): `{id, title, subtitle, level: beginner|intermediate|advanced, kind: "pdf"|"course", seed}`.
  - `products: Product[]` (about line 1074): `{id, title, description, items, sections?, cover (image URL), url}`.
  - `leaders` (about line 1126): `{name, role, image}`. Only used by the community hero collage and the join page avatars; the ordered leadership list lives in `members.ts`. It also has the helpers `getEvent(slug)` and `getPost(slug)`.
  - `sample: true` marks demo content. `seed` picks a generated cover pattern in `Cover`.
- **`members.ts`**: `memberCategories` (advisors = office bearers, board, management, team), `Member` (`{id, name: L, role: L, category | null, image?, bio?: {si[], en[]}, lists?: {title: L, items: L[]}[]}`; `bio`/`lists` feed the profile popup), `leadership` (Colombo YMBA office bearers, board member and DGM in display order, profiles from colomboymba.org/organization), `team` (FutureGen founder first, then project team), `members` (leadership + team, nobody else; also feeds the AI assistant's leadership doc), `portrait(member)` (inline styles from the optional `focus` field that frame wide or loose photos) and `memberCopy` (includes the popup text).
- **`assistant/`** (AI assistant, server only):
  - `knowledge.ts`: curated facts from the official PDF, plus `knownGaps` (topics that aren't published, so the model must not answer them). **Edit facts here.**
  - `kb.ts`: BM25 search over the curated docs plus bilingual site copy taken automatically from `content.ts`. Exports `KB_VERSION`.
  - `products.ts`: keyword product detection.
  - `prompt.ts`: the system prompt.
  - `providers.ts`: free OpenAI-compatible providers. Each is enabled when its key is set, with soft rpm/rpd limits and per-language quality.
  - `router.ts`: model choice, quota counters, circuit breakers and streaming failover.
  - `store.ts`: memory store, or Upstash Redis over REST.
  - `http.ts`: client IP, hashing and the same-origin check.
- **`site.ts`**: `siteConfig` (name, url, email, phone, address, postalAddress, social, appUrl, academyUrl, parentUrl, whatsappCommunity, donateUrl, bank). Many values are still `// TODO` placeholders. It also holds `navItems` (`{key: NavKey, path, icon}`), which **drives the Navbar, Sidebar and CommandPalette, so add new nav pages here** and add their label to `ui.nav`.

## Components: `src/components/` (named exports, one per file)
Client (`"use client"`): ChatWidget (`{lang}`, on every page via the layout). It is the floating AI assistant: a gold launcher stacked above WhatsAppButton that opens a panel (full screen on mobile, a card on desktop) with a maroon header (Wheel avatar, online status), a welcome screen (`ui.chat.greeting` + `welcome`), avatar-led answer bubbles and a single rounded composer. It has topic chips, quick questions (icons in `QUICK_ICONS`, same order as `ui.chat.quick`), streamed answers, a safe mini-markdown renderer that never uses HTML, sources, copy, retry and 👍/👎 feedback. The conversation is saved in `localStorage` under `fg-chat-v1`. BlogExplorer (`{lang, posts, limit?, featured?}`, category filter with counts; `featured` shows the first result as a spotlight card; also exports `categoryAccent`), CommandPalette (`{lang}`, search overlay), ContactForm (`{lang, type}`), Countdown (`{target, labels, doneText, tone?: light|dark|gold}`), CourseExplorer (`{lang}`), DevelopmentNotice (the "still in development" popup), DonateWidget (`{lang}`), HashDetails (`{id, summary, children, className?}`, a `<details>` panel that also opens on `#id` links; style its open state with `group-open:`), LampHero (`{children, className?}`, animated hero), LangSwitch (`{lang}`, sets the `lang` cookie and keeps the reading position: it saves the element under the viewport as a child-index path inside `<main>` to `sessionStorage` `fg-lang-pos`, then scrolls back to it after the switch; it also keeps `?query` and `#hash`), Lit (`{href?, className?, children}`, cursor-glow card), ProfileButton (`{member, lang, className?, children}`, a button that opens the member's profile in a native modal `<dialog>` rendered through a portal; give it `after:absolute after:inset-0` inside a `relative` card to make the whole card clickable; on phones the whole dialog scrolls with a sticky close button, on `md+` the details column scrolls; `onClose` ignores the stray dev Strict Mode close event by checking `open`; also exports `initials`), Navbar (`{lang}`), Reveal (`{children, delay?, className?}`, scroll-in animation), Sidebar (`{lang}`), ThemeToggle (`{label}`).

Server: Cover (`Cover {seed, className?, children?}` and `Book {seed, title, badge?}`), DeviceMockup (`{lang}`), Footer (slim bar; a native `<details>` toggle expands the full footer via `group-has-[details[open]]/f`), GlobeOrbit (`{className?}`, animated SVG globe with arcs from Colombo, used on the events pages), Icon (`<Icon name=... />`, where `IconName` is one of menu, x, sun, moon, calendar, book, users, user, cap, home, mail, phone, whatsapp, pin, heart, clock, search, smartphone, sparkles, check, chart, bell, facebook, youtube, globe, arrowRight, arrowUpRight, chevronRight, video, share), Leaders (`{lang}`, home and about: featured President card, then the rest of `leadership` in order, each opening a profile popup, plus a "meet the full team" link to /community), Logo (`Wheel`, `Wordmark`), PageHeader (`{title, intro?, children?}`), PillarsSection (`{lang}`), PinkamaProgramme (`{lang}`), SectionHead (`{n, kicker, title, text?, action?, id?, center?, tone?: default|light}`, the numbered "01 · Kicker" heading used on home and about), ProductCard (`{product, lang}`), WhatsAppButton (`{lang}`). WhatsAppButton is the floating `wa.me/<siteConfig.phone>` button: bottom-right, above the mobile tab bar, with a label that slides out on desktop hover. Its text is in `ui.common.whatsapp` and `ui.common.whatsappShort`.

## Styling
- Theme colours are CSS variables in `src/app/globals.css` (`:root` for light, `.dark` for dark), mapped in `tailwind.config.ts`. Use the Tailwind classes `bg`, `bg2`, `fg`, `muted`, `card`, `solid`, `line`, `lamp` and `lamp2` (gold), `vihara` (maroon) and `gen` (blue). Opacity modifiers such as `bg-lamp/20` work. Dark mode works through the `dark` class.
- Component classes defined in globals.css: `.wrap` (centred container, max 74rem), `.section` (vertical padding), `.display`, `.title`, `.text-gradient`, `.glass`, `.surface`, `.btn` with `.btn-lamp`, `.btn-ink` or `.btn-ghost`, `.icon-btn`, `.chip`, `.field` (form input), `.lit`, `.skip`, plus animation helpers (`.hero-card`, `.wheel-in`, `.spin-slow`, `.marquee-track`, `.snap-row`, `.academy-book*`, `.lamp-hero`, `.globe-ping`, `.globe-arc`, `.float-y`, `.eq-bar`, `.profile-dialog`). Extra radii: `rounded-4xl` and `rounded-5xl`.
- Responsive: `body` has `overflow-x: clip` as a safety net against decorative glows causing sideways scroll (use `clip`, not `hidden`, so `position: sticky` keeps working). Don't rely on it: keep decorative layers inside their box (`inset-x-0`, not negative x insets on phones). Because of the desktop sidebar, multi-column layouts that squeeze long Sinhala words at 1024px should switch at `lg`, not `md`. Large headings use `clamp()` or `min-[400px]:` steps so words don't break at 320px. Tap targets are at least `min-h-10`.
- Fonts come from `--ff`: Noto Sans Sinhala first, then the Apple system font, then Inter.
- Requirements: the full SRS is `docs/SRS.md`; update it when features or requirements change.
- Images live in `public/` (webp, avif and png; some file names contain spaces). Blog image credits are in `public/blog/SOURCES.md`.

## Rules
- **For any visual or UI work, follow the `ui-design` skill (`.claude/skills/ui-design/SKILL.md`).** It records the page anatomy, card, toolbar and colour conventions.
- **Never hardcode user-facing text in a component or page.** Add it to `content.ts` with both `si` and `en`, then render it with `x[lang]`.
- Build internal links with `href(lang, "/path")`, never with a bare `/path`.
- Format dates with `formatDate` / `formatTime`, never with `toLocaleDateString`.
- Keep components server-side by default. Add `"use client"` only when a component needs state, effects or browser APIs.
- **Files contain UTF-8 Sinhala text. Edit them with the Edit or Write tools. Don't use PowerShell `Set-Content`, `Out-File` or `>`, because they corrupt the encoding.** (The terminal may show Sinhala as mojibake, but the file itself is fine.)
- Commit style: `type: short description` (feature, fix, update, create).
