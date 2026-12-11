import type { Metadata } from "next";
import Link from "next/link";
import { ui, worldwideEvent } from "@/lib/content";
import { formatDate, formatTime, getLang, href, inZone, type Lang } from "@/lib/i18n";
import { siteConfig } from "@/lib/site";
import { Icon } from "@/components/Icon";
import { Countdown } from "@/components/Countdown";
import { Wheel } from "@/components/Logo";
import { GlobeOrbit } from "@/components/GlobeOrbit";
import { Reveal } from "@/components/Reveal";
import { palette } from "@/components/Cover";

export const revalidate = 3600;

const w = ui.events.worldwide;

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = await getLang(params);
  return { title: w.metaTitle[lang], description: w.intro[lang] };
}

/** Local hour (0–23) of an ISO string produced by `inZone` (which is expressed in +05:30). */
const hourOf = (iso: string) => new Date(new Date(iso).getTime() + 5.5 * 3_600_000).getUTCHours();

/** Decorative preview of the Zoom call: a speaker tile from Colombo and members from other cities. */
function CallMockup({ lang }: { lang: Lang }) {
  const guests = worldwideEvent.zones.filter((z) => z.tz !== "Asia/Colombo").slice(0, 5);
  const home = worldwideEvent.zones.find((z) => z.tz === "Asia/Colombo");
  return (
    <div className="relative" aria-hidden="true">
      <div className="absolute -inset-y-6 inset-x-0 rounded-[3rem] sm:-inset-x-2 bg-gen/25 blur-3xl" />
      <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0b1220] p-3 shadow-[0_40px_80px_-30px_rgba(0,20,60,.8)] sm:p-4">
        <div className="flex items-center gap-3 px-1 pb-3">
          <span className="flex gap-1.5"><span className="h-3 w-3 rounded-full bg-[#ff5f57]" /><span className="h-3 w-3 rounded-full bg-[#febc2e]" /><span className="h-3 w-3 rounded-full bg-[#28c840]" /></span>
          <span className="flex-1 truncate text-center text-xs font-medium text-white/60">{w.title[lang]}</span>
          <span className="inline-flex items-center gap-1.5 rounded-md bg-red-500 px-2 py-0.5 text-[10px] font-bold uppercase text-white"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />{w.live[lang]}</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div className="relative col-span-2 row-span-2 grid place-items-center overflow-hidden rounded-xl ring-2 ring-lamp2" style={{ background: palette(1).bg }}>
            <Wheel className="h-20 w-20 text-lamp2 spin-slow sm:h-28 sm:w-28" />
            <span className="absolute bottom-2 left-2 flex items-center gap-2 rounded-md bg-black/45 px-2 py-1 text-[11px] font-semibold text-white backdrop-blur">
              <span className="flex h-3 items-end gap-0.5">{[0, 0.2, 0.4].map((d) => <span key={d} className="eq-bar block h-3 w-0.5 rounded-full bg-lamp2" style={{ animationDelay: `${d}s` }} />)}</span>
              YMBA · {home?.city[lang]}
            </span>
          </div>
          {guests.map((g, i) => (
            <div key={g.tz} className="relative grid aspect-video place-items-center overflow-hidden rounded-xl" style={{ background: palette(i + 2).bg }}>
              <span className="grid h-8 w-8 place-items-center rounded-full bg-white/25 text-white sm:h-10 sm:w-10"><Icon name="user" size={18} /></span>
              <span className="absolute bottom-1 left-1 max-w-[calc(100%-.5rem)] truncate rounded bg-black/45 px-1.5 py-0.5 text-[10px] font-medium text-white">{g.city[lang]}</span>
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-center gap-2">
          {(["video", "users", "heart", "share"] as const).map((n) => <span key={n} className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white/80"><Icon name={n} size={16} /></span>)}
          <span className="ml-2 h-9 w-14 rounded-full bg-red-500" />
        </div>
      </div>
    </div>
  );
}

export default async function WorldwideEventPage({ params }: { params: Promise<{ lang: string }> }) {
  const lang = await getLang(params);
  const { date } = worldwideEvent;
  const zoomUrl = siteConfig.worldwideZoomUrl;
  const waNumber = siteConfig.phone.replace(/\D/g, "");
  const joinUrl = zoomUrl || `https://wa.me/${waNumber}?text=${encodeURIComponent(w.requestMessage[lang])}`;
  const pageUrl = `${siteConfig.url}${href(lang, "/events/worldwide")}`;
  const shareUrl = `https://wa.me/?text=${encodeURIComponent(`${w.shareMessage[lang]} ${pageUrl}`)}`;
  const colomboDay = formatDate(date, lang, { year: undefined, month: undefined });
  const end = new Date(new Date(date).getTime() + worldwideEvent.durationMinutes * 60_000).toISOString();
  const zones = worldwideEvent.zones.map((z) => {
    const local = inZone(date, z.tz);
    const hour = hourOf(local);
    return { ...z, local, night: hour < 6 || hour >= 18, nextDay: formatDate(local, lang, { year: undefined, month: undefined }) !== colomboDay };
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: w.title[lang],
    description: w.intro[lang],
    startDate: date,
    endDate: end,
    inLanguage: lang,
    eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    location: { "@type": "VirtualLocation", url: zoomUrl || pageUrl },
    organizer: { "@type": "Organization", name: ui.site.org.en, url: siteConfig.url },
  };

  const JoinButton = ({ className = "" }: { className?: string }) => (
    <a href={joinUrl} target="_blank" rel="noreferrer" className={`btn btn-lamp shadow-[0_0_40px_-8px_rgba(246,184,28,.75)] ${className}`}>
      <Icon name={zoomUrl ? "video" : "whatsapp"} size={18} />
      {zoomUrl ? w.join[lang] : w.requestLink[lang]}
      <Icon name="arrowUpRight" size={16} />
    </a>
  );

  return (
    <article className="pb-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <header className="relative overflow-hidden bg-[#050f2a] pt-28 text-white sm:pt-36">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_35%,rgba(59,120,232,.5),transparent_45%),radial-gradient(circle_at_5%_95%,rgba(246,184,28,.16),transparent_40%)]" />
        <div className="pointer-events-none absolute inset-0 opacity-[.07] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:22px_22px]" />
        <GlobeOrbit className="float-y pointer-events-none absolute -right-40 top-10 w-[44rem] opacity-40 lg:-right-16 lg:top-16 lg:w-[40rem] lg:opacity-90" />
        <div className="wrap relative pb-16 sm:pb-20">
          <Link href={href(lang, "/events")} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white/75 backdrop-blur hover:text-white"><Icon name="arrowRight" size={16} className="rotate-180" />{w.back[lang]}</Link>
          <div className="mt-10 grid items-end gap-12 lg:grid-cols-[1.2fr_.8fr]">
            <div className="hero-in max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[.15em] text-lamp2 backdrop-blur">
                <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" /><span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" /></span>
                {w.eyebrow[lang]}
              </span>
              <h1 className="display mt-6 text-4xl leading-tight sm:text-6xl lg:text-7xl">{w.title[lang]}</h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/72 sm:text-xl">{w.intro[lang]}</p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <JoinButton />
                {!zoomUrl && <p className="text-sm text-white/60">{w.linkSoon[lang]}</p>}
              </div>
            </div>
            <div className="hero-card glass rounded-[2rem] border-white/15 bg-[#050f2a]/55 p-6 text-white backdrop-blur-xl sm:p-7">
              <div className="flex items-center gap-4 border-b border-white/10 pb-5">
                <div className="grid h-20 w-20 shrink-0 place-content-center rounded-2xl bg-white text-center text-[#050f2a] shadow-lg">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-red-500">{formatDate(date, lang, { day: undefined, year: undefined, month: "short" })}</span>
                  <strong className="text-4xl font-bold leading-none tabular-nums">{formatDate(date, lang, { month: undefined, year: undefined })}</strong>
                </div>
                <div><small className="block text-white/55">{w.when[lang]}</small><strong className="text-lg">{formatDate(date, lang, { weekday: "long" })}</strong></div>
              </div>
              <p className="mt-5 flex gap-3"><Icon name="clock" className="mt-1 shrink-0 text-lamp2" /><span><small className="block text-white/55">{w.sriLanka[lang]}</small><strong>{formatTime(date, lang)} – {formatTime(end, lang)}</strong></span></p>
              <p className="mt-4 flex gap-3"><Icon name="video" className="mt-1 shrink-0 text-lamp2" /><span><small className="block text-white/55">{w.platform[lang]}</small><strong>{w.platformValue[lang]}</strong></span></p>
              <div className="mt-6"><Countdown target={date} labels={{ d: ui.events.cd.d[lang], h: ui.events.cd.h[lang], m: ui.events.cd.m[lang], s: ui.events.cd.s[lang] }} doneText={ui.events.done[lang]} tone="dark" /></div>
            </div>
          </div>
        </div>

        {/* city ticker */}
        <div className="marquee relative overflow-hidden border-t border-white/10 bg-white/[.04] py-4 backdrop-blur">
          <div className="marquee-track gap-10 pr-10 [animation-duration:40s]">
            {[...zones, ...zones].map((z, i) => (
              <span key={i} className="flex shrink-0 items-center gap-3 text-sm">
                <Icon name={z.night ? "moon" : "sun"} size={16} className={z.night ? "text-[#9db8ff]" : "text-lamp2"} />
                <span className="font-semibold">{z.city[lang]}</span>
                <span className="tabular-nums text-white/60">{formatTime(z.local, lang)}</span>
                <span className="text-white/20">✦</span>
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* About + call preview */}
      <section className="wrap section grid items-center gap-14 lg:grid-cols-[1fr_1fr]">
        <Reveal>
          <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[.14em] text-gen"><span className="h-px w-8 bg-gen" />{w.aboutEyebrow[lang]}</p>
          <h2 className="display mt-3 text-3xl sm:text-5xl">{w.aboutTitle[lang]}</h2>
          <div className="mt-7 max-w-2xl space-y-5 text-lg leading-relaxed text-muted">{w.about[lang].map((p, i) => <p key={i}>{p}</p>)}</div>
        </Reveal>
        <Reveal delay={150}><CallMockup lang={lang} /></Reveal>
      </section>

      {/* Agenda */}
      <section className="wrap pb-16 sm:pb-24">
        <Reveal><h2 className="display text-3xl sm:text-5xl">{w.agendaTitle[lang]}</h2></Reveal>
        <ol className="relative mt-10 grid gap-5 lg:grid-cols-5">
          <li aria-hidden="true" className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-gen via-lamp to-vihara lg:block" />
          {w.agenda.map((item, i) => (
            <li key={i} className="relative">
              <Reveal delay={i * 90} className="flex gap-4 lg:block">
                <span className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-gen to-[#0b2a66] text-sm font-bold text-white shadow-[0_10px_24px_-10px_rgba(0,87,184,.8)] ring-4 ring-bg tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span className="surface block flex-1 rounded-2xl p-4 font-semibold leading-snug lg:mt-5 lg:min-h-[6.5rem]">{item[lang]}</span>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {/* World clock */}
      <section className="wrap pb-16 sm:pb-24">
        <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div><p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[.14em] text-gen"><span className="h-px w-8 bg-gen" />{w.sriLanka[lang]} · {formatTime(date, lang)}</p><h2 className="display mt-3 text-3xl sm:text-5xl">{w.zonesTitle[lang]}</h2></div>
          <p className="max-w-md text-muted">{w.zonesIntro[lang]}</p>
        </Reveal>
        <div className="mt-9 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {zones.map((z, i) => {
            const home = z.tz === "Asia/Colombo";
            return (
              <Reveal key={z.tz} delay={i * 60} className="h-full">
                <div className={`relative h-full overflow-hidden rounded-[1.5rem] p-5 text-white transition duration-300 hover:-translate-y-1 ${home ? "ring-2 ring-lamp2 ring-offset-2 ring-offset-bg" : ""} ${z.night ? "bg-gradient-to-br from-[#14224a] to-[#050f2a]" : "bg-gradient-to-br from-[#3b78e8] to-[#0057b8]"}`}>
                  {z.night ? (
                    <>
                      <span className="absolute right-6 top-8 h-1 w-1 rounded-full bg-white/70" /><span className="absolute right-12 top-14 h-0.5 w-0.5 rounded-full bg-white/60" /><span className="absolute right-4 top-16 h-0.5 w-0.5 rounded-full bg-white/50" />
                      <Icon name="moon" size={56} className="absolute -right-3 -top-3 text-[#9db8ff]/30" />
                    </>
                  ) : (
                    <Icon name="sun" size={64} className="absolute -right-4 -top-4 text-lamp2/45 spin-slow" />
                  )}
                  <p className="relative flex items-center gap-2 text-sm font-semibold text-white/80">{home && <Icon name="pin" size={14} className="text-lamp2" />}{z.city[lang]}</p>
                  <p className="relative mt-4 text-2xl font-bold tabular-nums sm:text-3xl">{formatTime(z.local, lang)}</p>
                  <p className="relative mt-1 flex flex-wrap items-center gap-2 text-sm text-white/70">
                    {formatDate(z.local, lang, { weekday: "short", year: undefined })}
                    {z.nextDay && <span className="rounded-full bg-lamp2 px-2 py-0.5 text-[11px] font-bold text-[#3a1700]">{w.nextDay[lang]}</span>}
                  </p>
                  <span className="sr-only">{z.night ? w.night[lang] : w.day[lang]}</span>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* How to join */}
      <section className="wrap pb-16 sm:pb-24">
        <Reveal><h2 className="display text-3xl sm:text-5xl">{w.stepsTitle[lang]}</h2></Reveal>
        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {w.steps.map((step, i) => (
            <Reveal key={i} delay={i * 120} className="h-full">
              <div className="surface group relative h-full overflow-hidden rounded-[1.75rem] p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-7">
                <span className="absolute -right-2 -top-8 text-[8rem] font-bold leading-none text-gen/[.08] tabular-nums transition duration-500 group-hover:text-gen/[.14]">{i + 1}</span>
                <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-gen to-[#0b2a66] text-white shadow-[0_10px_24px_-10px_rgba(0,87,184,.8)]"><Icon name={(["smartphone", "video", "check"] as const)[i] ?? "check"} size={21} /></span>
                <h3 className="title relative mt-6 text-xl">{step.title[lang]}</h3>
                <p className="relative mt-2 text-muted">{step.text[lang]}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Join + share */}
      <section className="wrap">
        <Reveal>
          <div className="grid gap-5 lg:grid-cols-[1.3fr_.7fr]">
            <div className="relative overflow-hidden rounded-[2rem] bg-[#050f2a] p-7 text-white sm:p-10">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_90%_50%,rgba(59,120,232,.55),transparent_50%)]" />
              <GlobeOrbit className="pointer-events-none absolute -bottom-24 -right-20 w-80 opacity-80 sm:w-96" />
              <p className="relative text-sm font-semibold uppercase tracking-[.14em] text-lamp2">{formatDate(date, lang, { weekday: "long" })} · {formatTime(date, lang)}</p>
              <h2 className="title relative mt-3 max-w-md text-3xl sm:text-4xl">{w.title[lang]}</h2>
              <JoinButton className="relative mt-8" />
            </div>
            <div className="surface flex flex-col rounded-[2rem] p-7 sm:p-8">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#25d366]/15 text-[#128c4a]"><Icon name="share" size={21} /></span>
              <h3 className="title mt-5 text-2xl">{w.shareTitle[lang]}</h3>
              <p className="mt-3 text-muted">{w.shareText[lang]}</p>
              <a href={shareUrl} target="_blank" rel="noreferrer" className="btn mt-6 w-full bg-[#25d366] text-[#063d1f] hover:brightness-95 sm:mt-auto"><Icon name="whatsapp" size={18} />{w.shareWhatsApp[lang]}</a>
            </div>
          </div>
        </Reveal>
      </section>
    </article>
  );
}
