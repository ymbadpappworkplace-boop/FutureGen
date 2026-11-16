import type { Metadata } from "next";
import Link from "next/link";
import { ui } from "@/lib/content";
import { getLang, href } from "@/lib/i18n";
import { Icon } from "@/components/Icon";
import { LampHero } from "@/components/LampHero";
import { Leaders } from "@/components/Leaders";
import { Lit } from "@/components/Lit";
import { Reveal } from "@/components/Reveal";
import { Wheel } from "@/components/Logo";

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
      <LampHero className="pb-14 pt-28 sm:pb-20 sm:pt-36">
        <Wheel className="spin-slow pointer-events-none absolute -right-52 -top-32 -z-10 h-[42rem] w-[42rem] text-lamp opacity-[0.12]" />
        <div className="wrap relative">
          <div className="hero-in max-w-3xl">
            <p className="chip">
              <Icon name="sparkles" size={14} className="text-lamp" />
              {t.founded[lang]}
            </p>
            <h1 className="display mt-6 text-[clamp(2.6rem,7vw,5.5rem)]">
              {t.title[lang]}
              <span className="text-gradient">.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted sm:text-xl">{t.intro[lang]}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#journey" className="btn btn-lamp">
                {t.journeyCta[lang]}
                <Icon name="arrowRight" size={16} />
              </a>
              <Link href={href(lang, "/academy")} className="btn btn-ghost">
                {t.ctaAcademy[lang]}
              </Link>
            </div>
          </div>
        </div>
      </LampHero>

      {/* ───────── Numbers ───────── */}
      <section className="wrap">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-5xl border border-line bg-line md:grid-cols-4">
          {t.stats.map((s, i) => (
            <div key={i} className="bg-card px-5 py-7 text-center sm:px-6 sm:py-8">
              <dt className="display text-3xl sm:text-4xl">
                <span className="text-gradient">{s.value}</span>
              </dt>
              <dd className="mt-2 text-[0.7rem] font-semibold uppercase leading-snug tracking-[0.14em] text-muted">
                {s.label[lang]}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ───────── Word marquee ───────── */}
      <div className="marquee mt-12 flex h-16 items-center overflow-hidden border-y border-line" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((k) => (
            <ul key={k} className="flex min-w-[100vw] shrink-0 items-center justify-around gap-8 pr-8">
              {[...ui.home.words, ...ui.home.words, ...ui.home.words].map((w, i) => (
                <li key={i} className="flex shrink-0 items-center gap-8">
                  <span className="text-lg font-semibold text-muted">{w[lang]}</span>
                  <Wheel className="h-4 w-4 text-lamp/60" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* ───────── Chapter one — the founding ───────── */}
      <section className="section" id="journey">
        <div className="wrap">
          <Reveal>
            <div className="grain relative overflow-hidden rounded-5xl bg-gradient-to-br from-[#5c0f14] via-[#490b10] to-[#260508] p-8 text-white sm:p-14">
              <Wheel className="spin-slow pointer-events-none absolute -right-28 -top-28 h-96 w-96 text-lamp opacity-[0.13]" />
              <span aria-hidden="true" className="pointer-events-none absolute -left-2 -top-12 font-serif text-[11rem] leading-none text-lamp/10">&ldquo;</span>
              <p className="relative text-xs font-semibold uppercase tracking-[0.22em] text-lamp2">{t.chapterLabel[lang]}</p>
              <p className="display relative mt-4 max-w-4xl text-2xl sm:text-4xl">{t.storyLead[lang]}</p>
              <p className="relative mt-6 max-w-2xl text-white/80">{t.storyText[lang]}</p>
              <div className="relative mt-8 flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/10">
                  <Icon name="sparkles" size={18} className="text-lamp2" />
                </span>
                <span className="display text-3xl text-lamp2">2023</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────── The journey ───────── */}
      <section className="section pt-0">
        <div className="wrap">
          <div className="max-w-3xl">
            <h2 className="display text-3xl sm:text-4xl">{t.timelineTitle[lang]}</h2>
            <p className="mt-3 text-muted">{t.timelineIntro[lang]}</p>
          </div>

          <ol className="relative mt-12 grid gap-6 lg:gap-8">
            <span aria-hidden="true" className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-line lg:block" />
            {t.chapters.map((c, i) => {
              const left = i % 2 === 0;
              return (
                <li
                  key={i}
                  className="relative grid grid-cols-[2.25rem_1fr] gap-4 sm:grid-cols-[2.75rem_1fr] sm:gap-6 lg:grid-cols-[1fr_4rem_1fr] lg:items-center lg:gap-0"
                >
                  {i < t.chapters.length - 1 && (
                    <span aria-hidden="true" className="absolute left-[1.125rem] top-10 h-[calc(100%+1.5rem)] w-px bg-line sm:left-[1.375rem] lg:hidden" />
                  )}
                  <span className="relative z-10 mt-1 grid h-9 w-9 place-items-center rounded-full border border-line bg-bg text-lamp sm:h-11 sm:w-11 lg:col-start-2 lg:row-start-1 lg:mx-auto lg:mt-0">
                    <Icon name={c.icon} size={18} />
                  </span>
                  <div className={`lg:row-start-1 ${left ? "lg:col-start-1 lg:pr-10" : "lg:col-start-3 lg:pl-10"}`}>
                    <Reveal delay={i * 60}>
                      <Lit className="surface rounded-4xl p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-8">
                        <div className="flex items-center justify-between gap-3">
                          <span className="chip">{c.year[lang]}</span>
                          <span className="text-xs font-semibold tracking-[0.14em] text-muted">{String(i + 1).padStart(2, "0")}</span>
                        </div>
                        <h3 className="title mt-3 text-2xl">{c.title[lang]}</h3>
                        <p className="mt-2 text-muted">{c.text[lang]}</p>
                      </Lit>
                    </Reveal>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* ───────── Who we build for ───────── */}
      <section className="section pt-0">
        <div className="wrap">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="display text-3xl sm:text-4xl">{t.audienceTitle[lang]}</h2>
            <p className="max-w-xl text-muted">{t.audienceIntro[lang]}</p>
          </div>

          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {t.audiences.map((a, i) => (
              <li key={i}>
                <Reveal delay={i * 90} className="h-full">
                  <Lit className="surface h-full rounded-4xl p-7 transition-transform duration-300 hover:-translate-y-1.5">
                    <div className="flex items-start justify-between gap-3">
                      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-lamp/30 to-lamp/5 text-lamp">
                        <Icon name={a.icon} />
                      </span>
                      <span className="text-xs font-semibold tracking-[0.14em] text-muted">0{i + 1}</span>
                    </div>
                    <h3 className="title mt-5 text-xl">{a.title[lang]}</h3>
                    <p className="mt-2 text-muted">{a.text[lang]}</p>
                  </Lit>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────── One platform ───────── */}
      <section className="section pt-0">
        <div className="wrap">
          <Reveal>
            <div className="grain relative overflow-hidden rounded-5xl border border-line bg-gradient-to-br from-lamp/15 via-card to-card p-8 sm:p-12">
              <Wheel className="spin-slow pointer-events-none absolute -bottom-28 -right-28 h-96 w-96 text-lamp opacity-10" />
              <h2 className="display relative max-w-3xl text-3xl sm:text-4xl">{t.platformTitle[lang]}</h2>
              <p className="relative mt-4 max-w-2xl text-lg text-muted">{t.platformText[lang]}</p>
              <ul className="relative mt-6 flex flex-wrap gap-2">
                {t.platformPills.map((p, i) => (
                  <li key={i} className="chip">
                    <Icon name="check" size={14} className="text-lamp" />
                    {p[lang]}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────── Mission and vision ───────── */}
      <section className="wrap grid gap-4 md:grid-cols-2">
        <div className="grain relative overflow-hidden rounded-5xl bg-vihara p-8 text-white sm:p-10">
          <Wheel className="pointer-events-none absolute -right-14 -top-14 h-56 w-56 text-lamp opacity-20" />
          <h2 className="relative font-semibold text-lamp2">{t.mission[lang]}</h2>
          <p className="display relative mt-3 text-2xl sm:text-3xl">{t.missionText[lang]}</p>
        </div>
        <div className="surface relative overflow-hidden rounded-5xl p-8 sm:p-10">
          <span aria-hidden="true" className="pointer-events-none absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-lamp/10 blur-2xl" />
          <h2 className="relative font-semibold text-lamp">{t.vision[lang]}</h2>
          <p className="display relative mt-3 text-2xl sm:text-3xl">{t.visionText[lang]}</p>
        </div>
      </section>

      {/* ───────── Values ───────── */}
      <section className="section">
        <div className="wrap">
          <h2 className="display text-3xl sm:text-4xl">{t.valuesTitle[lang]}</h2>
          <ul className="mt-8 grid border-t border-line md:grid-cols-3">
            {t.values.map((v, i) => (
              <li key={i} className="group border-b border-line py-8 transition-colors hover:border-lamp/40 md:pr-8">
                <span className="display text-3xl text-lamp/40 transition-colors group-hover:text-lamp">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="title mt-3 text-2xl">{v.title[lang]}</h3>
                <p className="mt-2 text-muted">{v.text[lang]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────── Leadership ───────── */}
      <section className="pb-12">
        <div className="wrap">
          <h2 className="display text-3xl sm:text-4xl">{ui.home.leadersTitle[lang]}</h2>
          <div className="mt-10"><Leaders lang={lang} /></div>
        </div>
      </section>

      {/* ───────── Motto ───────── */}
      <section className="section pt-0">
        <div className="wrap">
          <Reveal>
            <blockquote className="mx-auto max-w-3xl text-center">
              <Wheel className="mx-auto h-9 w-9 text-lamp" />
              <p className="display mt-5 text-2xl sm:text-3xl">&ldquo;{ui.site.slogan[lang]}&rdquo;</p>
            </blockquote>
          </Reveal>
        </div>
      </section>

      {/* ───────── Closing call ───────── */}
      <section className="pb-16">
        <div className="wrap">
          <div className="grain relative overflow-hidden rounded-5xl bg-gradient-to-br from-[#5c0f14] via-[#42090e] to-[#1d0507] px-6 py-16 text-center text-white sm:px-10 sm:py-24">
            <Wheel className="spin-slow pointer-events-none absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 text-lamp opacity-10" />
            <p className="relative text-xs font-semibold uppercase tracking-[0.22em] text-lamp2">{t.closingLabel[lang]}</p>
            <h2 className="display relative mx-auto mt-5 max-w-4xl text-[clamp(2rem,5vw,4rem)]">{t.closingTitle[lang]}</h2>
            <p className="relative mx-auto mt-5 max-w-2xl text-white/80">{t.closingText[lang]}</p>
            <div className="relative mt-8 flex flex-wrap justify-center gap-3">
              <Link href={href(lang, "/academy")} className="btn btn-lamp">
                {t.ctaAcademy[lang]}
                <Icon name="arrowRight" size={16} />
              </Link>
              <Link href={href(lang, "/join")} className="btn border border-white/30 bg-white/10 text-white">
                {t.ctaJoin[lang]}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
