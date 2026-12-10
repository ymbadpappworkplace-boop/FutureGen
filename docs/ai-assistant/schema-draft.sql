-- YMBA FutureGen AI Assistant: DRAFT schema (Phase 2 will turn this into supabase/migrations/0001_init.sql)
-- Postgres 15+ on Supabase. Extensions: pgvector, pg_trgm, pgcrypto, pg_cron.

create extension if not exists vector;
create extension if not exists pg_trgm;
create extension if not exists pgcrypto;

-- ---------- enums ----------
create type lang_code       as enum ('si', 'en', 'mixed');
create type doc_status      as enum ('pending', 'processing', 'ready', 'failed', 'archived');
create type doc_visibility  as enum ('public', 'internal');
create type doc_source      as enum ('upload_pdf', 'upload_docx', 'upload_txt', 'upload_md', 'url', 'faq', 'site_content');
create type admin_role      as enum ('owner', 'admin', 'editor', 'viewer');
create type price_status    as enum ('confirmed', 'unavailable', 'free');
create type attempt_outcome as enum ('ok', 'rate_limited', 'timeout', 'transient_error', 'auth_error', 'invalid_request', 'safety_block', 'skipped_quota', 'skipped_breaker');
create type answer_path     as enum ('instant', 'cache', 'llm', 'retrieval_only', 'refused', 'clarify');

-- ---------- tenancy ----------
create table companies (
  id          uuid primary key default gen_random_uuid(),
  slug        text unique not null check (slug ~ '^[a-z0-9-]{2,40}$'),
  name        jsonb not null,               -- {"si": "...", "en": "..."}
  created_at  timestamptz not null default now()
);

create table company_settings (
  company_id        uuid primary key references companies(id) on delete cascade,
  profile           jsonb not null default '{}',   -- overview, mission, vision, taglines (si/en)
  contact           jsonb not null default '{}',   -- address, email, phone, whatsapp, portals
  system_prompt     text  not null default '',
  system_prompt_ver int   not null default 1,
  refusal_text      jsonb not null default '{}',   -- si/en "couldn't find confirmed information"
  retrieval_min_score real not null default 0.35,  -- grounding gate
  semantic_cache_threshold real not null default 0.93,
  kb_version        int   not null default 1,      -- bumps on any ingest -> invalidates answer_cache
  updated_at        timestamptz not null default now()
);

create table admin_users (
  user_id     uuid primary key references auth.users(id) on delete cascade,
  company_id  uuid not null references companies(id) on delete cascade,
  role        admin_role not null default 'viewer',
  created_at  timestamptz not null default now()
);

-- ---------- products ----------
create table products (
  id          uuid primary key default gen_random_uuid(),
  company_id  uuid not null references companies(id) on delete cascade,
  slug        text not null check (slug ~ '^[a-z0-9-]{2,60}$'),
  parent_id   uuid references products(id) on delete set null,   -- P2a..P2f under P2
  name        jsonb not null,
  category    text not null,
  description jsonb not null default '{}',
  aliases     text[] not null default '{}',     -- alt spellings: "Thosaththa Nana", "DSMS", ...
  keywords    text[] not null default '{}',     -- intent routing triggers
  url         text,
  active      boolean not null default true,
  sort        int not null default 0,
  updated_at  timestamptz not null default now(),
  unique (company_id, slug)
);

create table product_features (
  id          uuid primary key default gen_random_uuid(),
  product_id  uuid not null references products(id) on delete cascade,
  title       jsonb not null,
  body        jsonb not null default '{}',
  source_ref  text,                              -- e.g. "PDF §3A"
  sort        int not null default 0
);

create table product_pricing (
  id          uuid primary key default gen_random_uuid(),
  product_id  uuid not null references products(id) on delete cascade,
  plan        jsonb not null,
  status      price_status not null default 'unavailable',
  amount      numeric(12,2),
  currency    char(3) default 'LKR',
  unit        text,                              -- "per share", "per month"
  notes       jsonb not null default '{}',
  source_ref  text,
  check (status <> 'confirmed' or amount is not null)
);

-- ---------- knowledge ----------
create table knowledge_documents (
  id           uuid primary key default gen_random_uuid(),
  company_id   uuid not null references companies(id) on delete cascade,
  product_id   uuid references products(id) on delete set null,   -- null = company-wide
  title        text not null,
  category     text not null,                    -- overview, product, faq, policy, guide, event ...
  source_type  doc_source not null,
  source       text not null,                    -- storage path or URL
  version      int not null default 1,
  language     lang_code not null default 'mixed',
  visibility   doc_visibility not null default 'public',
  status       doc_status not null default 'pending',
  checksum     text,                             -- skip re-embedding unchanged files
  error        text,
  uploaded_by  uuid references auth.users(id),
  uploaded_at  timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);
create index on knowledge_documents (company_id, product_id, status);

create table document_chunks (
  id           uuid primary key default gen_random_uuid(),
  document_id  uuid not null references knowledge_documents(id) on delete cascade,
  company_id   uuid not null,                    -- denormalised for fast filtered search
  product_id   uuid,
  visibility   doc_visibility not null,
  position     int not null,
  heading_path text,                             -- "Products › DSMS › Modules"
  page         int,
  language     lang_code not null,
  content      text not null,
  token_count  int not null,
  tsv          tsvector generated always as (to_tsvector('simple', coalesce(heading_path,'') || ' ' || content)) stored,
  unique (document_id, position)
);
create index on document_chunks using gin (tsv);
create index on document_chunks using gin (content gin_trgm_ops);
create index on document_chunks (company_id, product_id, visibility);

create table document_embeddings (
  chunk_id    uuid primary key references document_chunks(id) on delete cascade,
  model       text not null,
  embedding   vector(768) not null,
  created_at  timestamptz not null default now()
);
create index on document_embeddings using hnsw (embedding vector_cosine_ops);

create table ingest_jobs (
  id           bigserial primary key,
  document_id  uuid not null references knowledge_documents(id) on delete cascade,
  attempts     int not null default 0,
  run_after    timestamptz not null default now(),
  locked_at    timestamptz,
  last_error   text,
  done         boolean not null default false
);
create index on ingest_jobs (done, run_after);

create table faq_entries (
  id          uuid primary key default gen_random_uuid(),
  company_id  uuid not null references companies(id) on delete cascade,
  product_id  uuid references products(id) on delete set null,
  question    jsonb not null,                    -- si/en + variants
  answer      jsonb not null,
  is_quick    boolean not null default false,    -- shown as a chip
  embedding   vector(768),
  active      boolean not null default true
);

create table answer_cache (
  id          bigserial primary key,
  company_id  uuid not null,
  product_id  uuid,
  language    lang_code not null,
  kb_version  int not null,
  q_hash      text not null,
  q_embedding vector(768),
  answer      text not null,
  sources     jsonb not null default '[]',
  hits        int not null default 0,
  created_at  timestamptz not null default now(),
  expires_at  timestamptz not null default now() + interval '7 days',
  unique (company_id, product_id, language, kb_version, q_hash)
);
create index on answer_cache using hnsw (q_embedding vector_cosine_ops);

-- ---------- conversations ----------
create table conversations (
  id          uuid primary key default gen_random_uuid(),
  company_id  uuid not null references companies(id) on delete cascade,
  session_id  text not null,                     -- random, client-generated; no PII
  ip_hash     text,                              -- salted hash for abuse control only
  language    lang_code,
  product_id  uuid references products(id) on delete set null,
  started_at  timestamptz not null default now()
);
create index on conversations (company_id, started_at desc);

create table messages (
  id              uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references conversations(id) on delete cascade,
  role            text not null check (role in ('user','assistant')),
  content         text not null check (char_length(content) <= 8000),
  path            answer_path,
  sources         jsonb not null default '[]',
  provider        text,
  model           text,
  latency_ms      int,
  top_score       real,
  unanswered      boolean not null default false,
  created_at      timestamptz not null default now()
);
create index on messages (conversation_id, created_at);
create index on messages (unanswered) where unanswered;

create table support_feedback (
  id          bigserial primary key,
  message_id  uuid not null references messages(id) on delete cascade,
  rating      smallint not null check (rating in (-1, 1)),
  comment     text check (char_length(comment) <= 1000),
  created_at  timestamptz not null default now(),
  unique (message_id)
);

-- ---------- AI config ----------
create table ai_providers (
  id          text primary key,                  -- 'gemini','groq','cerebras','openrouter','mistral','cloudflare','github','ollama','openai','anthropic'
  kind        text not null check (kind in ('openai_compat','anthropic','gemini')),
  base_url    text not null,
  env_key     text not null,                     -- NAME of the env var, never the key itself
  enabled     boolean not null default false,
  is_free     boolean not null default true,
  priority    int not null default 100,
  timeout_ms  int not null default 20000,
  first_token_ms int not null default 6000,
  updated_at  timestamptz not null default now()
);

create table ai_models (
  id            uuid primary key default gen_random_uuid(),
  provider_id   text not null references ai_providers(id) on delete cascade,
  model_id      text not null,                   -- configurable, validated against provider's model list
  purpose       text not null check (purpose in ('chat','embedding')),
  enabled       boolean not null default true,
  weight        real not null default 1.0,
  si_quality    real not null default 0.5 check (si_quality between 0 and 1),
  en_quality    real not null default 0.8 check (en_quality between 0 and 1),
  rpm_limit     int, rpd_limit int, tpm_limit int, tpd_limit int,
  ctx_tokens    int,
  max_output    int not null default 600,
  usd_per_m_in  numeric(10,4) not null default 0,
  usd_per_m_out numeric(10,4) not null default 0,
  unique (provider_id, model_id, purpose)
);

create table ai_usage_logs (
  id            bigserial primary key,
  message_id    uuid references messages(id) on delete set null,
  provider_id   text not null,
  model_id      text not null,
  purpose       text not null,
  outcome       attempt_outcome not null,
  http_status   int,
  tokens_in     int, tokens_out int,
  cost_usd      numeric(12,6) not null default 0,
  latency_ms    int, first_token_ms int,
  created_at    timestamptz not null default now()
);
create index on ai_usage_logs (created_at desc);
create index on ai_usage_logs (provider_id, created_at desc);

create table audit_log (
  id         bigserial primary key,
  user_id    uuid,
  action     text not null,
  target     text,
  detail     jsonb,
  created_at timestamptz not null default now()
);

-- ---------- RLS: deny by default ----------
alter table companies           enable row level security;
alter table company_settings    enable row level security;
alter table admin_users         enable row level security;
alter table products            enable row level security;
alter table product_features    enable row level security;
alter table product_pricing     enable row level security;
alter table knowledge_documents enable row level security;
alter table document_chunks     enable row level security;
alter table document_embeddings enable row level security;
alter table ingest_jobs         enable row level security;
alter table faq_entries         enable row level security;
alter table answer_cache        enable row level security;
alter table conversations       enable row level security;
alter table messages            enable row level security;
alter table support_feedback    enable row level security;
alter table ai_providers        enable row level security;
alter table ai_models           enable row level security;
alter table ai_usage_logs       enable row level security;
alter table audit_log           enable row level security;
-- anon role gets NO policies => no direct access. Public chat runs server-side with the
-- service role and calls only the functions below.

create or replace function admin_role_for(c uuid) returns admin_role
language sql stable security definer set search_path = public as $$
  select role from admin_users where user_id = auth.uid() and company_id = c
$$;

-- example policy pattern (repeated per table in the real migration)
create policy products_read  on products for select to authenticated using (admin_role_for(company_id) is not null);
create policy products_write on products for all    to authenticated
  using (admin_role_for(company_id) in ('owner','admin','editor'))
  with check (admin_role_for(company_id) in ('owner','admin','editor'));
create policy settings_admin on company_settings for all to authenticated
  using (admin_role_for(company_id) in ('owner','admin'))
  with check (admin_role_for(company_id) in ('owner','admin'));

-- ---------- hybrid retrieval (product isolation enforced here, not in the prompt) ----------
create or replace function match_chunks(
  p_company   uuid,
  p_product   uuid,          -- null = company-wide only
  p_query     text,
  p_embedding vector(768),   -- may be null when embedding quota is exhausted
  p_k         int default 6
) returns table (chunk_id uuid, document_id uuid, title text, heading_path text, page int, content text, score real)
language sql stable security definer set search_path = public as $$
  with base as (
    select c.* from document_chunks c
    join knowledge_documents d on d.id = c.document_id
    where c.company_id = p_company
      and c.visibility = 'public'
      and d.status = 'ready'
      and (c.product_id is null or c.product_id = p_product)
  ),
  vec as (
    select b.id, row_number() over (order by e.embedding <=> p_embedding) r
    from base b join document_embeddings e on e.chunk_id = b.id
    where p_embedding is not null
    order by e.embedding <=> p_embedding limit 30
  ),
  fts as (
    select b.id, row_number() over (order by ts_rank(b.tsv, plainto_tsquery('simple', p_query)) desc) r
    from base b where b.tsv @@ plainto_tsquery('simple', p_query) limit 30
  ),
  tri as (
    select b.id, row_number() over (order by similarity(b.content, p_query) desc) r
    from base b where b.content % p_query limit 30
  ),
  fused as (
    select id, sum(1.0 / (60 + r))::real score from (
      select * from vec union all select * from fts union all select * from tri
    ) u group by id
  )
  select b.id, b.document_id, d.title, b.heading_path, b.page, b.content, f.score
  from fused f join base b on b.id = f.id join knowledge_documents d on d.id = b.document_id
  order by f.score desc limit p_k
$$;
revoke all on function match_chunks from public, anon, authenticated;  -- service role only
