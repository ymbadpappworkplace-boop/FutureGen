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
            <p className="mt-6 max-w-xl text-lg text-muted sm:text-xl">{t.sub[lang]}</p>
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
      <section className="relative overflow-hidden py-24 sm:py-32">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(45% 60% at 50% 50%, var(--glow), transparent 75%)" }} />
        <Wheel className="spin-slow pointer-events-none absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 text-lamp opacity-[0.05]" />
        <Reveal className="wrap relative mx-auto max-w-4xl text-center">
          <p className="inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-lamp">
            <span aria-hidden="true" className="h-px w-8 bg-lamp/60" />
            {t.quoteLead[lang]}
            <span aria-hidden="true" className="h-px w-8 bg-lamp/60" />
          </p>
          <blockquote className="display mt-8 text-3xl !leading-[1.2] sm:text-5xl lg:text-6xl">
            <span aria-hidden="true" className="text-lamp">&ldquo;</span>
            <span className="text-gradient">{t.quote[lang]}</span>
            <span aria-hidden="true" className="text-lamp">&rdquo;</span>
          </blockquote>
          <Link href={href(lang, `/events/${featured.slug}`)} className="group mt-10 inline-flex min-h-10 items-center gap-2 font-semibold text-lamp">
            {t.quoteCta[lang]}
            <Icon name="arrowRight" size={18} className="transition-transform motion-safe:group-hover:translate-x-1" />
          </Link>
        </Reveal>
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

              <div className="relative grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
                <div>
                  <span aria-hidden="true" className="mb-7 grid h-14 w-14 place-items-center rounded-3xl bg-gradient-to-br from-lamp2 to-lamp text-[#1b0f02] shadow-lg ring-4 ring-white/10">
                    <Icon name="users" size={26} />
                  </span>
                  <h2 className="display text-3xl leading-tight min-[400px]:text-4xl sm:text-5xl xl:text-6xl">{t.ctaTitle[lang]}</h2>
                  <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/75">{t.ctaText[lang]}</p>
                  <div className="mt-9 flex flex-wrap gap-3">
                    <Link href={href(lang, "/join")} className="btn btn-lamp group">
                      {t.ctaButton[lang]}
                      <Icon name="arrowRight" size={18} className="transition-transform motion-safe:group-hover:translate-x-1" />
                    </Link>
                    <Link href={href(lang, "/community")} className="btn border border-white/25 bg-white/10 text-white backdrop-blur hover:bg-white/20">
                      {ui.nav.community[lang]}
                    </Link>
                  </div>
                </div>

                {/* community orbiting the wheel */}
                <div aria-hidden="true" className="relative mx-auto hidden aspect-square w-full max-w-[20rem] sm:block">
                  <div className="absolute inset-[6%] rounded-full border border-dashed border-lamp2/25" />
                  <div className="absolute inset-[24%] rounded-full border border-lamp2/20" />
                  <div className="spin-slow absolute inset-[6%]">
                    {[0, 72, 144, 216, 288].map((deg, i) => (
                      <span
                        key={deg}
                        className="absolute left-1/2 top-1/2 grid h-11 w-11 place-items-center rounded-full border border-white/25 bg-white/10 text-lamp2 shadow-lg backdrop-blur"
                        style={{ transform: `rotate(${deg}deg) translateY(-8.8rem) rotate(-${deg}deg) translate(-50%, -50%)` }}
                      >
                        <Icon name={i % 2 ? "user" : "heart"} size={18} />
                      </span>
                    ))}
                  </div>
                  <div className="absolute inset-[34%] grid place-items-center rounded-full bg-gradient-to-br from-lamp2 to-lamp p-4 text-vihara shadow-[0_0_0_10px_rgba(255,217,120,0.12),0_0_60px_rgba(243,165,29,0.45)]">
                    <Wheel className="spin-slow h-full w-full" />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
