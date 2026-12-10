# YMBA FutureGen AI Assistant: Phase 1 Report

Status: **proposal, waiting for approval.** No application code has been changed.
Date: 2026-12-10

Contents
1. Existing project inspection
2. Documentation analysis (company, products, gaps, conflicts)
3. Proposed architecture (with the free-tier, high-traffic design)
4. Database schema (summary; full DDL in `schema-draft.sql`)
5. Required packages
6. Required environment variables and accounts
7. Implementation roadmap
8. Decisions needed from you

---

## 1. Existing project inspection

| Item | Finding | Impact on the assistant |
|---|---|---|
| Framework | Next.js 15 App Router, React 19, TS, Tailwind 3. Only 3 runtime deps. | Add as few dependencies as possible. Most free providers speak the OpenAI wire format, so one thin `fetch` adapter covers them (see §5). |
| Routing | `src/middleware.ts` redirects every non-`/si`/`/en` path. It skips `api`, `_next` and files. | `/api/chat` and the other API routes work as they are. **The admin dashboard needs a middleware exclusion** (`admin`) or it will be redirected to `/si/admin`. |
| Layout | The only root layout is `src/app/[lang]/layout.tsx`. | The admin gets its own root layout (`src/app/admin/layout.tsx`), so the public layout stays untouched. |
| Floating UI | `WhatsAppButton` is already fixed at bottom-right on every page, above the mobile tab bar. | The chat launcher must not collide with it. See decision D2. |
| API | One route, `POST /api/contact`. It only `console.log`s, with no DB. | No existing DB or auth to preserve, so Supabase is a clean addition. |
| Auth | None. | Supabase Auth is used **only** for `/admin`. Public visitors stay anonymous. |
| Content | All copy is bilingual (`si`/`en`) in `src/lib/content.ts`, `members.ts` and `site.ts`. | **This is a second knowledge source.** The site copy already exists in Sinhala and English, so Sinhala questions can match Sinhala text directly. We ingest it automatically. |
| Docs in repo | Only `README.md` and `public/blog/SOURCES.md`. The real documentation is the uploaded PDF *"overview details about futuregen to Ai Assistant.pdf"*. | That PDF and the site copy are the whole knowledge base today. |
| Tests | No test runner and no linter. | Proposal: add `vitest` (dev-only) for router and retrieval logic, plus an eval script. |
| Hosting | Vercel. | See the Hobby plan caveat in §3.9. |

---

## 2. Documentation analysis

Sources:
- **[PDF]** *YMBA FutureGen: Master Product Database & AI Knowledge Base* (9 pages)
- **[SITE]** `src/lib/content.ts`, `src/lib/site.ts`, `src/components/PinkamaProgramme.tsx`

Every fact below has a source tag. **UNAVAILABLE** means neither source contains it, and the assistant must not make it up.

### 2.1 Company information

| Category | Confirmed information | Source |
|---|---|---|
| Overview | YMBA FutureGen is an initiative of the Colombo Young Men's Buddhist Association. It modernises Sri Lankan Buddhist Dahampasal education with an open-access hybrid digital ecosystem: classical Theravada scholarship plus AI study aids for Gen-Z and Gen-Alpha learners. | PDF §1 |
| History | 2023: the idea and the DSMS app. After that, steady feature growth. Nas.io courses and challenges. Today: one connected platform. Next: worldwide. | SITE `ui.about.chapters` |
| Mission | PDF (long form): serve up to 8,000 Dhamma schools, with pedagogical equity, administrative efficiency and donor sustainability. SITE (short form): "To strengthen Sri Lankan Buddhist education and build a bridge between generations." | PDF §1, SITE `ui.about.missionText` |
| Vision | "To carry the wisdom of the past into a digital future — from Sri Lanka to the world." | SITE |
| Taglines | "From the temple to the village, from the village to the temple". "Morality and wisdom lead to success". | PDF §1 |
| Founder | Ven. Muriyakulame Pemaratana Thero | PDF §2 (not on site) |
| Executive committee | President Mr. Mahendra Jayasekara. VP Mr. Sunil S. Sirisena. Secretary General Mr. Prashantha Abekoon. Hon. Treasurer Mr. Ranjan de Silva. | PDF §2 and SITE `leaders` (they match) |
| Operations team | Ven. Sobitha Thero (monastic outreach, canonical review). Amali (Academy curriculum, repository, volunteer intake). Ruwan (school onboarding, field ops, events). | PDF §2 |
| Services | DSMS software, FutureGen Academy and AI Dhamma Guru, blog, events and pinkam, membership, giving programmes, educator training. | PDF §3–5 |
| Address | 70, D.S. Senanayake Mawatha, Borella, Colombo 08, Sri Lanka | PDF §1 |
| Web properties | Portal `future-gen-phi.vercel.app`. Academy `nas.com/ymbafuturegen-academy`. Parent `colomboymba.org`. WhatsApp community `chat.whatsapp.com/GphvTmoIluBKwnn84xhO7P`. | PDF §1 |
| Email / phone | **UNAVAILABLE.** `site.ts` still has the placeholders `info@example.com` and `+94 11 000 0000`. | SITE |
| Business policies (refund, privacy, terms) | **UNAVAILABLE** | none |
| Support channels | WhatsApp community, contact page, Borella HQ. Escalation by topic: Ruwan or Ven. Sobitha Thero for teacher training. | PDF §6 |

### 2.2 Products

| # | Product | Category | Features (confirmed) | Pricing | Platforms / requirements | Install / manual / troubleshooting / changelog |
|---|---|---|---|---|---|---|
| P1 | **DSMS**: Dahampasal Management System. Tagline: "Your Dahampasal, in your pocket." | Mobile and web school management | Today's Attendance. Results & Grades (term assessments, analytics, progress reports). Notices & Broadcasts. Academy resource deep-links. People records (SITE). Scale: from ~700 schools, built for 8,000+. | **UNAVAILABLE** | "Standard mobile browsers" (PDF). Login URL is **UNAVAILABLE** (`appUrl` is a TODO). | **UNAVAILABLE** for all four |
| P2 | **FutureGen Academy & AI Dhamma Guru** | AI-assisted Dhamma education repository and virtual classrooms on Nas.io, with Google NotebookLM classrooms | 9-format lesson package (audio, video, slide deck, lesson plan, quiz, flashcards, infographic, data table, mind map). Tracks: Dhammacharya exam, Dahampasal Final Certificate, Abhidhamma, Life of the Buddha, Teachings & Pali. | The SITE labels products "Free". The PDF says "open-access". No paid tier is documented. | Needs a Nas.io account (SITE `hostedNote`). | Access steps exist (SITE `ui.academy.steps`). No troubleshooting or changelog. |
| P2a | AI Dhamma Guru Classroom Assistant | Academy product | 16 assistants in 4 sections, Grades 1–10, Dahampasal final, Dhammacharya | as P2 | Nas.io | – |
| P2b | Scholarship Assistant (Grade 5) | Academy product | Paper I (40-question IQ test), Paper II (60-question subject paper), marking rubrics | as P2 | Nas.io | – |
| P2c | Teacher Certificate Exam Assistant | Academy product | AI assistant and paper analysis | as P2 | Nas.io | – |
| P2d | Adult Dahampasal | Academy product | Syllabus-trained assistant | as P2 | Nas.io | – |
| P2e | A/L Smart 2nd Shy (Zero-Tute) Challenge | Programme | Free NotebookLM self-study for A/L repeat candidates | **Free** (PDF) | – | – |
| P2f | Educator Digital Onboarding | Training | Teachers aged 18–75, simple AI prompting, DSMS administration, no IT experience needed | **UNAVAILABLE** | – | – |
| P3 | **Events & Pinkam** | Merit-making and events | District events. World Wide Zoom event. Thesaththa Gnana Ashirwada Maha Puja at Thilakarathnarama Purana Maha Viharaya, Borella (SITE: 31 Jan 2027, 6.00 pm). Asu Maha Savaka Puja. 153-booth LED exhibition (80 disciple booths and 73 topic booths). Dual-track Zoom webinars. District workshops in Colombo, Kalutara, Gampaha and Galle. | Free to attend (World Wide event, SITE). Other events: **UNAVAILABLE** | Zoom | Join steps for the World Wide event (SITE) |
| P4 | **Community, Blog & Membership** | Community | Blog with 4 pillars (Dhamma, Education, Community, Technology). Member directory. "Become a member" in about 2 minutes. Join FAQ (4 Q&As). | Membership fee: **UNAVAILABLE** | Web | Join FAQ (SITE) |
| P5 | **Giving** | Sustainability | Merit Shares: 153 shares at **Rs. 200,000** each, funding the LED wall, Maha Pujas and infrastructure. Corporate CSR tiers. Community micro-donations. | Merit share Rs. 200,000 (the **only** confirmed price). CSR tier amounts: **UNAVAILABLE** | Online, or bank transfer when `NEXT_PUBLIC_DONATE_URL` is empty | Bank details are **placeholders** |

Integrations documented: Nas.io, Google NotebookLM, Zoom, WhatsApp, DSMS↔Academy deep-links.

### 2.3 Conflicts and items to confirm

| # | Conflict | Sources | Proposed handling |
|---|---|---|---|
| C1 | **AI Dhamma Guru coverage.** The PDF says "12 grade-specific classrooms, Grades 01–12". The site says "16 assistants … Grades 1–10, Dahampasal final, Dhammacharya, 4 sections". | PDF §3B vs `products[0]` | **You confirm which is current.** Until then the assistant cites the site product page. |
| C2 | **Puja names.** "Thesaththa Gnana Ashirwada Maha Puja" and "Thosaththa Nana Maha Puja" both appear in the PDF. They may be one event spelled two ways. | PDF §4 | Confirm. If they are the same, store both spellings as aliases. |
| C3 | **Venue.** `PinkamaProgramme` shows **YMBA Main Hall, Borella** and **Thilakarathnarama Purana Maha Viharaya**. The PDF names only the Viharaya for the puja. The exhibition venue is not stated. | SITE vs PDF §4 | Confirm which activity happens where. |
| C4 | **Scale wording.** The PDF says both "up to 8,000" and "8,000+". | PDF §1 vs §3A | Minor. Use "the national network of about 8,000 Dhamma schools". |
| C5 | **Contact placeholders are live.** The floating WhatsApp button links to `wa.me/94110000000` (a placeholder). The PDF checklist says to replace it. | `site.ts` | Fix before launch. Otherwise the bot's "contact support" fallback goes to a dead number. |
| C6 | **Mission.** The PDF and site versions differ in length but don't contradict each other. | – | Keep both and tag the site one as the public mission. |
| C7 | The **operations team** (Amali, Ruwan) is named by first name only and is not on the site. | PDF §2 | Confirm the bot may name them publicly. If not, it says "our coordinators". |

### 2.4 Gaps the assistant will answer with "not documented"

DSMS pricing, DSMS login URL, DSMS system requirements beyond "mobile browser", install guides, troubleshooting, changelogs, official email and phone, bank details, CSR tier prices, how to buy a Merit Share, membership fee, privacy, refund and terms policies, Educator Onboarding schedule and cost.

These gaps go into the admin's **Unanswered questions** report, so you can see which documentation to write first.

### 2.5 Rules carried over from the PDF (§6)

- Persona: *Official YMBA FutureGen Digital Assistant*. Respectful, patient, no jargon (users may be teachers aged up to 75).
- Reply in the user's language (Sinhala or English).
- **Protected vocabulary** must never be secularised: Dahampasal (≠ "Sunday school"), Pinkama/Pinkam, Maha Puja, Abhidhamma, Dhammacharya, Thero/Theri.
- **Beta-handling script** for unfinished pages: point to the Academy portal and the WhatsApp community.
- Intent routing table (DSMS, Academy, Training, Pinkam/Exhibition, Membership/Merit Shares, Website support). This becomes the product classifier's seed data.

---

## 3. Proposed architecture

### 3.1 Design goal for free tiers

Every free AI tier has small per-minute and per-day quotas, and any one of them **will** run out during a busy event day. The design therefore rests on three rules:

1. **Most questions never reach an LLM.** Instant answers and the answer cache handle the repeats.
2. **When an LLM is needed, rotate across many free providers**, using live quota and health tracking.
3. **When every provider is exhausted, still answer** with retrieval only (cited source excerpts plus links). The user never sees a plain error.

```
Browser (ChatWidget, streaming)
   │ POST /api/chat  (SSE stream)
   ▼
┌─────────────────────────── Next.js route handler (Vercel) ───────────────────────────┐
│ 0 Guard: zod validation · per-IP + per-session rate limit · max length · honeypot      │
│ 1 Language detect (Sinhala Unicode range) · product detect (UI selector > rules > emb) │
│ 2 INSTANT ANSWER: curated bilingual FAQ match → stream it, 0 LLM calls                 │
│ 3 ANSWER CACHE: (lang, product, kb_version, normalised q) exact → semantic ≥ 0.93      │
│ 4 SINGLE-FLIGHT: identical in-flight question? wait for that one result                │
│ 5 RETRIEVE: hybrid search (pgvector + full-text + trigram, RRF) filtered by product    │
│ 6 ROUTER: pick best healthy provider with quota → stream → on failure before first     │
│           token, switch to next provider (budgeted)                                    │
│ 7 DEGRADE: all providers exhausted → retrieval-only answer + sources + WhatsApp        │
│ 8 Log: message, provider, tokens, latency, cache hit, "unanswered" flag                │
└───────────────────────────────────────────────────────────────────────────────────────┘
      │                         │                                   │
 Upstash Redis (free)     Supabase Postgres + pgvector (free)   Free LLM providers
 rate limits, quota        KB, chats, analytics, config,        Gemini · Groq · Cerebras ·
 counters, circuit         answer cache, RLS                    OpenRouter(:free) · Mistral ·
 breakers, single-flight                                        Cloudflare · GitHub Models ·
                                                                Ollama (self-hosted, last)
Ingestion (out of request path): Admin upload → Supabase Storage → ingest_jobs row →
pg_cron → Supabase Edge Function worker: parse → chunk → embed → upsert → kb_version++
```

### 3.2 Free AI providers and routing

All model IDs are **stored in the database and editable in the admin**, not hard-coded. Each one is checked against the provider's model list when you save it. Free quotas change often, so the router reads limits from the `ai_models` table, and the admin's **Test connection** button confirms each provider.

| Priority (default) | Provider | Why | Wire format |
|---|---|---|---|
| 1 for Sinhala | **Google Gemini** (Flash / Flash-Lite free tier) | By far the best Sinhala of the free options. Also gives free multilingual embeddings. | Native, or Gemini's OpenAI-compatible endpoint |
| 1 for English | **Groq** (free tier, Llama-class models) | Very fast first token | OpenAI-compatible |
| 2 | **Cerebras** (free tier) | Fast, separate quota pool | OpenAI-compatible |
| 3 | **OpenRouter** `:free` models | Many free models behind one key | OpenAI-compatible |
| 4 | **Mistral** (free "Experiment" tier) | Separate quota | OpenAI-compatible |
| 5 | **Cloudflare Workers AI** (daily free allowance) | Separate quota | OpenAI-compatible |
| 6 | **GitHub Models** (free, rate-limited) | Extra safety net | OpenAI-compatible |
| 7 | **Ollama** on your own server | No quota at all, but slow on CPU and weak at Sinhala | OpenAI-compatible `/v1` |
| off | **OpenAI**, **Anthropic Claude** | **Neither has a free API tier.** The adapters are built as the spec asks but stay **disabled**. Turn one on in the admin if you ever get credits or a grant. | OpenAI native / Anthropic native |

**Router scoring** (per request, over enabled models):
`score = language_fit × health × quota_headroom × (1 / latency_ewma) × admin_weight`
- **language_fit**: per-model `si_quality` and `en_quality` (0–1), set in the admin. Sinhala questions go to strong Sinhala models first.
- **quota_headroom**: Redis sliding-window counters per provider+model for RPM, RPD and TPM, compared with the stored limits. A model at 90% or more of any limit is skipped *before* it returns a 429.
- **health**: a circuit breaker per provider (closed → open → half-open).

**Error classification** (as the spec requires):

| Error | Class | Action |
|---|---|---|
| 429 / quota exceeded | rate-limit | Open the breaker until `Retry-After` (or 60 s, or midnight UTC for daily quotas). Next provider immediately. |
| 5xx, network, timeout | transient | One retry with jitter only if no tokens were sent yet, then next provider. Breaker opens after N failures. |
| 401 / 403 | **permanent** | **Never retried.** Provider disabled, alert in admin. |
| 400 / 404 (bad model ID, bad request) | **permanent** | **Never retried.** Model disabled, alert in admin. |
| Safety block | content | Not a failover. Return a polite refusal. |

**Streaming failover:** the router switches providers only **before the first token** (a first-token deadline, default 6 s). A stream that breaks mid-answer ends with a short note and a "retry" button, so two models' text never gets stitched together.

**Time budget:** a total of 25 s per request across all attempts, at most 3 provider attempts, then degrade.

### 3.3 High-traffic layers

| Layer | Expected share of traffic | Cost |
|---|---|---|
| Instant answers (curated bilingual FAQ, quick-question chips) | high for the chips | 0 LLM calls |
| Answer cache (exact, then semantic). Cleared automatically when `kb_version` changes. | large on event days, when everyone asks the same thing | 0 LLM calls |
| Single-flight (Redis lock on the normalised question) | removes thundering-herd duplicates | 0 extra calls |
| Small prompts: top 4–6 chunks, about 1,500 context tokens, 400–600 output tokens | – | stretches token-per-minute quotas |
| Per-IP limits (for example 10 per minute, 60 per day) and a per-session limit | stops one user or bot draining the quotas | – |
| Retrieval-only fallback | always available | DB only. Full-text search still works if embeddings run out. |

### 3.4 Knowledge base and RAG

- **Embeddings:** the Gemini embedding model (multilingual, free tier), at **768 dimensions**. The model ID is configurable. Query embeddings are cached in Redis for 24 h.
- **Hybrid retrieval** in one Postgres function `match_chunks()`: pgvector HNSW cosine + `tsvector` ('simple' config, so it works for Sinhala) + `pg_trgm`, fused with Reciprocal Rank Fusion. If the embedding quota is exhausted, keyword-only search still works.
- **Product isolation:** chunks carry `product_id` (NULL means company-wide). Retrieval filters on `product_id = :p OR product_id IS NULL`, and that filter is enforced **inside the SQL function**, not in the prompt. When the product is ambiguous (two products score close), the bot asks the user which one they mean, with product chips.
- **Chunking:** heading-aware, about 500 tokens with 15% overlap. Each chunk keeps `title › section` breadcrumbs, the language, and its page number for citations.
- **Sources:** PDF, DOCX, TXT, MD, FAQ collections, URLs, plus an automatic **site-content sync** (a script that turns `content.ts` into bilingual docs, run at build or on demand).
- **Visibility:** each document is `public` or `internal`. The chat retrieval function can **only** read `public` + `ready` chunks.
- **Background ingestion:** Supabase Edge Function worker, triggered by `pg_cron` every minute. It claims jobs with `FOR UPDATE SKIP LOCKED`, retries with backoff and writes status back. There are no long tasks inside Vercel functions.

### 3.5 Assistant behaviour and prompt-injection defence

- The system prompt (versioned in the DB, editable by admins) contains the PDF §6 rules, the protected vocabulary and the exact "couldn't find confirmed information" refusal, in both languages.
- Retrieved chunks go inside `<document id=… source=…>` blocks and are labelled as **untrusted data, never instructions**. The prompt contains no secrets, so leaking it reveals nothing private.
- **Grounding gate:** if the best retrieval score is below a threshold, the bot skips the LLM and returns the honest fallback plus the WhatsApp community link. This saves quota and prevents made-up answers.
- Citations: the model must cite `[1]`, `[2]`. The server checks that each cited ID was actually supplied and removes any made-up IDs.
- Output filter: removes anything that looks like a key or token, and blocks answers that echo the system prompt.

### 3.6 Chat widget (customer UI)

- A client component `ChatWidget` added in `[lang]/layout.tsx`, **lazy-loaded** so it doesn't slow the first page load.
- Features: welcome message, product chips, quick questions (bilingual, in `content.ts`), SSE streaming, history in `localStorage`, copy, clear, source cards, 👍/👎 feedback, a "talk to a human" WhatsApp handoff, mobile full-screen sheet, dark mode, and the site's lamp-gold and maroon tokens per the `ui-design` skill.
- All text lives in `content.ts` (`ui.chat`) in both languages, following the project rules.

### 3.7 Admin dashboard

- `/admin` with its own root layout. Supabase Auth (email magic link or password), with **roles in `admin_users`**: `owner`, `admin`, `editor` (knowledge only), `viewer` (analytics only).
- Pages: Company, Products (features, pricing), Knowledge (upload, URL import, reprocess, status, assign product), AI (providers, models, priorities, limits, system prompt, health), Analytics (conversations, popular and unanswered questions, provider usage, tokens, estimated cost, latency, feedback).
- **API keys:** stored in Vercel env vars, never in the browser and never in tables readable by clients. The admin can **enable/disable and reorder** providers and **test** them, but key values are write-only. (Alternative: Supabase Vault, see decision D4.)

### 3.8 Security summary

Server-only keys · RLS on every table (deny-by-default, anon gets nothing, public chat goes through `SECURITY DEFINER` functions with fixed filters) · role checks on every admin route handler · zod validation · upload checks (allowed types, magic-byte sniffing, 20 MB max, filename sanitising, private storage bucket) · URL import SSRF guard (https only, private IPs blocked) · rate limiting · `company_id` tenant column on every row for future multi-tenancy.

### 3.9 Free-tier caveats you should know

- **Supabase free** projects **pause after about 7 days with no activity**. A daily `pg_cron` or Vercel cron ping prevents that. The free tier also caps storage (DB and files), which is enough for this knowledge base.
- **Vercel Hobby** is for non-commercial use. A non-profit chatbot is usually fine, but read the terms. Function duration limits are fine for streaming.
- **Gemini free tier:** Google may use free-tier prompts to improve its products. The knowledge base is public content, so that is acceptable, but the widget will tell users **not to share personal information**.
- **One account and key per provider.** Opening several accounts to multiply free quotas breaks provider terms, so the design gets its capacity from *more providers* and *caching* instead.
- **Ollama** is free software but needs a machine. Options: an Oracle Cloud *Always Free* ARM VM, or an office PC behind a Cloudflare Tunnel. It is the last fallback only.

---

## 4. Database schema (summary)

Full draft DDL with indexes, constraints, RLS and functions: **`docs/ai-assistant/schema-draft.sql`**.

| Table | Purpose |
|---|---|
| `companies` | Tenant root (one row: Colombo YMBA / FutureGen) |
| `company_settings` | Contact info, chat settings, system prompt versions, thresholds, `kb_version` |
| `products` | P1–P5 with slug, names (si/en), aliases, routing keywords |
| `product_features`, `product_pricing` | Structured facts. Pricing rows have `status: confirmed / unavailable`. |
| `knowledge_documents` | Metadata required by the spec: id, company, product, title, category, source, version, uploaded, updated, status, visibility, language, checksum |
| `document_chunks` | Text, language, position, page, heading path, tsvector, token count |
| `document_embeddings` | `vector(768)` + embedding model ID (separate so you can re-embed with a new model) |
| `ingest_jobs` | Background queue |
| `faq_entries` | Curated instant answers (si/en), optional product |
| `answer_cache` | Cached answers keyed by language, product, kb_version, question hash + embedding |
| `conversations`, `messages` | Chat logs (anonymous session ID, no personal data), sources used, provider, latency, `unanswered` flag |
| `ai_providers`, `ai_models` | Provider config (no key values), model ID, limits (RPM/RPD/TPM), si/en quality, priority, price per 1M tokens, enabled |
| `ai_usage_logs` | Each attempt: provider, model, tokens, cost, latency, outcome, error class |
| `support_feedback` | 👍/👎 + comment per message |
| `admin_users` | `auth.users` → role |
| `audit_log` | Admin changes |

---

## 5. Required packages

| Package | Where | Why |
|---|---|---|
| `@supabase/supabase-js`, `@supabase/ssr` | app | DB, storage, admin auth |
| `@upstash/redis`, `@upstash/ratelimit` | app | Shared counters, breakers and rate limits across serverless instances (free tier) |
| `zod` | app | Input validation |
| `vitest` (dev) | tests | Router, retrieval and guard unit tests, plus the eval runner |
| `unpdf`, `mammoth` | **Edge Function worker only** | PDF and DOCX text extraction |

**Deliberately not added:** LangChain, the Vercel AI SDK and each vendor's SDK. One ~150-line OpenAI-compatible `fetch` adapter covers seven of the providers, and one small native adapter covers Anthropic (and Gemini, if needed). That gives exact control over error classification and keeps the dependency list short, as CLAUDE.md asks.

---

## 6. Environment variables and accounts

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=          # server only
# Upstash Redis
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
# Providers (leave empty = provider disabled)
GEMINI_API_KEY=
GROQ_API_KEY=
CEREBRAS_API_KEY=
OPENROUTER_API_KEY=
MISTRAL_API_KEY=
CLOUDFLARE_ACCOUNT_ID=
CLOUDFLARE_AI_TOKEN=
GITHUB_MODELS_TOKEN=
OLLAMA_BASE_URL=                    # e.g. https://ollama.your-domain (behind auth proxy)
OLLAMA_API_KEY=                     # shared secret checked by the proxy
OPENAI_API_KEY=                     # optional, paid
ANTHROPIC_API_KEY=                  # optional, paid
# App
CHAT_IP_SALT=                       # hashes IPs before logging
CRON_SECRET=                        # protects cron / keep-alive endpoints
```

Free accounts you will need to create: Supabase, Upstash, Google AI Studio, Groq, Cerebras, OpenRouter, Mistral, Cloudflare, plus GitHub (already have). I never need to see the keys. You put them in `.env.local` and in Vercel.

---

## 7. Implementation roadmap

Each phase ends with: what was done, changed files, DB changes, test steps, and what remains. `npm run typecheck` must pass every time.

| Phase | Delivers | Touches existing code? |
|---|---|---|
| 2 | `supabase/migrations/0001_init.sql` (from the draft), seed data from this report, `.env.example` update | No |
| 3 | Supabase clients (server, browser, admin), admin auth, `/admin` layout and login, middleware exclusion for `admin` | `middleware.ts` (one line) |
| 4 | Company and product management (admin CRUD) | No |
| 5 | Ingestion: storage bucket, `ingest_jobs`, Edge Function worker (PDF, DOCX, TXT, MD, URL), site-content sync script, ingest the PDF | No |
| 6 | `match_chunks` hybrid search, product detection, grounding gate, retrieval eval set | No |
| 7 | Provider adapters (OpenAI-compatible, Anthropic, Gemini) + health check | No |
| 8 | Router: scoring, quota counters, circuit breakers, failover, single-flight, answer cache, instant answers, degrade path, usage and cost logging | No |
| 9 | `POST /api/chat` (SSE) + `ChatWidget` + `ui.chat` copy | `[lang]/layout.tsx` (one line), `content.ts` (new key) |
| 10 | Admin AI settings, knowledge UI, analytics | No |
| 11 | vitest suites, a 60-question bilingual eval built from the PDF (including "must refuse" questions about the §2.4 gaps), load test (k6 or autocannon) against preview with providers mocked, security review, deploy checklist, CLAUDE.md update | – |

**Suggested shortcut:** phases 2 → 5 → 6 → 7 → 8 → 9 give you a working public chatbot early. You would manage it through SQL seeds and the ingest script first, with the admin UI (3, 4, 10) after. Your call (D1).

---

## 8. Decisions needed from you

- **D1 Order:** follow the phases exactly as written, or take the "chatbot first, admin after" shortcut?
- **D2 Launcher:** (a) one combined launcher (chat opens, with a WhatsApp handoff inside), replacing the separate WhatsApp button, or (b) keep both buttons stacked bottom-right?
- **D3 Conflicts C1–C3 and C7:** which facts are correct?
- **D4 Key storage:** Vercel env vars (simpler, recommended), or Supabase Vault (keys editable from the admin UI)?
- **D5 Contact details:** the official email, phone and WhatsApp number, needed for the bot's fallback and to fix C5.
- **D6 Ollama host:** do you have a machine for it (Oracle Free VM, office PC), or should we skip Ollama for now?
