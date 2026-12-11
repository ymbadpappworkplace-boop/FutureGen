import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import brandLogo from "../../../../public/YMBA FutureGen Yellow Ring Logo.png";
import dhammaPhoto from "../../../../public/dhamma education.jpg";
import { ui } from "@/lib/content";
import { getLang, href } from "@/lib/i18n";
import { Icon } from "@/components/Icon";
import { Leaders } from "@/components/Leaders";
import { Lit } from "@/components/Lit";
import { Reveal } from "@/components/Reveal";
import { Wheel } from "@/components/Logo";
import { SectionHead } from "@/components/SectionHead";

// Where the platform pills float around the emblem in the hero.
const orbit = [
  "left-0 top-[10%]",
  "right-0 top-[4%]",
  "-right-2 top-[50%]",
  "left-[2%] bottom-[16%]",
  "right-[14%] bottom-[2%]",
];

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = await getLang(params);
  return { title: ui.about.title[lang], description: ui.about.intro[lang] };
}

export default async function AboutPage({ params }: { params: Promise<{ lang: string }> }) {
  const lang = await getLang(params);
  const t = ui.about;

  return (
    <>
      {/* ───────── Hero ───────── */}
      <header className="relative overflow-hidden pb-16 pt-32 sm:pb-24 sm:pt-40">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[560px]" style={{ background: "radial-gradient(55% 75% at 70% 0%, var(--glow), transparent 72%)" }} />
        <Wheel className="spin-slow pointer-events-none absolute -left-28 top-24 h-80 w-80 text-lamp opacity-[0.06]" />
        <div className="wrap relative grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div className="hero-in">
            <p className="chip inline-flex items-center gap-2">
              <Icon name="sparkles" size={14} className="text-lamp" />
              {t.founded[lang]} · {t.bornAt[lang]}
            </p>
            <h1 className="display mt-6 text-[clamp(2.25rem,8vw,5.5rem)]">
              <span className="text-gradient">{t.title[lang]}</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted sm:text-xl">{t.intro[lang]}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#journey" className="btn btn-lamp group">
                {t.journeyCta[lang]}
                <Icon name="arrowRight" size={16} className="transition-transform motion-safe:group-hover:translate-x-1" />
              </a>
              <Link href={href(lang, "/academy")} className="btn btn-ghost">{t.ctaAcademy[lang]}</Link>
            </div>
            <dl className="mt-12 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4">
              {t.stats.map((s, i) => (
                <div key={i} className="surface relative overflow-hidden rounded-2xl px-4 py-3">
                  <span aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-lamp2 to-lamp" />
                  <dd className="text-2xl font-bold tabular-nums">{s.value}</dd>
                  <dt className="text-xs leading-snug text-muted sm:text-sm">{s.label[lang]}</dt>
                </div>
              ))}
            </dl>
          </div>

          {/* Emblem: the brand ring with the platform orbiting it */}
          <Reveal className="hidden sm:block">
            <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-md">
              <div className="absolute inset-[6%] rounded-full border border-dashed border-lamp/30" />
              <div className="absolute inset-[20%] rounded-full border border-line" />
              <div className="absolute inset-[30%] rounded-full bg-lamp/20 blur-3xl" />
              <Wheel className="spin-slow absolute inset-[12%] text-lamp opacity-[0.08]" />
              <div className="absolute inset-[30%] grid place-items-center rounded-full border border-lamp/30 bg-card p-5 shadow-2xl">
                <Image src={brandLogo} alt="" sizes="220px" priority className="h-full w-full object-contain" />
              </div>
              {t.platformPills.map((p, i) => (
                <span key={i} className={`glass float-y absolute ${orbit[i % orbit.length]} inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold shadow-lg`} style={{ animationDelay: `${i * -1.3}s` }}>
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-gradient-to-br from-lamp2 to-lamp text-[#1b0f02]"><Icon name="check" size={13} /></span>
                  {p[lang]}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </header>

      {/* ───────── Word strip ───────── */}
      <div className="border-y border-line bg-bg2" aria-hidden="true">
        <div className="marquee flex h-16 items-center overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="marquee-track">
            {[0, 1].map((k) => (
              <ul key={k} className="flex shrink-0 items-center gap-10 pr-10">
                {[...ui.home.words, ...ui.home.words].map((w, i) => (
                  <li key={i} className="flex shrink-0 items-center gap-10">
                    <span className="text-lg font-semibold text-muted">{w[lang]}</span>
                    <Wheel className="h-4 w-4 text-lamp/60" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>

      {/* ───────── 01 · The beginning ───────── */}
      <section className="section scroll-mt-20" id="journey">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <Reveal>
            <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-lamp">
              <span aria-hidden="true" className="h-px w-8 bg-lamp/60" />
              01 · {t.kickers.beginning[lang]}
            </p>
            <blockquote className="relative mt-6">
              <span aria-hidden="true" className="pointer-events-none absolute -left-3 -top-10 font-serif text-[8rem] leading-none text-lamp/15">&ldquo;</span>
              <p className="display relative text-2xl !leading-snug sm:text-4xl">{t.storyLead[lang]}</p>
            </blockquote>
          </Reveal>
          <Reveal delay={150}>
            <div className="relative overflow-hidden rounded-4xl border border-line bg-card p-8 shadow-xl sm:p-10">
              <Wheel className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 text-lamp opacity-[0.07]" />
              <p className="text-sm font-semibold text-muted">{t.storyLabel[lang]}</p>
              <p className="display mt-1 text-7xl sm:text-8xl"><span className="text-gradient">2023</span></p>
              <div aria-hidden="true" className="my-6 h-px bg-gradient-to-r from-lamp/60 to-transparent" />
              <p className="relative leading-relaxed text-muted">{t.storyText[lang]}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────── 02 · Milestones ───────── */}
      <section className="section border-y border-line bg-bg2">
        <div className="wrap">
          <SectionHead n="02" kicker={t.kickers.journey[lang]} title={t.timelineTitle[lang]} text={t.timelineIntro[lang]} center />

          <ol className="relative mt-16 grid gap-6 lg:gap-10">
            <span aria-hidden="true" className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-lamp via-lamp/40 to-transparent lg:block" />
            {t.chapters.map((c, i) => {
              const left = i % 2 === 0;
              return (
                <li key={i} className="relative grid grid-cols-[2.75rem_1fr] gap-4 sm:gap-6 lg:grid-cols-[1fr_5rem_1fr] lg:items-center lg:gap-0">
                  {i < t.chapters.length - 1 && (
                    <span aria-hidden="true" className="absolute left-[1.375rem] top-12 h-[calc(100%+1.5rem)] w-px bg-gradient-to-b from-lamp/50 to-line lg:hidden" />
                  )}
                  <span className="relative z-10 grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-lamp2 to-lamp text-[#1b0f02] shadow-lg shadow-lamp/30 ring-4 ring-bg2 lg:col-start-2 lg:row-start-1 lg:mx-auto lg:h-14 lg:w-14">
                    <Icon name={c.icon} size={20} />
                  </span>
                  <div className={`lg:row-start-1 ${left ? "lg:col-start-1 lg:pr-12" : "lg:col-start-3 lg:pl-12"}`}>
                    <Reveal delay={i * 60}>
                      <Lit className="group relative overflow-hidden rounded-4xl border border-line bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-lamp/40 hover:shadow-xl sm:p-8">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                          <span className="display text-[1.7rem] min-[400px]:text-3xl sm:text-4xl"><span className="text-gradient">{c.year[lang]}</span></span>
                          <span className="text-xs font-semibold tracking-[0.14em] text-muted">{String(i + 1).padStart(2, "0")} / {String(t.chapters.length).padStart(2, "0")}</span>
                        </div>
                        <h3 className="title mt-4 text-2xl">{c.title[lang]}</h3>
                        <p className="mt-2 leading-relaxed text-muted">{c.text[lang]}</p>
                        <div aria-hidden="true" className="mt-5 h-0.5 w-8 rounded-full bg-lamp/60 transition-all duration-500 group-hover:w-16 group-hover:bg-lamp" />
                      </Lit>
                    </Reveal>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* ───────── 03 · Who we build for ───────── */}
      <section className="section">
        <div className="wrap">
          <SectionHead n="03" kicker={t.kickers.audience[lang]} title={t.audienceTitle[lang]} text={t.audienceIntro[lang]} />
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {t.audiences.map((a, i) => (
              <li key={i}>
                <Reveal delay={i * 120} className="h-full">
                  <Lit className="group flex h-full flex-col rounded-4xl border border-line bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-lamp/40 hover:shadow-xl">
                    <div className="flex items-start justify-between">
                      <span className="grid h-14 w-14 place-items-center rounded-3xl bg-gradient-to-br from-lamp2 to-lamp text-[#1b0f02] shadow-lg shadow-lamp/20"><Icon name={a.icon} size={26} /></span>
                      <span aria-hidden="true" className="text-5xl font-bold tabular-nums text-line">0{i + 1}</span>
                    </div>
                    <h3 className="title mt-7 text-2xl">{a.title[lang]}</h3>
                    <p className="mt-2 leading-relaxed text-muted">{a.text[lang]}</p>
                  </Lit>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────── 04 · Purpose: mission, vision, platform ───────── */}
      <section className="section border-y border-line bg-bg2">
        <div className="wrap">
          <SectionHead n="04" kicker={t.kickers.purpose[lang]} title={t.platformTitle[lang]} text={t.platformText[lang]} />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {[
              { label: t.mission[lang], text: t.missionText[lang], icon: "heart" as const },
              { label: t.vision[lang], text: t.visionText[lang], icon: "globe" as const },
            ].map((card, i) => (
              <Reveal key={i} delay={i * 120} className="h-full">
                <div className="h-full rounded-4xl bg-gradient-to-br from-lamp/60 via-line to-line p-px">
                  <div className="relative h-full overflow-hidden rounded-[calc(2rem-1px)] bg-card p-8 sm:p-10">
                    <Wheel className="pointer-events-none absolute -right-14 -top-14 h-48 w-48 text-lamp opacity-[0.07]" />
                    <p className="flex items-center gap-3 font-semibold text-lamp">
                      <span className="grid h-10 w-10 place-items-center rounded-2xl bg-lamp/15"><Icon name={card.icon} size={20} /></span>
                      {card.label}
                    </p>
                    <p className="display relative mt-6 text-2xl !leading-snug sm:text-3xl">{card.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <ul className="mt-5 grid gap-3 min-[400px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
            {t.platformPills.map((p, i) => (
              <li key={i} className="flex items-center gap-3 rounded-2xl border border-line bg-card px-4 py-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-lamp/15 text-lamp"><Icon name="check" size={16} /></span>
                <span className="text-sm font-semibold">{p[lang]}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────── 05 · Values ───────── */}
      <section className="section">
        <div className="wrap">
          <SectionHead n="05" kicker={t.kickers.values[lang]} title={t.valuesTitle[lang]} />
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {t.values.map((v, i) => (
              <li key={i}>
                <Reveal delay={i * 120} className="h-full">
                  <div className="group relative h-full overflow-hidden rounded-4xl border border-line bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-lamp/40 hover:shadow-xl lg:p-8">
                    <Wheel className="pointer-events-none absolute -bottom-12 -right-12 h-40 w-40 text-lamp opacity-[0.06] transition-opacity duration-500 group-hover:opacity-[0.14]" />
                    <span className="display text-6xl"><span className="text-gradient">{String(i + 1).padStart(2, "0")}</span></span>
                    <h3 className="title mt-6 text-2xl lg:text-3xl">{v.title[lang]}</h3>
                    <p className="mt-3 leading-relaxed text-muted">{v.text[lang]}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────── 06 · Leadership ───────── */}
      <section className="section border-y border-line bg-bg2">
        <div className="wrap">
          <SectionHead n="06" kicker={t.kickers.leaders[lang]} title={ui.home.leadersTitle[lang]} text={t.leadersText[lang]} center />
          <div className="mt-14"><Leaders lang={lang} /></div>
        </div>
      </section>

      {/* ───────── Closing band with motto ───────── */}
      <section className="section">
        <div className="wrap">
          <Reveal>
            <div className="relative isolate overflow-hidden rounded-5xl bg-vihara px-6 py-16 text-center text-white sm:px-10 sm:py-24">
              <Image src={dhammaPhoto} alt="" fill placeholder="blur" sizes="(min-width: 1280px) 74rem, 100vw" className="-z-10 object-cover object-center" />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-black/60 via-black/50 to-vihara/90" />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10" style={{ background: "radial-gradient(60% 55% at 50% 50%, rgba(0,0,0,0.35), transparent 75%)" }} />
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-lamp2 to-transparent" />
              <Wheel className="relative mx-auto h-10 w-10 text-lamp2" />
              <p className="relative mx-auto mt-4 max-w-2xl text-lg font-medium italic text-white/80">&ldquo;{ui.site.slogan[lang]}&rdquo;</p>
              <p className="relative mt-10 text-xs font-semibold uppercase tracking-[0.22em] text-lamp2">{t.closingLabel[lang]}</p>
              <h2 className="display relative mx-auto mt-5 max-w-4xl text-[clamp(2rem,5vw,4rem)]">{t.closingTitle[lang]}</h2>
              <p className="relative mx-auto mt-5 max-w-2xl text-white/75">{t.closingText[lang]}</p>
              <div className="relative mt-9 flex flex-wrap justify-center gap-3">
                <Link href={href(lang, "/academy")} className="btn btn-lamp group">
                  {t.ctaAcademy[lang]}
                  <Icon name="arrowRight" size={16} className="transition-transform motion-safe:group-hover:translate-x-1" />
                </Link>
                <Link href={href(lang, "/join")} className="btn border border-white/25 bg-white/10 text-white backdrop-blur hover:bg-white/20">{t.ctaJoin[lang]}</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
