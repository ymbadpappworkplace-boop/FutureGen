import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { leaders, ui } from "@/lib/content";
import { getLang, href } from "@/lib/i18n";
import { siteConfig } from "@/lib/site";
import { Icon } from "@/components/Icon";
import { Wheel } from "@/components/Logo";
import { Lit } from "@/components/Lit";
import { Reveal } from "@/components/Reveal";
import { ProfileButton } from "@/components/ProfileButton";
import { SectionHead } from "@/components/SectionHead";
import { leadership, memberCopy, members, portrait, team } from "@/lib/members";

// Portrait positions for the hero collage (one per leader, largest first).
const collage = [
  "left-[18%] top-[6%] h-56 w-56 z-20",
  "right-[4%] top-[2%] h-40 w-40 z-10",
  "left-[2%] bottom-[4%] h-40 w-40 z-10",
  "right-[10%] bottom-[0%] h-48 w-48 z-30",
];

// Stretched-button classes: the whole card opens the profile, with a focus ring on the card outline.
const stretch = "text-left after:absolute after:inset-0 after:z-10 after:content-[''] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-lamp";
const short = (role: string) => role.split(" — ")[0];

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = await getLang(params);
  return { title: memberCopy.title[lang], description: memberCopy.intro[lang] };
}

export default async function CommunityPage({ params }: { params: Promise<{ lang: string }> }) {
  const lang = await getLang(params);
  const t = ui.community;
  const stats = [
    { value: members.length, label: t.stats.members[lang] },
    { value: leadership.length, label: t.stats.office[lang] },
    { value: team.length, label: t.stats.team[lang] },
  ];

  return (
    <>
      {/* Hero */}
      <header className="relative overflow-hidden pb-14 pt-32 sm:pb-20 sm:pt-40">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[560px]" style={{ background: "radial-gradient(55% 75% at 70% 0%, var(--glow), transparent 72%)" }} />
        <Wheel className="spin-slow pointer-events-none absolute -right-24 top-20 h-80 w-80 text-lamp opacity-[0.06]" />
        <div className="wrap relative grid items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <span className="chip inline-flex items-center gap-2"><Icon name="sparkles" size={16} className="text-lamp" />{t.eyebrow[lang]}</span>
            <h1 className="display mt-6 text-[2.75rem] sm:text-7xl">
              <span className="text-gradient">{memberCopy.title[lang]}</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted sm:text-xl">{memberCopy.intro[lang]}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href={href(lang, "/join")} className="btn btn-lamp">{t.heroJoin[lang]} <Icon name="arrowRight" size={18} /></Link>
              <a href="#members" className="btn btn-ghost"><Icon name="users" size={18} /> {t.heroMeet[lang]}</a>
            </div>
            <dl className="mt-12 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="surface relative overflow-hidden rounded-2xl px-4 py-3">
                  <span aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-lamp2 to-lamp" />
                  <dd className="text-2xl font-bold tabular-nums">{s.value}</dd>
                  <dt className="text-sm text-muted">{s.label}</dt>
                </div>
              ))}
            </dl>
          </div>

          <Reveal className="hidden sm:block">
            <div className="relative mx-auto h-[26rem] max-w-md">
              <div aria-hidden="true" className="absolute inset-[12%] rounded-full border border-dashed border-lamp/30" />
              <div aria-hidden="true" className="absolute inset-[26%] rounded-full border border-line" />
              <Wheel className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 text-lamp/40" />
              {leaders.map((leader, i) => (
                <figure key={leader.image} className={`float-y absolute ${collage[i % collage.length]}`} style={{ animationDelay: `${i * -1.4}s` }}>
                  <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-solid bg-gradient-to-br from-lamp/25 via-bg2 to-gen/15 shadow-xl ring-1 ring-lamp/40">
                    <Image src={leader.image} alt={leader.name[lang]} fill sizes="224px" priority={i === 0} className="object-cover object-top" />
                  </div>
                  <figcaption className="glass absolute -bottom-2 left-1/2 w-max max-w-[12rem] -translate-x-1/2 rounded-full px-3 py-1 text-center text-[0.7rem] font-semibold leading-tight shadow-md">
                    {leader.role[lang].split(" — ")[0]}
                  </figcaption>
                </figure>
              ))}
              <p className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs font-semibold uppercase tracking-[0.2em] text-muted">{t.guided[lang]} YMBA</p>
            </div>
          </Reveal>
        </div>
      </header>

      {/* 01 · Leadership: the President first, then the office bearers in order, then the FutureGen founder and coordinator */}
      <section id="members" className="scroll-mt-24 pb-[clamp(3rem,6vw,5rem)] pt-4">
        <div className="wrap">
          <SectionHead n="01" kicker={t.leadKicker[lang]} title={t.leadTitle[lang]} text={t.leadText[lang]} />

          <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {members.map((m, i) => {
              // The President and the FutureGen founder get the gold treatment.
              const featured = i === 0 || m.id === team[0]?.id;
              return (
                <li key={m.id}>
                  <Reveal delay={i * 70} className="h-full">
                    <article className={`group relative isolate flex h-full flex-col items-center overflow-hidden rounded-4xl border bg-card px-3 pb-4 pt-7 text-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-lamp/10 sm:px-4 ${featured ? "border-lamp/50 shadow-lg shadow-lamp/10" : "border-line hover:border-lamp/40"}`}>
                      {/* gold accent bar: always on for featured cards, slides in on hover for the rest */}
                      <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-1 origin-left bg-gradient-to-r from-lamp2 via-lamp to-lamp2 transition-transform duration-500 ${featured ? "" : "scale-x-0 group-hover:scale-x-100"}`} />
                      {/* soft glow and a faint Dhamma wheel behind the portrait */}
                      <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 top-0 -z-10 h-32 bg-gradient-to-b to-transparent ${featured ? "from-lamp/20" : "from-lamp/[0.08] transition-colors duration-300 group-hover:from-lamp/15"}`} />
                      <Wheel className="pointer-events-none absolute -right-8 -top-8 -z-10 h-28 w-28 text-lamp opacity-[0.07] transition-transform duration-[1.2s] motion-safe:group-hover:rotate-45" />
                      <span aria-hidden="true" className="absolute left-4 top-4 text-[0.7rem] font-bold tabular-nums tracking-wider text-muted/70">0{i + 1}</span>

                      {/* portrait box with an offset frame */}
                      <div className="relative">
                        <span aria-hidden="true" className={`absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-3xl transition-transform duration-300 group-hover:translate-x-2 group-hover:translate-y-2 ${featured ? "bg-gradient-to-br from-lamp2 to-lamp" : "bg-lamp/15"}`} />
                        <div className={`relative h-24 w-24 overflow-hidden rounded-3xl border bg-gradient-to-br from-lamp/20 via-bg2 to-gen/15 min-[400px]:h-28 min-[400px]:w-28 lg:h-32 lg:w-32 ${featured ? "border-lamp/70" : "border-line"}`}>
                          {m.image && (
                            <div className="absolute inset-0" style={portrait(m).zoom}>
                              <Image src={m.image} alt={m.name[lang]} fill sizes="8rem" style={portrait(m).img} className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-110" />
                            </div>
                          )}
                          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/25 to-transparent" />
                        </div>
                        {featured && (
                          <span aria-hidden="true" className="absolute -right-2 -top-2 grid h-7 w-7 place-items-center rounded-full border-2 border-card bg-gradient-to-br from-lamp2 to-lamp text-[#1b0f02] shadow-md">
                            <Icon name="sparkles" size={13} />
                          </span>
                        )}
                      </div>

                      <p className={`mt-5 rounded-full px-2.5 py-0.5 text-[0.65rem] font-bold uppercase tracking-[0.12em] ${featured ? "bg-gradient-to-r from-lamp2 to-lamp text-[#1b0f02]" : "bg-lamp/10 text-lamp"}`}>{short(m.role[lang])}</p>
                      <h3 className="mt-2 flex-1 text-sm font-semibold leading-snug sm:text-[0.95rem]">
                        <ProfileButton member={m} lang={lang} className={stretch}>{m.name[lang]}</ProfileButton>
                      </h3>

                      <span aria-hidden="true" className="mt-4 flex w-full items-center justify-between gap-2 border-t border-line pt-3 text-xs font-semibold text-muted transition-colors group-hover:text-lamp">
                        <span className="truncate">{t.viewProfile[lang]}</span>
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-line transition-all duration-300 group-hover:border-lamp group-hover:bg-lamp group-hover:text-[#1b0f02]">
                          <Icon name="arrowRight" size={13} className="transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </span>
                    </article>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 02 · Ways to get involved */}
      <section className="section relative overflow-hidden border-y border-line bg-bg2">
        <div className="wrap">
          <SectionHead n="02"kicker={t.waysKicker[lang]} title={t.waysTitle[lang]} />
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {t.ways.map((w, i) => (
              <li key={i}>
                <Reveal delay={i * 120} className="h-full">
                  <Lit href={href(lang, w.path)} className="group flex h-full flex-col overflow-hidden rounded-4xl border border-line bg-card p-2 transition-all duration-300 hover:-translate-y-1 hover:border-lamp/50 hover:shadow-xl hover:shadow-lamp/10">
                    {/* photo header, inset in the card */}
                    <div className="relative aspect-[16/10] overflow-hidden rounded-[1.6rem] bg-bg2">
                      <Image src={w.image} alt="" fill sizes="(min-width: 768px) 24rem, 100vw" className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-105" />
                      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                      <span aria-hidden="true" className="absolute right-3 top-3 rounded-full bg-black/40 px-3 py-1 text-xs font-bold tabular-nums text-white backdrop-blur-md">0{i + 1}</span>
                    </div>

                    <div className="relative flex flex-1 flex-col px-5 pb-5 sm:px-6 sm:pb-6">
                      {/* icon badge overlapping the photo edge */}
                      <span className="-mt-7 grid h-14 w-14 place-items-center rounded-3xl border-4 border-card bg-gradient-to-br from-lamp2 to-lamp text-[#1b0f02] shadow-lg shadow-lamp/25 transition-transform duration-300 motion-safe:group-hover:-rotate-6">
                        <Icon name={w.icon} size={24} />
                      </span>
                      <h3 className="title mt-4 text-2xl">{w.title[lang]}</h3>
                      <p className="mt-2 flex-1 leading-relaxed text-muted">{w.text[lang]}</p>
                      <span className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-4 font-semibold text-lamp">
                        {w.cta[lang]}
                        <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-lamp/40 transition-all duration-300 group-hover:border-lamp group-hover:bg-lamp group-hover:text-[#1b0f02]">
                          <Icon name="arrowRight" size={16} className="transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </span>
                    </div>
                  </Lit>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 03 · Follow card */}
      <section className="wrap section">
        <div className="relative overflow-hidden rounded-5xl border border-line bg-card p-8 shadow-sm sm:p-12">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(60% 120% at 100% 0%, var(--glow), transparent 70%)" }} />
          <Wheel className="spin-slow pointer-events-none absolute -right-16 -top-16 h-72 w-72 text-lamp opacity-10" />
          <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-lamp"><span aria-hidden="true" className="h-px w-8 bg-lamp/60" />03 · {t.follow[lang]}</p>
              <h2 className="title mt-4 max-w-xl text-3xl sm:text-4xl">{t.followText[lang]}</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><Icon name="facebook" size={18} /> Facebook</a>
              <a href={siteConfig.social.youtube} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><Icon name="youtube" size={18} /> YouTube</a>
              <a href={`https://wa.me/${siteConfig.phone.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" className="btn btn-lamp"><Icon name="whatsapp" size={18} /> WhatsApp</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
