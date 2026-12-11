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

      {/* 01 · Leadership: the President first, then the office bearers in order */}
      <section id="members" className="scroll-mt-24 pb-[clamp(3rem,6vw,5rem)] pt-4">
        <div className="wrap">
          <SectionHead n="01" kicker={t.leadKicker[lang]} title={t.leadTitle[lang]} text={t.leadText[lang]} />

          <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {leadership.map((m, i) => (
              <li key={m.id}>
                <Reveal delay={i * 80} className="h-full">
                  <article className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${i === 0 ? "border-lamp/60 shadow-lg shadow-lamp/10" : "border-line hover:border-lamp/40"}`}>
                    <div className="relative aspect-[4/4.6] overflow-hidden bg-gradient-to-br from-lamp/20 via-bg2 to-gen/15">
                      {m.image && (
                        <div className="absolute inset-0" style={portrait(m).zoom}>
                          <Image src={m.image} alt={m.name[lang]} fill sizes="(min-width: 1024px) 14rem, (min-width: 640px) 33vw, 50vw" style={portrait(m).img} className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-105" />
                        </div>
                      )}
                      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/35 to-transparent" />
                      <span aria-hidden="true" className="absolute left-3 top-3 grid h-7 min-w-7 place-items-center rounded-full bg-black/45 px-2 text-xs font-bold tabular-nums text-white backdrop-blur-md">0{i + 1}</span>
                    </div>
                    <div className="relative flex flex-1 flex-col px-4 pb-4 pt-5">
                      <span aria-hidden="true" className="absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-lamp/60 to-transparent" />
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-lamp">{short(m.role[lang])}</p>
                      <h3 className="mt-1.5 flex-1 text-base font-semibold leading-snug">
                        <ProfileButton member={m} lang={lang} className={stretch}>{m.name[lang]}</ProfileButton>
                      </h3>
                      <span aria-hidden="true" className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-muted transition-colors group-hover:text-lamp">
                        {t.viewProfile[lang]} <Icon name="arrowRight" size={15} className="transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 02 · The FutureGen founder and project coordinator (the page's maroon band) */}
      <section id="team" className="wrap scroll-mt-24 pb-[clamp(3rem,6vw,5rem)]">
        <div className="grain relative overflow-hidden rounded-5xl bg-vihara p-6 text-white sm:p-9">
          <Wheel className="spin-slow pointer-events-none absolute -right-20 -top-20 h-80 w-80 text-lamp2 opacity-10" />
          <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_1.45fr] lg:gap-12">
            <div>
              <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-lamp2">
                <span aria-hidden="true" className="h-px w-8 bg-lamp2/60" />02 · {t.teamKicker[lang]}
              </p>
              <h2 className="title mt-4 text-3xl text-white sm:text-4xl">{t.teamTitle[lang]}</h2>
              <p className="mt-4 leading-relaxed text-white/75">{t.teamText[lang]}</p>
            </div>

            <ul className="grid gap-3">
              {team.map((m, i) => (
                <li key={m.id}>
                  <Reveal delay={i * 100}>
                    <article className="group relative flex items-center gap-4 rounded-3xl border border-white/15 bg-white/[0.07] p-3 pr-4 backdrop-blur transition-all duration-300 hover:border-lamp2/60 hover:bg-white/[0.11] min-[400px]:gap-4 min-[400px]:pr-5 sm:gap-5">
                      <div className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl min-[400px]:h-24 min-[400px]:w-24 sm:h-28 sm:w-28 ${i === 0 ? "ring-2 ring-lamp2" : "ring-1 ring-white/25"}`}>
                        {m.image && (
                          <Image src={m.image} alt={m.name[lang]} fill sizes="7rem" className="object-cover object-[50%_20%] transition-transform duration-700 motion-safe:group-hover:scale-110" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        {i === 0 && (
                          <span className="mb-1.5 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-lamp2 to-lamp px-2.5 py-0.5 text-[0.7rem] font-bold uppercase tracking-wide text-[#1b0f02] min-[400px]:tracking-[0.12em]">
                            <Icon name="sparkles" size={12} /> {t.founderBadge[lang]}
                          </span>
                        )}
                        <h3 className="text-base font-semibold leading-snug text-white min-[400px]:text-lg sm:text-xl">
                          <ProfileButton member={m} lang={lang} className={`${stretch} focus-visible:after:ring-lamp2`}>{m.name[lang]}</ProfileButton>
                        </h3>
                        <p className="mt-0.5 text-sm font-medium text-lamp2">{m.role[lang]}</p>
                      </div>
                      <span aria-hidden="true" className="hidden h-10 w-10 shrink-0 place-items-center rounded-full border border-white/25 text-white transition-all group-hover:border-lamp2 group-hover:bg-lamp2 group-hover:text-[#1b0f02] sm:grid">
                        <Icon name="arrowRight" size={18} />
                      </span>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 03 · Ways to get involved */}
      <section className="section relative overflow-hidden border-y border-line bg-bg2">
        <div className="wrap">
          <SectionHead n="03" kicker={t.waysKicker[lang]} title={t.waysTitle[lang]} />
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {t.ways.map((w, i) => (
              <li key={i}>
                <Reveal delay={i * 120} className="h-full">
                  <Lit href={href(lang, w.path)} className="group flex h-full flex-col rounded-4xl border border-line bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-lamp/50 hover:shadow-xl">
                    <div className="flex items-start justify-between">
                      <span className="grid h-14 w-14 place-items-center rounded-3xl bg-gradient-to-br from-lamp2 to-lamp text-[#1b0f02] shadow-lg shadow-lamp/20"><Icon name={w.icon} size={26} /></span>
                      <span aria-hidden="true" className="text-5xl font-bold tabular-nums text-line">0{i + 1}</span>
                    </div>
                    <h3 className="title mt-7 text-2xl">{w.title[lang]}</h3>
                    <p className="mt-2 flex-1 text-muted">{w.text[lang]}</p>
                    <span className="mt-7 inline-flex items-center gap-2 font-semibold text-lamp">
                      {w.cta[lang]}
                      <Icon name="arrowRight" size={18} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </Lit>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 04 · Follow card */}
      <section className="wrap section">
        <div className="relative overflow-hidden rounded-5xl border border-line bg-card p-8 shadow-sm sm:p-12">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(60% 120% at 100% 0%, var(--glow), transparent 70%)" }} />
          <Wheel className="spin-slow pointer-events-none absolute -right-16 -top-16 h-72 w-72 text-lamp opacity-10" />
          <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-lamp"><span aria-hidden="true" className="h-px w-8 bg-lamp/60" />04 · {t.follow[lang]}</p>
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
