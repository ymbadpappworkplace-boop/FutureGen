import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ui } from "@/lib/content";
import { getLang, href } from "@/lib/i18n";
import { siteConfig } from "@/lib/site";
import { Icon } from "@/components/Icon";
import { Wheel } from "@/components/Logo";
import { Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/SectionHead";
import { DeviceMockup } from "@/components/DeviceMockup";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = await getLang(params);
  return { title: `DSMS — ${ui.software.subtitle[lang]}`, description: ui.software.intro[lang] };
}

export default async function SoftwarePage({ params }: { params: Promise<{ lang: string }> }) {
  const lang = await getLang(params);
  const t = ui.software;
  const openApp = { href: siteConfig.appUrl, target: "_blank", rel: "noopener noreferrer" } as const;

  return (
    <>
      {/* Hero */}
      <header className="relative overflow-hidden pb-14 pt-32 sm:pb-20 sm:pt-40">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[520px]" style={{ background: "radial-gradient(55% 75% at 70% 0%, var(--glow), transparent 72%)" }} />
        <Wheel className="spin-slow pointer-events-none absolute -left-24 top-24 h-80 w-80 text-lamp opacity-[0.06]" />
        <div className="wrap relative grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <span className="chip inline-flex items-center gap-2"><Icon name="sparkles" size={16} className="text-lamp" />{t.eyebrow[lang]}</span>
            <h1 className="display mt-6 text-[3rem] sm:text-7xl">
              <span className="text-gradient">{t.title[lang]}</span>
              <span className="mt-2 block text-[clamp(1.25rem,4.2vw,2rem)] font-semibold leading-snug text-fg">{t.subtitle[lang]}</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted sm:text-xl">{t.intro[lang]}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a {...openApp} className="btn btn-lamp group">
                <Icon name="smartphone" size={18} />
                {ui.home.getApp[lang]}
                <Icon name="arrowUpRight" size={16} className="transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
              </a>
              <Link href={href(lang, "/contact")} className="btn btn-ghost"><Icon name="mail" size={18} /> {ui.nav.contact[lang]}</Link>
            </div>

            {/* who it's made for */}
            <div className="mt-10 flex flex-wrap items-center gap-2.5">
              <span className="mr-1 text-sm font-semibold uppercase tracking-[0.14em] text-muted">{t.madeFor[lang]}</span>
              {t.audiences.map((a) => (
                <span key={a.title.en} className="surface inline-flex min-h-10 items-center gap-2 rounded-full px-3.5 text-sm font-semibold">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-gradient-to-br from-lamp2 to-lamp text-[#1b0f02]"><Icon name={a.icon} size={13} /></span>
                  {a.title[lang]}
                </span>
              ))}
            </div>
          </div>

          <Reveal className="relative">
            <DeviceMockup lang={lang} />
            {/* floating status badge */}
            <span aria-hidden="true" className="float-y glass absolute -left-2 top-1/3 hidden items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-sm font-semibold shadow-xl sm:inline-flex">
              <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-lamp2 to-lamp text-[#1b0f02]"><Icon name="check" size={16} /></span>
              {t.mock.attendance[lang]}
            </span>
          </Reveal>
        </div>
      </header>

      {/* 01 · Features */}
      <section className="section border-y border-line bg-bg2">
        <div className="wrap">
          <SectionHead n="01" kicker={t.kickers.features[lang]} title={t.featuresTitle[lang]} text={t.featuresText[lang]} />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {t.features.map((f, i) => (
              <li key={i}>
                <Reveal delay={(i % 3) * 120} className="h-full">
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-4xl border border-line bg-card p-2.5 transition-all duration-300 hover:-translate-y-1 hover:border-lamp/40 hover:shadow-xl">
                    {/* photo header */}
                    <div className="relative aspect-[16/10] overflow-hidden rounded-[1.6rem] bg-bg2">
                      <Image
                        src={f.image}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
                        style={{ objectPosition: f.focus }}
                      />
                      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 to-black/10" />
                      <span aria-hidden="true" className="absolute right-3 top-3 rounded-full bg-black/40 px-3 py-1 text-xs font-semibold tabular-nums text-white backdrop-blur-md">
                        0{i + 1}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col px-4 pb-5 sm:px-5">
                      <span className="relative -mt-7 grid h-14 w-14 place-items-center rounded-3xl border-4 border-card bg-gradient-to-br from-lamp2 to-lamp text-[#1b0f02] shadow-lg shadow-lamp/20 transition-transform duration-300 motion-safe:group-hover:-rotate-6">
                        <Icon name={f.icon} size={22} />
                      </span>
                      <h3 className="title mt-4 text-xl sm:text-2xl">{f.title[lang]}</h3>
                      <p className="mt-2 leading-relaxed text-muted">{f.text[lang]}</p>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 02 · Who it's for */}
      <section className="section">
        <div className="wrap">
          <SectionHead n="02" kicker={t.kickers.audiences[lang]} title={t.audiencesTitle[lang]} />
          {/* identical cards: 3 per row on lg, the last row centred */}
          <ul className="mt-12 flex flex-wrap justify-center gap-5">
            {t.audiences.map((a, i) => (
              <li key={a.title.en} className="w-full sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]">
                <Reveal delay={(i % 3) * 120} className="h-full">
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-4xl border border-line bg-card p-3 transition-all duration-300 hover:-translate-y-1 hover:border-lamp/40 hover:shadow-xl">
                    {/* photo: same 16:9 frame on every card */}
                    <div className="relative aspect-[16/9] overflow-hidden rounded-[1.4rem] bg-bg2">
                      <Image
                        src={a.image}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
                        style={{ objectPosition: a.focus }}
                      />
                      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                      <div aria-hidden="true" className="absolute inset-0 rounded-[1.4rem] ring-1 ring-inset ring-black/5 dark:ring-white/10" />
                      <span aria-hidden="true" className="absolute right-3 top-3 rounded-full bg-black/40 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-white backdrop-blur-md">
                        0{i + 1}
                      </span>
                    </div>
                    <div className="relative flex flex-1 flex-col px-3 pb-4 sm:px-4">
                      <span className="relative -mt-6 grid h-12 w-12 place-items-center rounded-2xl border-4 border-card bg-gradient-to-br from-lamp2 to-lamp text-[#1b0f02] shadow-md shadow-lamp/20 transition-transform duration-300 motion-safe:group-hover:-rotate-6">
                        <Icon name={a.icon} size={20} />
                      </span>
                      <h3 className="title mt-3 text-xl sm:text-2xl">{a.title[lang]}</h3>
                      <span aria-hidden="true" className="mt-2.5 h-0.5 w-8 rounded-full bg-gradient-to-r from-lamp2 to-lamp transition-all duration-500 group-hover:w-14" />
                      <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{a.text[lang]}</p>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 03 · Get started */}
      <section className="section border-y border-line bg-bg2">
        <div className="wrap">
          <SectionHead n="03" kicker={t.kickers.start[lang]} title={t.startTitle[lang]} center />
          <ol className="relative mt-12 grid gap-5 md:grid-cols-3">
            <li aria-hidden="true" className="absolute left-[17%] right-[17%] top-7 hidden border-t-2 border-dashed border-lamp/35 md:block" />
            {t.start.map((s, i) => (
              <li key={s.title.en} className="relative">
                <Reveal delay={i * 140} className="flex h-full flex-col items-center text-center">
                  <span className="relative grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-lamp2 to-lamp text-lg font-bold tabular-nums text-[#1b0f02] shadow-lg shadow-lamp/25 ring-8 ring-bg2">{i + 1}</span>
                  <h3 className="title mt-6 text-xl sm:text-2xl">{s.title[lang]}</h3>
                  <p className="mt-2 max-w-xs leading-relaxed text-muted">{s.text[lang]}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Closing band */}
      <section className="section">
        <div className="wrap">
          <Reveal>
            <div className="grain relative isolate overflow-hidden rounded-5xl bg-vihara px-7 py-12 text-white sm:px-12 sm:py-14 lg:px-16 lg:py-16">
              {/* ornaments */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-lamp2 to-transparent" />
              <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-lamp/25 blur-3xl" />
              <div aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 translate-x-1/3 translate-y-1/3 rounded-full bg-lamp2/20 blur-3xl" />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:radial-gradient(currentColor_1px,transparent_1px)] [background-size:22px_22px]" />
              <Wheel className="spin-slow pointer-events-none absolute -bottom-28 left-[38%] h-72 w-72 text-lamp2 opacity-[0.07]" />

              <div className="relative grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
                {/* copy + actions */}
                <div>
                  <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-lamp2">
                    <span aria-hidden="true" className="h-px w-8 bg-lamp2/60" />DSMS
                  </p>
                  <h2 className="display mt-4 text-3xl leading-tight min-[400px]:text-4xl sm:text-5xl">{t.ctaTitle[lang]}</h2>
                  <p className="mt-4 max-w-xl text-lg text-white/75">{t.ctaText[lang]}</p>

                  <ul className="mt-7 grid max-w-xl gap-x-6 gap-y-3 sm:grid-cols-2">
                    {t.features.slice(0, 4).map((f) => (
                      <li key={f.title.en} className="flex items-center gap-3 text-[0.95rem] font-medium text-white/90">
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-lamp2/15 text-lamp2 ring-1 ring-lamp2/30">
                          <Icon name="check" size={14} />
                        </span>
                        {f.title[lang]}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-9 flex flex-wrap gap-3">
                    <a {...openApp} className="btn btn-lamp group shadow-lg shadow-black/25">
                      <Icon name="smartphone" size={18} />
                      {ui.home.getApp[lang]}
                      <Icon name="arrowUpRight" size={16} className="transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
                    </a>
                    <Link href={href(lang, "/contact")} className="btn group border border-white/25 bg-white/10 text-white backdrop-blur hover:bg-white/20">
                      <Icon name="mail" size={18} /> {ui.nav.contact[lang]}
                      <Icon name="arrowRight" size={16} className="transition-transform motion-safe:group-hover:translate-x-1" />
                    </Link>
                  </div>

                  {/* who it serves */}
                  <div className="mt-9 flex flex-wrap items-center gap-4 border-t border-white/10 pt-6">
                    <div className="flex -space-x-2">
                      {t.audiences.map((a) => (
                        <span key={a.title.en} title={a.title[lang]} className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-lamp2 to-lamp text-[#1b0f02] ring-2 ring-vihara">
                          <Icon name={a.icon} size={15} />
                        </span>
                      ))}
                    </div>
                    <p className="text-sm text-white/70">
                      <span className="font-semibold text-white">{t.madeFor[lang]}</span>{" "}
                      {t.audiences.map((a) => a.title[lang]).join(" · ")}
                    </p>
                  </div>
                </div>

                {/* app preview (decorative) */}
                <div aria-hidden="true" className="relative mx-auto hidden w-full max-w-[19rem] sm:block lg:max-w-[20rem]">
                  <div className="absolute inset-8 rounded-full bg-lamp/40 blur-3xl" />
                  <div className="float-y relative">
                    <div className="relative rotate-[4deg] rounded-[2.6rem] border border-white/20 bg-white/10 p-2.5 shadow-2xl shadow-black/40 backdrop-blur-md">
                      <div className="overflow-hidden rounded-[2.1rem] bg-bg text-fg">
                        {/* status / app bar */}
                        <div className="flex items-center justify-between bg-vihara px-5 pb-4 pt-5 text-white">
                          <span className="flex items-center gap-2 text-sm font-bold">
                            <Wheel className="h-6 w-6 text-lamp2" /> DSMS
                          </span>
                          <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10"><Icon name="bell" size={15} /></span>
                        </div>
                        <div className="space-y-3 p-4">
                          {/* attendance */}
                          <div className="rounded-2xl border border-line bg-card p-3.5">
                            <div className="flex items-center justify-between text-xs font-semibold">
                              <span className="flex items-center gap-2"><Icon name="check" size={14} className="text-lamp" />{t.mock.attendance[lang]}</span>
                            </div>
                            <div className="mt-3 h-2 overflow-hidden rounded-full bg-bg2">
                              <div className="h-full w-[86%] rounded-full bg-gradient-to-r from-lamp2 to-lamp" />
                            </div>
                          </div>
                          {/* results chart */}
                          <div className="rounded-2xl border border-line bg-card p-3.5">
                            <span className="flex items-center gap-2 text-xs font-semibold"><Icon name="chart" size={14} className="text-lamp" />{t.mock.results[lang]}</span>
                            <div className="mt-3 flex h-16 items-end gap-1.5">
                              {[45, 70, 55, 85, 65, 95, 75].map((h, k) => (
                                <span key={k} className={`flex-1 rounded-t-md ${k === 5 ? "bg-lamp" : "bg-lamp/30"}`} style={{ height: `${h}%` }} />
                              ))}
                            </div>
                          </div>
                          {/* grades chips */}
                          <div className="rounded-2xl border border-line bg-card p-3.5">
                            <span className="flex items-center gap-2 text-xs font-semibold"><Icon name="cap" size={14} className="text-lamp" />{t.mock.grades[lang]}</span>
                            <div className="mt-3 flex gap-1.5">
                              {[1, 2, 3, 4, 5].map((g) => (
                                <span key={g} className={`grid h-7 flex-1 place-items-center rounded-lg text-[0.7rem] font-bold tabular-nums ${g === 3 ? "bg-fg text-bg" : "bg-bg2 text-muted"}`}>{g}</span>
                              ))}
                            </div>
                          </div>
                        </div>
                        <div className="mx-auto mb-3 h-1 w-24 rounded-full bg-fg/20" />
                      </div>
                    </div>

                    {/* floating badges */}
                    <span className="glass absolute -left-10 top-20 flex items-center gap-2.5 rounded-2xl px-3 py-2.5 text-sm font-semibold text-fg shadow-xl">
                      <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-lamp2 to-lamp text-[#1b0f02]"><Icon name="bell" size={15} /></span>
                      {t.mock.notice[lang]}
                    </span>
                    <span className="glass absolute -right-6 bottom-16 flex items-center gap-2.5 rounded-2xl px-3 py-2.5 text-sm font-semibold text-fg shadow-xl">
                      <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-lamp2 to-lamp text-[#1b0f02]"><Icon name="smartphone" size={15} /></span>
                      {t.features[5].title[lang]}
                    </span>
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
