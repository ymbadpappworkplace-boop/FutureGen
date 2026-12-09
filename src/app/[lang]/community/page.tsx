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
import { MemberDirectory } from "@/components/MemberDirectory";
import { memberCategories, memberCopy, members } from "@/lib/members";

// Portrait positions for the hero collage (one per leader, largest first).
const collage = [
  "left-[18%] top-[6%] h-56 w-56 z-20",
  "right-[4%] top-[2%] h-40 w-40 z-10",
  "left-[2%] bottom-[4%] h-40 w-40 z-10",
  "right-[10%] bottom-[0%] h-48 w-48 z-30",
];

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = await getLang(params);
  return { title: memberCopy.title[lang], description: memberCopy.intro[lang] };
}

export default async function CommunityPage({ params }: { params: Promise<{ lang: string }> }) {
  const lang = await getLang(params);
  const t = ui.community;
  const count = (c: keyof typeof memberCategories) => members.filter((m) => m.category === c).length;
  const stats = [
    { value: members.length, label: t.stats.members[lang] },
    { value: Object.keys(memberCategories).length, label: t.stats.groups[lang] },
    { value: count("priests"), label: t.stats.priests[lang] },
    { value: count("ambassadors"), label: t.stats.ambassadors[lang] },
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

      {/* Directory */}
      <section id="members" className="scroll-mt-24">
        <div className="wrap pb-8 pt-6">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-lamp">01 · {t.directoryKicker[lang]}</p>
          <div className="mt-3 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="title max-w-2xl text-3xl sm:text-4xl">{t.directoryTitle[lang]}</h2>
            <p className="max-w-md text-muted">{t.directoryText[lang]}</p>
          </div>
        </div>
        <MemberDirectory lang={lang} />
      </section>

      {/* Ways to get involved */}
      <section className="section relative overflow-hidden border-y border-line bg-bg2">
        <div className="wrap">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-lamp">02 · {t.waysKicker[lang]}</p>
          <h2 className="title mt-3 max-w-2xl text-3xl sm:text-4xl">{t.waysTitle[lang]}</h2>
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

      {/* Follow band */}
      <section className="wrap section">
        <div className="grain relative overflow-hidden rounded-5xl bg-vihara p-8 text-white sm:p-12">
          <Wheel className="spin-slow pointer-events-none absolute -right-16 -top-16 h-72 w-72 text-lamp2 opacity-10" />
          <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-lamp2">03 · {t.follow[lang]}</p>
              <h2 className="title mt-3 max-w-xl text-3xl text-white sm:text-4xl">{t.followText[lang]}</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" className="btn border border-white/25 bg-white/10 text-white backdrop-blur hover:bg-white/20"><Icon name="facebook" size={18} /> Facebook</a>
              <a href={siteConfig.social.youtube} target="_blank" rel="noopener noreferrer" className="btn border border-white/25 bg-white/10 text-white backdrop-blur hover:bg-white/20"><Icon name="youtube" size={18} /> YouTube</a>
              <a href={`https://wa.me/${siteConfig.phone.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" className="btn btn-lamp"><Icon name="whatsapp" size={18} /> WhatsApp</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
