import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { PinkamaProgramme } from "@/components/PinkamaProgramme";
import { HashDetails } from "@/components/HashDetails";
import { GlobeOrbit } from "@/components/GlobeOrbit";
import { Reveal } from "@/components/Reveal";
import { Cover } from "@/components/Cover";
import { Wheel } from "@/components/Logo";
import { events, ui, worldwideEvent, type EventItem } from "@/lib/content";
import { formatDate, formatTime, getLang, href, type Lang } from "@/lib/i18n";
import { Icon } from "@/components/Icon";
import { Countdown } from "@/components/Countdown";

export const revalidate = 3600;

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = await getLang(params);
  return { title: ui.events.title[lang], description: ui.events.intro[lang] };
}

const t = ui.events;

function EventCard({ event, lang, past = false }: { event: EventItem; lang: Lang; past?: boolean }) {
  return (
    <Link href={href(lang, `/events/${event.slug}`)} className="group surface flex h-full flex-col overflow-hidden rounded-[1.75rem] transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl">
      <Cover seed={event.seed} className={`${event.image ? "aspect-[16/10]" : "h-40"} p-5 sm:p-6 ${past ? "grayscale-[.65]" : ""}`}>
        {event.image && (
          <>
            <Image src={event.image} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/30" />
          </>
        )}
        <div className="relative flex items-start justify-between gap-4">
          <span className="rounded-full bg-black/25 px-3 py-1 text-xs font-semibold text-white backdrop-blur">{past ? t.badgePast[lang] : t.badgeUpcoming[lang]}</span>
          <span className="grid h-10 w-10 place-items-center rounded-full bg-white/25 backdrop-blur transition duration-300 group-hover:rotate-45 group-hover:bg-white group-hover:text-black"><Icon name="arrowUpRight" size={17} /></span>
        </div>
        <div className="absolute bottom-4 left-5 flex items-end gap-2 sm:left-6">
          <strong className="text-5xl font-bold leading-none tabular-nums">{formatDate(event.date, lang, { month: undefined, year: undefined })}</strong>
          <span className="pb-1 text-sm font-semibold uppercase tracking-wide opacity-80">{formatDate(event.date, lang, { day: undefined, month: "short" })}</span>
        </div>
      </Cover>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="title text-xl sm:text-2xl">{event.title[lang]}</h3>
        <p className="mt-3 line-clamp-3 text-muted">{event.summary[lang]}</p>
        <div className="mt-auto space-y-2 border-t border-line pt-5 text-sm">
          <p className="flex items-center gap-2"><Icon name="clock" size={16} className="text-lamp" />{formatTime(event.date, lang)}</p>
          <p className="flex items-start gap-2 text-muted"><Icon name="pin" size={16} className="mt-0.5 shrink-0 text-lamp" />{event.venue[lang]}</p>
        </div>
      </div>
    </Link>
  );
}

function SectionHeading({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[.14em] text-lamp"><span className="h-px w-8 bg-lamp" />{eyebrow}</p>
        <h2 className="display mt-3 text-3xl sm:text-5xl">{title}</h2>
      </div>
      {intro && <p className="max-w-md text-muted">{intro}</p>}
    </Reveal>
  );
}

/** One of the three big programme cards at the top of the page. */
function TrackCard({ link, number, art, title, text, cta, badge, dark = true }: { link: string; number: string; art: ReactNode; title: string; text: string; cta: string; badge?: ReactNode; dark?: boolean }) {
  const cls = `group relative flex h-full min-h-[27rem] flex-col justify-end overflow-hidden rounded-[2rem] p-7 shadow-[0_24px_50px_-30px_rgba(0,0,0,.6)] transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_34px_70px_-30px_rgba(0,0,0,.7)] sm:p-8 ${dark ? "text-white" : "text-[#3a1700]"}`;
  const body = (
    <>
      {art}
      <span className={`absolute left-7 top-7 text-sm font-bold tracking-[.2em] sm:left-8 ${dark ? "text-white/60" : "text-[#3a1700]/60"}`}>{number}</span>
      <div className="relative">
        {badge}
        <h3 className="title text-2xl sm:text-[1.75rem]">{title}</h3>
        <p className={`mt-3 leading-relaxed ${dark ? "text-white/75" : "text-[#3a1700]/75"}`}>{text}</p>
        <span className="mt-7 flex items-center justify-between gap-4 border-t pt-5 font-semibold" style={{ borderColor: dark ? "rgba(255,255,255,.2)" : "rgba(58,23,0,.2)" }}>
          {cta}
          <span className={`grid h-11 w-11 place-items-center rounded-full transition duration-300 group-hover:translate-x-1 ${dark ? "bg-white text-[#160b08]" : "bg-[#3a1700] text-white"}`}><Icon name={link.startsWith("#") ? "arrowRight" : "arrowUpRight"} size={18} /></span>
        </span>
      </div>
    </>
  );
  return link.startsWith("#") ? <a href={link} className={cls}>{body}</a> : <Link href={link} className={cls}>{body}</Link>;
}

const arahants = [0, 1, 2, 3];

export default async function EventsPage({ params }: { params: Promise<{ lang: string }> }) {
  const lang = await getLang(params);
  const now = Date.now();
  const isPast = (e: EventItem) => new Date(e.date).getTime() < now;
  const byDate = (a: EventItem, b: EventItem) => a.date.localeCompare(b.date);

  const district = events.filter((e) => e.programme === "district");
  const districtUpcoming = district.filter((e) => !isPast(e)).sort(byDate);
  const districtPast = district.filter(isPast).sort((a, b) => byDate(b, a));
  const puja = events.filter((e) => e.programme === "puja").sort(byDate);
  const mainPuja = puja.find((e) => !isPast(e)) ?? puja[puja.length - 1];

  const worldwideUpcoming = new Date(worldwideEvent.date).getTime() >= now;
  const worldwideHref = href(lang, "/events/worldwide");
  const cd = { d: t.cd.d[lang], h: t.cd.h[lang], m: t.cd.m[lang], s: t.cd.s[lang] };
  const wwDay = formatDate(worldwideEvent.date, lang, { month: undefined, year: undefined });
  const wwMonth = formatDate(worldwideEvent.date, lang, { day: undefined, year: undefined, month: "short" });

  return (
    <main className="pb-20">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#160b08] pb-16 pt-28 text-white sm:pb-24 sm:pt-36">
        <div className="absolute inset-0 opacity-45">
          <Image src="/pinkamacard.png" alt="" fill priority className="object-cover" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#160b08] via-[#160b08]/90 to-[#160b08]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#160b08] via-transparent to-[#160b08]/20" />
        </div>
        <Wheel className="pointer-events-none absolute -left-40 -top-40 h-[30rem] w-[30rem] text-lamp2/[.06] spin-slow" />
        <div className="wrap relative grid items-end gap-12 lg:grid-cols-[1.15fr_.85fr]">
          <div className="hero-in max-w-3xl">
            <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[.18em] text-lamp2"><span className="h-px w-10 bg-lamp2" />{t.eyebrow[lang]}</p>
            <h1 className="display mt-5 text-5xl sm:text-7xl">{t.title[lang]}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/72 sm:text-xl">{t.intro[lang]}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={worldwideHref} className="btn btn-lamp"><Icon name="video" size={17} />{t.tracks.worldwide.title[lang]}</Link>
              <a href="#maha-puja" className="btn border border-white/25 bg-white/10 text-white backdrop-blur hover:bg-white/20">{t.tracks.puja.cta[lang]}<Icon name="arrowRight" size={17} /></a>
            </div>
          </div>
          {worldwideUpcoming ? (
            <Link href={worldwideHref} className="hero-card glass group relative block overflow-hidden rounded-[2rem] border-white/15 bg-black/30 p-5 text-white backdrop-blur-xl transition hover:bg-black/40 sm:p-7">
              <GlobeOrbit className="pointer-events-none absolute -right-20 -top-24 w-72 opacity-60" />
              <div className="relative flex items-center justify-between gap-4">
                <p className="text-xs font-semibold uppercase tracking-[.14em] text-lamp2">{t.next[lang]}</p>
                <span className="inline-flex items-center gap-2 rounded-full bg-red-500/90 px-3 py-1 text-xs font-bold uppercase tracking-wide"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />Zoom</span>
              </div>
              <h2 className="title relative mt-4 text-2xl sm:text-3xl">{t.worldwide.title[lang]}</h2>
              <div className="relative mt-5 grid gap-2 text-sm text-white/80">
                <p className="flex items-center gap-2"><Icon name="calendar" size={17} className="text-lamp2" />{formatDate(worldwideEvent.date, lang, { weekday: "long" })}, {formatTime(worldwideEvent.date, lang)}</p>
                <p className="flex items-center gap-2"><Icon name="globe" size={17} className="text-lamp2" />{t.worldwide.platformValue[lang]}</p>
              </div>
              <div className="relative mt-6"><Countdown target={worldwideEvent.date} labels={cd} doneText={t.done[lang]} tone="dark" /></div>
            </Link>
          ) : mainPuja && (
            <a href="#maha-puja" className="hero-card glass block rounded-[2rem] border-white/15 bg-black/25 p-5 text-white backdrop-blur-xl sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[.14em] text-lamp2">{t.next[lang]}</p>
              <h2 className="title mt-4 text-2xl sm:text-3xl">{mainPuja.title[lang]}</h2>
              <div className="mt-5 grid gap-2 text-sm text-white/75">
                <p className="flex items-center gap-2"><Icon name="calendar" size={17} />{formatDate(mainPuja.date, lang, { weekday: "long" })}, {formatTime(mainPuja.date, lang)}</p>
                <p className="flex items-start gap-2"><Icon name="pin" size={17} className="mt-1 shrink-0" />{mainPuja.venue[lang]}</p>
              </div>
              <div className="mt-6"><Countdown target={mainPuja.date} labels={cd} doneText={t.done[lang]} tone="dark" /></div>
            </a>
          )}
        </div>
      </section>

      {/* Programme hub: the three sections */}
      <section className="wrap section">
        <SectionHeading eyebrow={t.hub.eyebrow[lang]} title={t.hub.title[lang]} intro={t.hub.intro[lang]} />
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          <Reveal className="h-full">
            <TrackCard
              link="#district-events"
              number={t.tracks.district.label[lang]}
              dark={false}
              title={t.tracks.district.title[lang]}
              text={t.tracks.district.text[lang]}
              cta={t.tracks.district.cta[lang]}
              art={
                <>
                  <div className="absolute inset-0"><Cover seed={0} className="h-full w-full" /></div>
                  <div className="absolute inset-x-0 top-0 h-56">
                    {[["left-[18%] top-16", "0s", 26], ["left-[52%] top-9", "-2.5s", 34], ["left-[72%] top-28", "-5s", 22]].map(([pos, delay, size]) => (
                      <span key={pos as string} className={`float-y absolute ${pos} grid place-items-center rounded-full bg-white/90 p-3 text-[#c9650a] shadow-[0_14px_30px_-12px_rgba(58,23,0,.55)]`} style={{ animationDelay: delay as string }}>
                        <Icon name="pin" size={size as number} />
                      </span>
                    ))}
                    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 300 220" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M70 100 Q120 40 165 60 T230 130" fill="none" stroke="rgba(58,23,0,.35)" strokeWidth="2" strokeDasharray="3 7" className="globe-arc" />
                    </svg>
                  </div>
                </>
              }
            />
          </Reveal>
          <Reveal delay={120} className="h-full">
            <TrackCard
              link={worldwideHref}
              number={t.tracks.worldwide.label[lang]}
              title={t.tracks.worldwide.title[lang]}
              text={t.tracks.worldwide.text[lang]}
              cta={t.tracks.worldwide.cta[lang]}
              badge={<span className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-400" />{t.tracks.worldwide.badge[lang]}</span>}
              art={
                <>
                  <div className="absolute inset-0 bg-gradient-to-br from-gen via-[#0b2a66] to-[#050f2a]" />
                  <GlobeOrbit className="float-y absolute -right-10 -top-6 w-[22rem] transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#050f2a] via-[#050f2a]/80 to-transparent" />
                </>
              }
            />
          </Reveal>
          <Reveal delay={240} className="h-full">
            <TrackCard
              link="#maha-puja"
              number={t.tracks.puja.label[lang]}
              title={t.tracks.puja.title[lang]}
              text={t.tracks.puja.text[lang]}
              cta={t.tracks.puja.cta[lang]}
              art={
                <>
                  <Image src="/pinkamacard.png" alt="" fill className="object-cover transition duration-700 group-hover:scale-105" sizes="(min-width: 1024px) 24rem, 100vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2a0508] via-[#5c0f14]/90 to-[#5c0f14]/45" />
                  <Wheel className="absolute -right-10 -top-10 h-40 w-40 text-lamp2/25 spin-slow" />
                </>
              }
            />
          </Reveal>
        </div>
      </section>

      {/* 01 District events */}
      <section id="district-events" className="wrap scroll-mt-24 pb-16 sm:pb-24">
        <SectionHeading eyebrow={t.district.eyebrow[lang]} title={t.district.title[lang]} intro={t.district.intro[lang]} />
        <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {districtUpcoming.map((event, i) => <Reveal key={event.slug} delay={i * 100} className="h-full"><EventCard event={event} lang={lang} /></Reveal>)}
          {districtUpcoming.length === 0 && <p className="surface rounded-[1.75rem] p-7 text-muted md:col-span-2">{t.district.empty[lang]}</p>}
          <Reveal delay={districtUpcoming.length * 100} className="h-full">
            <div className="relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border-2 border-dashed border-lamp/45 bg-lamp/5 p-6 sm:p-7">
              <Wheel className="pointer-events-none absolute -bottom-14 -right-14 h-48 w-48 text-lamp/10" />
              <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-lamp2 to-lamp text-[#3a1700] shadow-lg"><Icon name="users" size={24} /></span>
              <h3 className="title relative mt-6 text-2xl">{t.district.hostTitle[lang]}</h3>
              <p className="relative mt-3 text-muted">{t.district.hostText[lang]}</p>
              <Link href={href(lang, "/contact")} className="btn btn-ink relative mt-8 w-fit sm:mt-auto">{t.district.hostCta[lang]}<Icon name="arrowRight" size={17} /></Link>
            </div>
          </Reveal>
        </div>
        {districtPast.length > 0 && (
          <div className="mt-12">
            <h3 className="title text-2xl">{t.past[lang]}</h3>
            <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{districtPast.map((event) => <EventCard key={event.slug} event={event} lang={lang} past />)}</div>
          </div>
        )}
      </section>

      {/* 02 World wide event (banner to the sub page) */}
      <section className="wrap pb-16 sm:pb-24">
        <Reveal>
          <Link href={worldwideHref} className="group relative grid overflow-hidden rounded-[2.25rem] bg-[#050f2a] text-white shadow-[0_40px_80px_-40px_rgba(0,40,120,.7)] lg:grid-cols-[1fr_26rem]">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_40%,rgba(59,120,232,.55),transparent_45%),radial-gradient(circle_at_0%_100%,rgba(246,184,28,.14),transparent_40%)]" />
            <div className="relative p-7 sm:p-10 lg:p-12">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-red-500/90 px-3 py-1 text-xs font-bold uppercase tracking-wide"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />{t.worldwide.live[lang]} · Zoom</span>
                <span className="text-sm font-semibold uppercase tracking-[.14em] text-white/55">02 · {t.tracks.worldwide.title[lang]}</span>
              </div>
              <div className="mt-7 flex items-center gap-4 sm:gap-6">
                <div className="grid h-20 w-20 shrink-0 place-content-center rounded-3xl bg-white text-center text-[#050f2a] shadow-xl sm:h-28 sm:w-28">
                  <span className="text-xs font-bold uppercase tracking-widest text-red-500">{wwMonth}</span>
                  <strong className="text-4xl font-bold leading-none tabular-nums sm:text-6xl">{wwDay}</strong>
                </div>
                <h2 className="display text-[1.4rem] min-[400px]:text-3xl sm:text-5xl lg:text-4xl xl:text-5xl">{t.worldwide.title[lang]}</h2>
              </div>
              <p className="mt-6 max-w-2xl text-white/75">{t.worldwide.intro[lang]}</p>
              <p className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/85">
                <span className="flex items-center gap-2"><Icon name="clock" size={16} className="text-lamp2" />{formatTime(worldwideEvent.date, lang)} · {t.worldwide.sriLanka[lang]}</span>
                <span className="flex items-center gap-2"><Icon name="video" size={16} className="text-lamp2" />{t.worldwide.platformValue[lang]}</span>
              </p>
              <span className="btn btn-lamp mt-8">{t.tracks.worldwide.cta[lang]}<Icon name="arrowUpRight" size={17} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
            </div>
            <div className="relative hidden items-center justify-center lg:flex">
              <GlobeOrbit className="float-y w-[26rem] transition duration-700 group-hover:scale-105" />
            </div>
          </Link>
        </Reveal>
      </section>

      {/* 03 Thesaththa Gnana Ashirwada Maha Puja (expands to show the full programme) */}
      <HashDetails
        id="maha-puja"
        summary={
          <div className="wrap">
            <div className="relative overflow-hidden rounded-[2.25rem] bg-[#160b08] p-7 text-white shadow-[0_40px_80px_-40px_rgba(60,10,10,.8)] sm:p-10 lg:p-12">
              <Image src="/pinkamacard.png" alt="" fill className="object-cover opacity-45 transition duration-700 group-hover:scale-105" sizes="(min-width: 1024px) 74rem, 100vw" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#160b08] via-[#2a0508]/90 to-[#5c0f14]/30" />
              <Wheel className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 text-lamp2/15 spin-slow" />
              <div className="relative grid gap-8 lg:grid-cols-[1.3fr_.7fr] lg:items-end">
                <div>
                  <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[.14em] text-lamp2"><span className="h-px w-8 bg-lamp2" />{t.puja.eyebrow[lang]}</p>
                  <h2 className="display mt-4 text-3xl leading-tight sm:text-5xl">{t.tracks.puja.title[lang]}</h2>
                  <p className="mt-4 max-w-2xl text-white/75">{t.tracks.puja.text[lang]}</p>
                  {mainPuja && (
                    <div className="mt-6 flex flex-wrap gap-3 text-sm">
                      <span className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 backdrop-blur"><Icon name="calendar" size={16} className="text-lamp2" />{formatDate(mainPuja.date, lang)} · {formatTime(mainPuja.date, lang)}</span>
                      <span className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 backdrop-blur"><Icon name="pin" size={16} className="text-lamp2" />{mainPuja.venue[lang]}</span>
                    </div>
                  )}
                  <div className="mt-7 flex items-center gap-4">
                    <div className="flex -space-x-3">
                      {arahants.map((i) => <Image key={i} src={`/arahant-${i}.webp`} width={48} height={48} alt="" className="h-12 w-12 rounded-full object-cover ring-2 ring-[#2a0508]" />)}
                    </div>
                    <p className="text-sm text-white/70">{t.puja.arahants[lang]}</p>
                  </div>
                </div>
                <span className="btn btn-lamp w-fit shadow-[0_0_40px_-6px_rgba(246,184,28,.7)] lg:justify-self-end">
                  <span className="group-open:hidden">{t.puja.open[lang]}</span>
                  <span className="hidden group-open:inline">{t.puja.close[lang]}</span>
                  <Icon name="chevronRight" size={18} className="rotate-90 transition duration-300 group-open:-rotate-90" />
                </span>
              </div>
            </div>
          </div>
        }
      >
        <div className="space-y-12 pt-12">
          <div className="wrap">
            <h3 className="title text-2xl">{t.puja.details[lang]}</h3>
            <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{puja.map((event) => <EventCard key={event.slug} event={event} lang={lang} past={isPast(event)} />)}</div>
          </div>
          <PinkamaProgramme lang={lang} />
        </div>
      </HashDetails>
    </main>
  );
}
