# Software Requirements Specification (SRS)
## YMBA FutureGen Website and AI Assistant

| | |
|---|---|
| **Version** | 1.0 (draft) |
| **Date** | 2026-12-14 |
| **Project** | YMBA FutureGen (`ymba-futuregen` 1.0.0) |
| **Client** | Colombo Young Men's Buddhist Association (YMBA) |
| **Format** | Based on IEEE 830 / ISO/IEC/IEEE 29148 |

---

## 1. Introduction

### 1.1 Purpose
This document specifies the functional and non-functional requirements of the YMBA FutureGen website. It is meant for developers, content editors, testers and YMBA stakeholders. It describes what the system does, how it is constrained, and what is still open.

### 1.2 Scope
YMBA FutureGen is a bilingual (Sinhala / English) public website for the FutureGen youth programme of the Colombo YMBA. It:
- presents the organisation, its leadership and community;
- publishes events (district events, Maha Puja, the World Wide online event), blog articles and academy learning material;
- promotes the DSMS software product;
- accepts donations information, contact enquiries and membership applications;
- offers an AI assistant that answers visitor questions from curated knowledge.

The site is static content with a small set of API routes. It has **no database and no CMS**. Content lives in TypeScript files.

Out of scope (current release): user accounts, online payment processing, a content-management UI, e-mail or database delivery of form submissions (planned, see 7.2).

### 1.3 Definitions
| Term | Meaning |
|---|---|
| `si` / `en` | Sinhala / English locale codes |
| YMBA | Young Men's Buddhist Association |
| DSMS | The Dhamma School Management System app linked from the site (`siteConfig.appUrl`) |
| Maha Puja | A programme type under `/events` |
| KB | The assistant's knowledge base (curated docs plus site copy) |
| BM25 | Ranking function used to retrieve KB passages |
| NDJSON | Newline-delimited JSON, used to stream assistant replies |
| SSG | Static site generation |

### 1.4 References
- `CLAUDE.md`: project map and conventions
- `.claude/skills/ui-design/SKILL.md`: design language
- `docs/ai-assistant/PHASE-1-REPORT.md`: AI assistant design report
- `docs/ai-assistant/schema-draft.sql`: draft Supabase schema
- `.env.example`: environment variables

---

## 2. Overall Description

### 2.1 Product Perspective
A standalone Next.js 15 (App Router) web application. It links out to the parent Colombo YMBA site, the DSMS app, the academy, WhatsApp, social channels, and optionally a donation provider and a Zoom meeting. The AI assistant calls external LLM providers server-side.

```
Browser ──► Next.js (middleware: locale redirect)
              ├─ /[lang]/... pages (statically generated)
              ├─ POST /api/contact
              └─ /api/chat, /api/chat/feedback, /api/chat/health
                       └─► LLM providers (Gemini, Groq, Cerebras, Mistral,
                           GitHub Models, OpenRouter, Cloudflare, optional
                           OpenAI/Anthropic, keyless Pollinations)
                       └─► Upstash Redis (optional; memory store otherwise)
```

### 2.2 Product Functions (summary)
1. Bilingual content browsing with language switching that preserves reading position.
2. Home, About, Community, Events, Blog, Academy, Software, Donate, Contact, Join pages.
3. Event detail pages with countdowns; a World Wide event page with a world-clock table.
4. Blog filtering by category.
5. Academy course/product explorer.
6. Contact and membership forms with spam protection.
7. Member profile popups.
8. Command palette search and navigation.
9. Light/dark theme.
10. Floating WhatsApp button and AI chat widget.
11. SEO: sitemap, robots, metadata, canonical URLs, Open Graph.

### 2.3 User Classes
| Class | Description |
|---|---|
| Visitor (si/en) | General public, parents, youth, Buddhist community, mostly on mobile |
| Prospective member | Uses `/join` and `/contact` |
| Donor | Uses `/donate` |
| Overseas participant | Uses `/events/worldwide` |
| Content editor / developer | Edits `src/lib/content.ts`, `members.ts`, `assistant/knowledge.ts` and redeploys |
| Administrator | Calls the health endpoint with `CHAT_ADMIN_TOKEN`; reads server logs |

### 2.4 Operating Environment
- Node.js >= 20; modern evergreen browsers (Chrome, Edge, Safari, Firefox) on desktop and mobile, down to 320 px width.
- Hosting must support Next.js server features (middleware, route handlers, streaming). Dev output goes to `.next-dev`, production to `.next`.

### 2.5 Design and Implementation Constraints
- Stack: Next.js 15, React 19, TypeScript, Tailwind CSS 3. Dependencies are kept minimal; no new libraries without clear need.
- Components are server-side by default; `"use client"` only for state, effects or browser APIs.
- No hardcoded user-facing text: every string lives in `content.ts` with `si` and `en`.
- Internal links via `href(lang, path)`; dates via `formatDate` / `formatTime` (Asia/Colombo).
- Source files are UTF-8 with Sinhala text and must be edited with UTF-8-safe tools.
- Remote images only from `d2oi1rqwb0pj00.cloudfront.net`; all other images live in `public/`.
- No tests or linter exist; `npm run typecheck` is the quality gate.

### 2.6 Assumptions and Dependencies
- Content is updated by developers, then redeployed.
- Many `siteConfig` values (phone, address, bank details, social links) are placeholders until supplied by YMBA.
- Free LLM provider tiers can change limits or availability without notice.
- The World Wide event start time and Zoom URL are supplied later.

---

## 3. System Features and Functional Requirements

Identifiers: `FR-<area>-<n>`. Priority: **M** must, **S** should, **C** could.

### 3.1 Localisation and Routing
| ID | Requirement | Pri |
|---|---|---|
| FR-LOC-1 | Every page shall be served under `/si/...` or `/en/...`. | M |
| FR-LOC-2 | Middleware shall redirect paths without a locale to the locale in the `lang` cookie, default `si`. It shall skip `_next`, `api` and paths containing a dot. | M |
| FR-LOC-3 | An unknown locale shall return 404. | M |
| FR-LOC-4 | The language switch shall set the `lang` cookie, keep `?query` and `#hash`, and restore the reading position after switching. | M |
| FR-LOC-5 | Dates and times shall display in Asia/Colombo time, with Sinhala month and day names for `si`. The world-clock table shall show other zones. | M |
| FR-LOC-6 | Unmatched routes shall show a localised not-found page. | M |
| FR-LOC-7 | `<html lang>` shall match the active locale. | M |

### 3.2 Global Layout and Navigation
| ID | Requirement | Pri |
|---|---|---|
| FR-NAV-1 | Every page shall show a navbar, a desktop sidebar rail (content offset `lg:pl-[4.75rem]`), a footer, a skip link and `<main id="main">`. | M |
| FR-NAV-2 | Navigation items shall be driven by `navItems` in `site.ts` and labelled via `ui.nav`. | M |
| FR-NAV-3 | A command palette shall search and jump to pages. | S |
| FR-NAV-4 | The footer shall be a slim bar that expands to the full footer. | S |
| FR-NAV-5 | A floating WhatsApp button (`wa.me/<phone>`) and the chat launcher shall appear on every page. | M |
| FR-NAV-6 | A theme toggle shall switch light/dark, persist in `localStorage.theme`, and apply before first paint to avoid flash. | M |
| FR-NAV-7 | A "still in development" notice popup shall appear on the home page. | C |

### 3.3 Home (`/`)
Hero (lamp animation, countdown), partner logo strip, then numbered sections: 01 pillars, 02 blog, quote, 03 academy shelf, 04 software with device mockup and feature tiles, 05 leadership, and a join band.
| ID | Requirement | Pri |
|---|---|---|
| FR-HOM-1 | Show the next upcoming event with a live countdown. | M |
| FR-HOM-2 | Show latest blog posts, academy courses and software features from the content data. | M |
| FR-HOM-3 | Show leadership cards that open profile popups. | M |

### 3.4 Events
| ID | Requirement | Pri |
|---|---|---|
| FR-EVT-1 | `/events` shall show a hub with three programme cards and sections for District Events, World Wide and Maha Puja. | M |
| FR-EVT-2 | Events shall be grouped by `programme` (`district` or `puja`). The Maha Puja section shall expand on `#maha-puja` links. | M |
| FR-EVT-3 | `/events/[slug]` shall show date, venue, summary, story, optional quote, countdown and, for puja events, the Pinkama programme. | M |
| FR-EVT-4 | `/events/worldwide` shall show hero with countdown, about, agenda, a world-clock table for configured zones, how to join and share. | M |
| FR-EVT-5 | When `NEXT_PUBLIC_WORLDWIDE_ZOOM_URL` is empty, the page shall offer a "request the link" WhatsApp button instead of a join link. | M |
| FR-EVT-6 | Countdowns shall show a localised "done" text after the target time. | M |
| FR-EVT-7 | Sample content shall be flagged `sample: true`. | S |

### 3.5 Blog
| ID | Requirement | Pri |
|---|---|---|
| FR-BLG-1 | `/blog` shall show a hero with category counts, a spotlight post and a grid. | M |
| FR-BLG-2 | Visitors shall filter posts by category (dhamma, education, community, technology) with counts. | M |
| FR-BLG-3 | `/blog/[slug]` shall show title, category, date, read time, author and localised body. | M |
| FR-BLG-4 | Posts without a photo shall use a generated cover chosen by `seed`. | S |

### 3.6 Academy
| ID | Requirement | Pri |
|---|---|---|
| FR-ACA-1 | `/academy` shall present courses on shelves (kind `pdf` or `course`, level beginner/intermediate/advanced), products, and steps. | M |
| FR-ACA-2 | A course explorer shall filter by level/kind. | S |
| FR-ACA-3 | Product cards shall link to the product `url` with cover image. | M |

### 3.7 Software (`/software`)
| ID | Requirement | Pri |
|---|---|---|
| FR-SFT-1 | Describe the DSMS product with a device mockup and feature list, and link to `siteConfig.appUrl`. | M |

### 3.8 Community and About
| ID | Requirement | Pri |
|---|---|---|
| FR-COM-1 | `/community` shall show leadership (ordered, followed by the FutureGen founder and coordinator in the same grid), get-involved cards and follow links. | M |
| FR-COM-2 | Every person card shall open a modal profile (bio, lists) via a native `<dialog>`. Only people in `members.ts` shall appear. | M |
| FR-COM-3 | The profile dialog shall be keyboard accessible, closable with a visible button, and scrollable on phones. | M |
| FR-ABT-1 | `/about` shall present story, milestones timeline, audiences, purpose (mission/vision/platform), values, leadership and motto. | M |

### 3.9 Donate
| ID | Requirement | Pri |
|---|---|---|
| FR-DON-1 | When `NEXT_PUBLIC_DONATE_URL` is set, the page shall link to it. When empty, it shall show the bank details from `siteConfig.bank`. | M |

### 3.10 Contact and Join
| ID | Requirement | Pri |
|---|---|---|
| FR-FRM-1 | `/contact` shall provide a form (name, email, phone, message). `/join` shall provide the membership form with a "join as" radio group sent as `interest`. | M |
| FR-FRM-2 | `/join` shall also show steps, perks, FAQ accordions and a help band. | M |
| FR-FRM-3 | The form shall show sending, success and error states in the active language. | M |
| FR-API-1 | `POST /api/contact` shall accept `{type, name, email, phone, interest, message, website}`. | M |
| FR-API-2 | The route shall validate: name >= 2 characters, valid email, message >= 5 characters for type `contact`; failure returns HTTP 422. | M |
| FR-API-3 | A filled `website` honeypot field shall return a silent success without processing. | M |
| FR-API-4 | Valid submissions shall currently be logged with `console.log`. Delivery by e-mail or storage is **planned** (7.2). | M |

### 3.11 AI Assistant
| ID | Requirement | Pri |
|---|---|---|
| FR-AI-1 | A chat widget shall open a panel (full screen on mobile, card on desktop) with greeting, topic chips, quick questions and a composer. | M |
| FR-AI-2 | Replies shall stream via `POST /api/chat` as NDJSON events (`meta`, `d`, `done` with `path` and `sources`, `err`). | M |
| FR-AI-3 | Request pipeline order: same-origin check, per-IP rate limit, "which product?" clarify shortcut, answer cache (first-turn only, key includes `KB_VERSION`), single-flight joining of identical questions, model call. | M |
| FR-AI-4 | Answers shall be grounded in the KB (BM25 over curated facts and site copy). Topics listed in `knownGaps` shall not be answered by the model; the `notFound` reply shall be used. | M |
| FR-AI-5 | The router shall pick a model by language quality and remaining quota, track rpm/rpd counters, use circuit breakers and fail over mid-stream. | M |
| FR-AI-6 | When every model is unavailable, the system shall answer from KB documents alone (`path: "fallback"`). | M |
| FR-AI-7 | The widget shall render a safe mini-markdown (never raw HTML), show sources, and offer copy, retry and thumbs up/down. | M |
| FR-AI-8 | The conversation shall persist in `localStorage` under `fg-chat-v1`. | S |
| FR-AI-9 | `POST /api/chat/feedback` shall accept `{id, rating}` and log it. | S |
| FR-AI-10 | `GET /api/chat/health` shall require `Authorization: Bearer CHAT_ADMIN_TOKEN` and return 404 otherwise. | S |
| FR-AI-11 | Each request shall emit a JSON log line (`evt: "chat"` / `"chat_feedback"`); unanswered questions are marked `notFound: true`. | S |
| FR-AI-12 | The keyless Pollinations tier shall be a last resort (1 reply per 45 s per server IP) and can be disabled with `CHAT_KEYLESS=off`. | C |

### 3.12 SEO and Discovery
| ID | Requirement | Pri |
|---|---|---|
| FR-SEO-1 | `sitemap.ts` shall list all static pages plus events and posts, for both locales. New pages must be added to `staticPaths`. | M |
| FR-SEO-2 | `robots.ts` shall be served. Metadata, canonical URLs and OG tags shall derive from `NEXT_PUBLIC_SITE_URL` and `ui.site`. | M |
| FR-SEO-3 | Dynamic pages shall export `generateStaticParams` and `generateMetadata`. | M |

---

## 4. External Interface Requirements

### 4.1 User Interfaces
- Design language per `ui-design` skill: maroon (`vihara`), gold (`lamp`) and blue (`gen`) accents, theme variables in `globals.css`, shared classes (`.wrap`, `.section`, `.btn`, `.chip`, `.field`, `.surface`).
- Fonts: Noto Sans Sinhala, Apple system font, Inter.
- Responsive from 320 px; multi-column layouts that squeeze Sinhala text switch at `lg`; tap targets >= `min-h-10`; no horizontal scroll.
- Light and dark themes.

### 4.2 Hardware Interfaces
None.

### 4.3 Software Interfaces
| Interface | Use |
|---|---|
| LLM providers (OpenAI-compatible): Gemini, Groq, Cerebras, Mistral, GitHub Models, OpenRouter, Cloudflare Workers AI, optional OpenAI/Anthropic, Pollinations | Assistant answers |
| Upstash Redis (REST) | Shared rate limits and cache; falls back to in-memory store |
| WhatsApp (`wa.me`), Zoom, donation URL, DSMS app, academy, parent YMBA site, social links | Outbound links |
| CloudFront image host | Remote images |

### 4.4 Communication Interfaces
HTTPS. Form posts are JSON. Assistant streaming uses NDJSON over a chunked HTTP response.

### 4.5 Configuration (environment variables)
| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Sitemap, canonical URLs, OG |
| `NEXT_PUBLIC_DONATE_URL` | Donate link; empty shows bank details |
| `NEXT_PUBLIC_WORLDWIDE_ZOOM_URL` | Zoom link for World Wide event |
| `GEMINI_API_KEY`, `GROQ_API_KEY`, `CEREBRAS_API_KEY`, `MISTRAL_API_KEY`, `GITHUB_MODELS_TOKEN`, `OPENROUTER_API_KEY`, `CLOUDFLARE_ACCOUNT_ID` + `CLOUDFLARE_AI_TOKEN`, `OPENAI_API_KEY`, `ANTHROPIC_API_KEY` | Provider keys (server only) |
| `<PROVIDER>_MODELS` | Model overrides |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Shared store |
| `CHAT_RATE_PER_MINUTE`, `CHAT_RATE_PER_DAY` | Per-IP limits |
| `CHAT_ADMIN_TOKEN` | Health endpoint auth |
| `CHAT_HASH_SALT` | IP hashing salt |
| `POLLINATIONS_API_KEY`, `CHAT_KEYLESS` | Keyless tier |

---

## 5. Data Requirements

All data is typed TypeScript in `src/lib/`. There is no database.

| Entity | Location | Key fields |
|---|---|---|
| UI copy `ui` | `content.ts` | per-page keys, leaves `{si, en}` |
| `EventItem` | `content.ts` | slug, programme, date (ISO +05:30), title, venue, summary, story, quote?, seed, image?, sample? |
| `worldwideEvent` | `content.ts` | date, durationMinutes, zones[{tz, city}] |
| `Post` | `content.ts` | slug, category, date, read, seed, title, excerpt, author, body |
| `Course` | `content.ts` | id, title, subtitle, level, kind, seed |
| `Product` | `content.ts` | id, title, description, items, sections?, cover, url |
| `leaders` | `content.ts` | name, role, image (hero collage and join avatars only) |
| `Member` | `members.ts` | id, name, role, category, image?, bio?, lists? |
| `siteConfig` / `navItems` | `site.ts` | contact details, links, bank, nav |
| Assistant facts, `knownGaps` | `assistant/knowledge.ts` | curated answers |

**Client storage:** `localStorage` keys `theme`, `fg-chat-v1`; `sessionStorage` `fg-lang-pos`; cookie `lang`.

**Personal data:** contact and membership submissions contain name, e-mail, phone and message. Chat logs shall store hashed IPs (salted with `CHAT_HASH_SALT`), not raw addresses.

---

## 6. Non-Functional Requirements

### 6.1 Performance
| ID | Requirement |
|---|---|
| NFR-PERF-1 | Content pages shall be statically generated; first load should achieve LCP < 2.5 s on a mid-range phone over 4G. |
| NFR-PERF-2 | The assistant shall begin streaming within 3 s under normal provider availability; cached answers shall return immediately. |
| NFR-PERF-3 | Images shall be served as optimised webp/avif where possible; client JavaScript shall be limited to interactive components. |

### 6.2 Security
| ID | Requirement |
|---|---|
| NFR-SEC-1 | Security headers shall be set in `next.config.ts`. |
| NFR-SEC-2 | API keys shall be server-only and never prefixed `NEXT_PUBLIC_` (except the three public site variables). |
| NFR-SEC-3 | `/api/chat` shall enforce same-origin and per-IP rate limits. |
| NFR-SEC-4 | Chat output shall never be rendered as HTML. |
| NFR-SEC-5 | The contact route shall validate input server-side and use a honeypot. |
| NFR-SEC-6 | The health endpoint shall be hidden (404) without the admin token. |

### 6.3 Reliability and Availability
| ID | Requirement |
|---|---|
| NFR-REL-1 | Static content shall remain available when the assistant or providers fail. |
| NFR-REL-2 | The assistant shall degrade through provider failover, then document-only fallback. |
| NFR-REL-3 | Without Redis the system shall run on an in-memory store (limits then apply per instance). |

### 6.4 Usability and Accessibility
| ID | Requirement |
|---|---|
| NFR-USE-1 | Target WCAG 2.1 AA: skip link, visible focus, semantic landmarks, sufficient contrast in both themes, labelled controls, keyboard-operable dialogs and accordions. |
| NFR-USE-2 | Reduced-motion preferences should be respected for decorative animation. |
| NFR-USE-3 | Sinhala headings shall not break mid-word at 320 px. |

### 6.5 Maintainability
| ID | Requirement |
|---|---|
| NFR-MNT-1 | `npm run typecheck` shall pass after every change. |
| NFR-MNT-2 | `CLAUDE.md` shall be updated in the same change as any new page, component, content export, env var or convention. |
| NFR-MNT-3 | Commit messages follow `type: short description`. |

### 6.6 Compatibility and Portability
Evergreen browsers; Node >= 20; deployable to any host that supports Next.js 15 server runtime.

### 6.7 Localisation
All user-facing text exists in `si` and `en`. Adding a locale requires changes to `i18n.ts`, middleware and every `L` value.

### 6.8 Privacy
No third-party analytics or tracking cookies are used. The only cookie is `lang`. Submitted personal data shall be used only to respond to the sender.

---

## 7. Other Requirements and Open Items

### 7.1 Placeholders to resolve
- `siteConfig` placeholders (phone, address, bank, social links, app URLs).
- World Wide event start time and Zoom URL.
- Donation provider URL.
- Sample events, posts and courses (`sample: true`) to be replaced with real content.

### 7.2 Planned work
1. Deliver form submissions (e-mail and/or database; draft schema in `docs/ai-assistant/schema-draft.sql`).
2. Persist chat logs and feedback in a database.
3. Automated tests and a linter.
4. Optional CMS or admin editing for content.

### 7.3 Risks
| Risk | Mitigation |
|---|---|
| Free LLM quotas change or run out | Multi-provider failover, cache, document-only fallback, rate limits |
| Hallucinated answers about the organisation | Grounded KB, `knownGaps`, source display |
| Form submissions lost (log only) | Prioritise item 7.2.1 before launch |
| Sinhala rendering or line-break defects | Noto Sans Sinhala, `clamp()` sizing, 320 px checks |
| Content drift between languages | Required `{si, en}` typing |

---

## 8. Appendices

### 8.1 Route Inventory
`/`, `/about`, `/community`, `/events`, `/events/worldwide`, `/events/[slug]`, `/blog`, `/blog/[slug]`, `/academy`, `/software`, `/donate`, `/contact`, `/join`, `[...rest]` (404), `/robots.txt`, `/sitemap.xml`; API: `/api/contact`, `/api/chat`, `/api/chat/feedback`, `/api/chat/health`.

### 8.2 Component Inventory
**Client:** ChatWidget, BlogExplorer, CommandPalette, ContactForm, Countdown, CourseExplorer, DevelopmentNotice, DonateWidget, HashDetails, LampHero, LangSwitch, Lit, ProfileButton, Navbar, Reveal, Sidebar, ThemeToggle.
**Server:** Cover/Book, DeviceMockup, Footer, GlobeOrbit, Icon, Leaders, Logo (Wheel, Wordmark), PageHeader, PillarsSection, PinkamaProgramme, SectionHead, ProductCard, WhatsAppButton.

### 8.3 Acceptance Criteria (release gate)
1. `npm run typecheck` and `npm run build` pass.
2. Every route renders in `si` and `en` with no missing strings, at 320, 768 and 1280 px, in light and dark themes.
3. Contact and join forms validate, honeypot works, and a delivery channel is in place.
4. Assistant answers a sample set of questions in both languages, refuses `knownGaps` topics, and falls back when providers are unavailable.
5. Sitemap lists all pages; metadata and canonical URLs use the production site URL.
6. All placeholders in 7.1 are resolved or consciously accepted.
