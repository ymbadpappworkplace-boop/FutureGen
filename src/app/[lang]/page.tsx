import Link from "next/link";
import Image from "next/image";
import pinkamaCard from "../../../public/pinkamacard.png";
import dahampaslaLogo from "../../../public/dahampasla.avif";
import ymbaLogo from "../../../public/ymba.avif";
import { PillarsSection } from "@/components/PillarsSection";
import { courses, events, posts, ui } from "@/lib/content";
import { formatDate, getLang, href } from "@/lib/i18n";
import { siteConfig } from "@/lib/site";
import { Icon } from "@/components/Icon";
import { DevelopmentNotice } from "@/components/DevelopmentNotice";
import { Wheel } from "@/components/Logo";
import { LampHero } from "@/components/LampHero";
import { Countdown } from "@/components/Countdown";
import { Reveal } from "@/components/Reveal";
import { Book } from "@/components/Cover";
import { DeviceMockup } from "@/components/DeviceMockup";
import { Leaders } from "@/components/Leaders";
import { BlogExplorer } from "@/components/BlogExplorer";
import { SectionHead } from "@/components/SectionHead";
import { leadership, portrait } from "@/lib/members";

export const revalidate = 3600; // refresh hourly so "next / recent" labels stay correct

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const lang = await getLang(params);
  const t = ui.home;

  // the first item in `events` is the one featured in the hero
  const featured = events[0];
  const isPast = new Date(featured.date).getTime() < Date.now();
  const blogCards = [...posts].sort((a, b) => b.date.localeCompare(a.date)).map((p) => ({
    slug: p.slug,
    url: href(lang, `/blog/${p.slug}`),
    category: p.category,
    title: p.title[lang],
    excerpt: p.excerpt[lang],
    dateLabel: formatDate(p.date, lang, { day: "numeric", month: "short", year: "numeric" }),
    readLabel: ui.blog.minRead[lang].replace("{n}", String(p.read)),
    seed: p.seed,
  }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: ui.site.org.en,
    alternateName: "YMBA FutureGen",
    url: siteConfig.url,
    email: siteConfig.email,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <DevelopmentNotice />

      {/* ───────── Hero ───────── */}
      <LampHero className="pb-16 pt-24 sm:pb-24 sm:pt-28">
        <Wheel className="spin-slow wheel-in pointer-events-none absolute -right-44 -top-28 -z-10 h-[46rem] w-[46rem] text-lamp opacity-[0.13]" />
        <div className="wrap grid items-center gap-8 sm:gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div className="hero-in">
            <p className="chip">{t.eyebrow[lang]}</p>
            <h1 className="display mt-6 text-[clamp(2rem,5vw,4.6rem)]">
              {t.line1[lang]}
              <br />
              <span className="text-gradient">{t.line2[lang]}</span>
            </h1>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={href(lang, "/events")} className="btn btn-lamp">
                {t.ctaEvents[lang]}
              </Link>
              <Link href={href(lang, "/join")} className="btn btn-ghost">
                {t.ctaRegisterPinkama[lang]}
              </Link>
            </div>
            <p className="mt-10 flex items-center gap-3 text-sm font-medium text-muted">
              <Wheel className="h-6 w-6 shrink-0 text-lamp" />
              {t.motto[lang]}
            </p>
          </div>

          <article className="hero-card">
            <div className="relative overflow-hidden rounded-5xl bg-gradient-to-br from-[#ffe39a] via-[#f6b81c] to-[#e07a0b] p-6 text-[#5c0f14] shadow-[0_40px_80px_-30px_rgba(232,120,11,.65)] transition-transform duration-500 sm:p-8">
              <Wheel className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 opacity-[0.14]" />
              <div className="relative mb-2 overflow-hidden rounded-2xl p-1 ring-1 ring-white/40">
                <Image
                  src={pinkamaCard}
                  alt={featured.title[lang]}
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  priority
                  className="h-auto w-full rounded-xl"
                />
              </div>
              <p className="relative inline-flex items-center gap-2 rounded-full bg-[#5c0f14] px-3 py-1 text-xs font-semibold text-[#ffe9b8]">
                <Icon name="calendar" size={14} />
                {isPast ? t.recentEvent[lang] : t.nextEvent[lang]}
              </p>
              <h2 className="display relative mt-2 text-xl sm:text-2xl">{featured.title[lang]}</h2>
              <p className="relative mt-1.5 flex items-start gap-2 text-xs font-medium">
                <Icon name="pin" size={16} className="mt-0.5 shrink-0" />
                {featured.venue[lang]}
              </p>
              <p className="relative mt-1 flex items-center gap-2 text-xs font-medium">
                <Icon name="clock" size={16} />
                {formatDate(featured.date, lang)}
              </p>
              <div className="relative mt-2 [&_[role=timer]>div]:py-1.5 [&_[role=timer]>div>div:first-child]:text-lg [&_[role=timer]>div>div:last-child]:mt-0.5">
                <Countdown target={featured.date} labels={{ d: ui.events.cd.d[lang], h: ui.events.cd.h[lang], m: ui.events.cd.m[lang], s: ui.events.cd.s[lang] }} doneText={ui.events.done[lang]} tone="gold" />
              </div>
              <Link href={href(lang, `/events/${featured.slug}`)} className="btn btn-ink relative mt-2 w-full !py-2 !text-sm !bg-[#5c0f14] !text-[#ffe9b8]">
                {t.quoteCta[lang]}
              </Link>
            </div>
          </article>
        </div>
      </LampHero>

      {/* ───────── Partner strip ───────── */}
      <div className="border-y border-line bg-bg2">
        <div className="wrap flex flex-col items-center gap-2 py-5 sm:flex-row sm:gap-8">
          <p className="shrink-0 text-xs font-semibold uppercase tracking-[0.2em] text-muted">{t.partners[lang]}</p>
          <div className="marquee relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]" aria-hidden="true">
            <div className="marquee-track">
              {[0, 1].map((k) => (
                <ul key={k} className="flex shrink-0 items-center gap-14 pr-14">
                  {[dahampaslaLogo, ymbaLogo, dahampaslaLogo, ymbaLogo, dahampaslaLogo, ymbaLogo].map((logo, i) => (
                    <li key={i} className="flex shrink-0 items-center justify-center">
                      <Image src={logo} alt="" sizes="176px" className="h-14 w-44 object-contain opacity-80 transition-opacity hover:opacity-100" />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ───────── 01 · Pillars ───────── */}
      <PillarsSection lang={lang} />

      {/* ───────── 02 · Blog ───────── */}
      <section className="section border-y border-line bg-bg2" aria-labelledby="home-blog-title">
        <div className="wrap">
          <SectionHead
            n="02"
            kicker={t.kickers.blog[lang]}
            id="home-blog-title"
            title={t.blogPreviewTitle[lang]}
            text={t.blogPreviewIntro[lang]}
            action={<Link href={href(lang, "/blog")} className="btn btn-ghost shrink-0 self-start lg:self-end">{t.allPosts[lang]} <Icon name="arrowUpRight" size={18} /></Link>}
          />
          <div className="mt-10">
            <BlogExplorer lang={lang} posts={blogCards} limit={3} />
          </div>
        </div>
      </section>

      {/* ───────── Statement ───────── */}
      <section className="relative overflow-hidden py-20 sm:py-28">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(50% 70% at 30% 50%, var(--glow), transparent 75%)" }} />
        <div className="wrap relative">
          <Reveal>
            <figure className="relative overflow-hidden rounded-5xl border border-line bg-card px-7 py-10 shadow-sm sm:px-12 sm:py-14 lg:px-16">
              {/* ornaments: gold rule, oversized quote mark, faint wheel */}
              <span aria-hidden="true" className="absolute inset-y-10 left-0 w-1 rounded-r-full bg-gradient-to-b from-lamp2 via-lamp to-vihara sm:inset-y-14" />
              <span aria-hidden="true" className="pointer-events-none absolute -top-10 left-4 select-none font-serif text-[11rem] leading-none text-lamp/10 sm:left-8 sm:text-[14rem]">&ldquo;</span>
              <Wheel className="spin-slow pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 text-lamp opacity-[0.06]" />

              <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_18rem] lg:gap-14">
                <div>
                  <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-lamp">
                    <span aria-hidden="true" className="h-px w-8 bg-lamp/60" />
                    {t.quoteLead[lang]}
                  </p>
                  <blockquote className="display mt-6 text-[1.75rem] !leading-[1.2] min-[400px]:text-3xl sm:text-4xl xl:text-5xl">
                    <p>{t.quote[lang]}</p>
                  </blockquote>
                  <figcaption className="mt-8 flex items-center gap-3">
                    <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-lamp2 to-lamp p-2 text-vihara shadow-md shadow-lamp/20">
                      <Wheel className="h-full w-full" />
                    </span>
                    <span className="min-w-0 leading-tight">
                      <span className="block font-semibold">YMBA FutureGen</span>
                      <cite className="block text-sm not-italic text-muted">{featured.title[lang]}</cite>
                    </span>
                  </figcaption>
                </div>

                {/* the event this statement belongs to */}
                <div className="surface relative overflow-hidden rounded-4xl p-5 sm:p-6">
                  <span aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-lamp2 to-lamp" />
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-lamp">{isPast ? t.recentEvent[lang] : t.nextEvent[lang]}</p>
                  <ul className="mt-4 grid gap-3 text-sm">
                    <li className="flex items-start gap-3">
                      <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-lamp/15 text-lamp"><Icon name="calendar" size={16} /></span>
                      <span className="pt-1.5 font-medium">{formatDate(featured.date, lang)}</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-lamp/15 text-lamp"><Icon name="pin" size={16} /></span>
                      <span className="pt-1.5 text-muted">{featured.venue[lang]}</span>
                    </li>
                  </ul>
                  <Link href={href(lang, `/events/${featured.slug}`)} className="btn btn-lamp group mt-6 w-full">
                    {t.quoteCta[lang]}
                    <Icon name="arrowRight" size={18} className="transition-transform motion-safe:group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* ───────── 03 · Academy shelf ───────── */}
      <section className="section border-y border-line bg-bg2">
        <div className="wrap">
          <SectionHead
            n="03"
            kicker={t.kickers.academy[lang]}
            title={ui.academy.title[lang]}
            text={t.academyText[lang]}
            action={<Link href={href(lang, "/academy")} className="btn btn-ghost shrink-0 self-start lg:self-end">{t.academyCta[lang]} <Icon name="arrowRight" size={18} /></Link>}
          />
        </div>
        <div className="snap-row wrap mt-12 flex gap-6 overflow-x-auto pb-6 pl-1 pt-2 [mask-image:linear-gradient(to_right,black_85%,transparent)]">
          {courses.map((c) => (
            <Link key={c.id} href={href(lang, "/academy")} className="w-40 shrink-0 transition-transform duration-300 hover:-translate-y-2 sm:w-48">
              <Book seed={c.seed} title={c.title[lang]} badge={c.kind === "pdf" ? "PDF" : undefined} />
            </Link>
          ))}
        </div>
      </section>

      {/* ───────── 04 · Software ───────── */}
      <section className="section">
        <div className="wrap grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHead n="04" kicker={t.kickers.software[lang]} title={t.softwareTitle[lang]} text={t.softwareText[lang]} />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {ui.software.features.slice(0, 4).map((f) => (
                <li key={f.title.en} className="flex items-center gap-3 rounded-2xl border border-line bg-card px-4 py-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-lamp/15 text-lamp"><Icon name={f.icon} size={18} /></span>
                  <span className="text-sm font-semibold">{f.title[lang]}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={siteConfig.appUrl} className="btn btn-ink" target="_blank" rel="noopener noreferrer">
                <Icon name="smartphone" size={18} />
                {t.getApp[lang]}
              </a>
              <Link href={href(lang, "/software")} className="btn btn-ghost">{t.seeFeatures[lang]}</Link>
            </div>
          </div>
          <Reveal>
            <DeviceMockup lang={lang} />
          </Reveal>
        </div>
      </section>

      {/* ───────── 05 · Leadership ───────── */}
      <section className="section border-y border-line bg-bg2">
        <div className="wrap">
          <SectionHead n="05" kicker={t.kickers.leaders[lang]} title={t.leadersTitle[lang]} text={t.leadersText[lang]} center />
          <div className="mt-14">
            <Leaders lang={lang} />
          </div>
        </div>
      </section>

      {/* ───────── Join ───────── */}
      <section className="section">
        <div className="wrap">
          <Reveal>
            <div className="grain relative isolate overflow-hidden rounded-5xl bg-vihara px-7 py-12 text-white sm:px-14 sm:py-16">
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-lamp2 to-transparent" />
              <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-lamp/25 blur-3xl" />
              <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 right-1/4 h-72 w-72 rounded-full bg-lamp/15 blur-3xl" />

              <Wheel className="spin-slow pointer-events-none absolute -bottom-28 -left-28 h-80 w-80 text-lamp2 opacity-[0.07]" />

              <div className="relative grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
                <div>
                  <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-lamp2">
                    <span aria-hidden="true" className="h-px w-8 bg-lamp2/60" />{t.ctaKicker[lang]}
                  </p>
                  <h2 className="display mt-5 text-3xl leading-tight min-[400px]:text-4xl sm:text-5xl xl:text-6xl">{t.ctaTitle[lang]}</h2>
                  <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/75">{t.ctaText[lang]}</p>

                  {/* why it's easy */}
                  <ul className="mt-7 grid gap-2.5 sm:grid-cols-3 sm:gap-3">
                    {ui.contact.join.trust.map((item) => (
                      <li key={item.en} className="flex items-center gap-2.5 rounded-2xl border border-white/15 bg-white/[0.06] px-3 py-2.5 text-sm font-medium text-white/90 backdrop-blur">
                        <span aria-hidden="true" className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gradient-to-br from-lamp2 to-lamp text-[#1b0f02]">
                          <Icon name="check" size={13} />
                        </span>
                        {item[lang]}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link href={href(lang, "/join")} className="btn btn-lamp group">
                      {t.ctaButton[lang]}
                      <Icon name="arrowRight" size={18} className="transition-transform motion-safe:group-hover:translate-x-1" />
                    </Link>
                    <Link href={href(lang, "/community")} className="btn border border-white/25 bg-white/10 text-white backdrop-blur hover:bg-white/20">
                      <Icon name="users" size={18} /> {ui.nav.community[lang]}
                    </Link>
                  </div>

                  {/* the people behind it */}
                  <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/10 pt-6">
                    <div className="flex -space-x-3">
                      {leadership.filter((m) => m.image).slice(0, 5).map((m) => (
                        <span key={m.id} className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-vihara bg-white/10 ring-1 ring-lamp2/40">
                          <Image src={m.image!} alt={m.name[lang]} fill sizes="40px" style={portrait(m).img} className="object-cover" />
                        </span>
                      ))}
                    </div>
                    <p className="text-sm text-white/70">{t.ctaPeople[lang]}</p>
                  </div>
                </div>

                {/* a stylised digital membership card */}
                <div aria-hidden="true" className="relative mx-auto hidden w-full max-w-[24rem] py-8 sm:block">
                  <div className="absolute inset-x-6 inset-y-8 rotate-6 rounded-4xl bg-gradient-to-br from-lamp2/60 to-lamp/30 blur-[1px]" />
                  <div className="float-y relative -rotate-3 overflow-hidden rounded-4xl border border-white/20 bg-gradient-to-br from-white/[0.16] to-white/[0.04] p-6 shadow-2xl backdrop-blur-md">
                    <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-lamp2/25 blur-2xl" />
                    <Wheel className="pointer-events-none absolute -bottom-12 -right-12 h-48 w-48 text-lamp2 opacity-15" />

                    <div className="relative flex items-center justify-between gap-3">
                      <span className="flex items-center gap-2.5">
                        <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-lamp2 to-lamp p-1.5 text-vihara"><Wheel className="h-full w-full" /></span>
                        <span className="text-sm font-bold leading-tight">YMBA<br /><span className="text-lamp2">FutureGen</span></span>
                      </span>
                      <span className="rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-white/80">{t.ctaCard.label[lang]}</span>
                    </div>

                    {/* chip */}
                    <div className="relative mt-8 grid h-9 w-12 grid-cols-3 gap-px overflow-hidden rounded-lg bg-[#1b0f02]/25 p-px">
                      {Array.from({ length: 6 }, (_, k) => <span key={k} className="bg-gradient-to-br from-lamp2 to-lamp" />)}
                    </div>

                    <div className="relative mt-6">
                      <p className="text-xl font-semibold tracking-wide">{t.ctaCard.name[lang]}</p>
                      <p className="mt-0.5 text-sm text-lamp2">{t.ctaCard.role[lang]}</p>
                    </div>

                    <div className="relative mt-6 flex items-end justify-between gap-3 border-t border-white/15 pt-4">
                      <span className="font-mono text-sm tracking-[0.25em] text-white/60">FG · ••••</span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-lamp2/15 px-2.5 py-1 text-xs font-semibold text-lamp2">
                        <span className="h-1.5 w-1.5 motion-safe:animate-pulse rounded-full bg-lamp2" />{t.ctaCard.status[lang]}
                      </span>
                    </div>
                  </div>

                  {/* floating "two minutes" badge */}
                  <span className="absolute -left-2 bottom-2 inline-flex items-center gap-2 rounded-2xl bg-card px-3.5 py-2.5 text-sm font-semibold text-fg shadow-xl">
                    <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-lamp2 to-lamp text-[#1b0f02]"><Icon name="clock" size={16} /></span>
                    {ui.contact.join.trust[0][lang]}
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
