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
import { SectionHead } from "@/components/SectionHead";
import { ContactForm } from "@/components/ContactForm";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = await getLang(params);
  return { title: ui.contact.joinTitle[lang], description: ui.contact.joinIntro[lang] };
}

export default async function JoinPage({ params }: { params: Promise<{ lang: string }> }) {
  const lang = await getLang(params);
  const t = ui.contact;
  const j = t.join;
  const whatsapp = `https://wa.me/${siteConfig.phone.replace(/\D/g, "")}`;

  return (
    <>
      {/* ───────── Hero with the application form ───────── */}
      <header className="relative overflow-hidden pb-16 pt-32 sm:pb-24 sm:pt-40">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[560px]" style={{ background: "radial-gradient(55% 75% at 25% 0%, var(--glow), transparent 72%)" }} />
        <Wheel className="spin-slow pointer-events-none absolute -right-28 top-24 h-96 w-96 text-lamp opacity-[0.06]" />
        <div className="wrap relative grid items-start gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div className="hero-in lg:sticky lg:top-28">
            <p className="chip inline-flex items-center gap-2"><Icon name="heart" size={14} className="text-lamp" />{j.eyebrow[lang]}</p>
            <h1 className="display mt-6 text-[clamp(2.1rem,8vw,4.75rem)] lg:text-[clamp(2.75rem,4.5vw,3.6rem)]">
              {j.heroLead[lang]} <span className="text-gradient">{j.heroAccent[lang]}</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg text-muted sm:text-xl">{t.joinIntro[lang]}</p>

            <ul className="mt-9 grid gap-3">
              {j.trust.map((item, i) => (
                <li key={i} className="flex items-center gap-3 font-medium">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-lamp2 to-lamp text-[#1b0f02]"><Icon name="check" size={16} /></span>
                  {item[lang]}
                </li>
              ))}
            </ul>

            {/* who is behind it */}
            <div className="mt-10 flex items-center gap-4">
              <div className="flex -space-x-3">
                {leaders.map((l) => (
                  <span key={l.image} className="relative h-11 w-11 overflow-hidden rounded-full border-2 border-bg bg-card ring-1 ring-lamp/40">
                    <Image src={l.image} alt={l.name[lang]} fill sizes="44px" className="object-cover object-top" />
                  </span>
                ))}
              </div>
              <p className="text-sm text-muted">{ui.community.guided[lang]} <span className="font-semibold text-fg">{ui.site.org[lang]}</span></p>
            </div>
          </div>

          <div id="apply" className="scroll-mt-28">
            <ContactForm lang={lang} type="membership" />
          </div>
        </div>
      </header>

      {/* ───────── 01 · How it works ───────── */}
      <section className="section border-y border-line bg-bg2">
        <div className="wrap">
          <SectionHead n="01" kicker={j.stepsKicker[lang]} title={j.stepsTitle[lang]} center />
          <ol className="relative mt-14 grid gap-5 lg:grid-cols-3">
            <span aria-hidden="true" className="absolute left-[16%] right-[16%] top-10 hidden h-px bg-gradient-to-r from-lamp/0 via-lamp/50 to-lamp/0 lg:block" />
            {j.steps.map((s, i) => (
              <li key={i}>
                <Reveal delay={i * 120} className="h-full">
                  <div className="relative h-full rounded-4xl border border-line bg-card p-7 text-center">
                    <span className="relative mx-auto grid h-14 w-14 place-items-center rounded-3xl bg-gradient-to-br from-lamp2 to-lamp text-[#1b0f02] shadow-lg shadow-lamp/30 ring-8 ring-bg2">
                      <Icon name={s.icon} size={24} />
                    </span>
                    <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-lamp">{String(i + 1).padStart(2, "0")}</p>
                    <h3 className="title mt-2 text-2xl">{s.title[lang]}</h3>
                    <p className="mt-2 text-muted">{s.text[lang]}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────── 02 · What membership brings ───────── */}
      <section className="section">
        <div className="wrap">
          <SectionHead
            n="02"
            kicker={j.perksKicker[lang]}
            title={j.perksTitle[lang]}
            action={<a href="#apply" className="btn btn-lamp shrink-0 self-start lg:self-end">{t.joinSend[lang]} <Icon name="arrowRight" size={18} /></a>}
          />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {j.perks.map((p, i) => (
              <li key={i}>
                <Reveal delay={i * 100} className="h-full">
                  <Lit className="group flex h-full flex-col rounded-4xl border border-line bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-lamp/40 hover:shadow-xl">
                    <span className="grid h-14 w-14 place-items-center rounded-3xl bg-lamp/15 text-lamp transition-colors group-hover:bg-gradient-to-br group-hover:from-lamp2 group-hover:to-lamp group-hover:text-[#1b0f02]"><Icon name={p.icon} size={26} /></span>
                    <h3 className="title mt-6 text-xl">{p.title[lang]}</h3>
                    <p className="mt-2 flex-1 text-muted">{p.text[lang]}</p>
                    <div aria-hidden="true" className="mt-5 h-0.5 w-8 rounded-full bg-lamp/60 transition-all duration-500 group-hover:w-16 group-hover:bg-lamp" />
                  </Lit>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────── 03 · FAQ ───────── */}
      <section className="section border-y border-line bg-bg2">
        <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHead n="03" kicker={j.faqKicker[lang]} title={j.faqTitle[lang]} />
          <div className="grid gap-3">
            {j.faqs.map((f, i) => (
              <details key={i} className="group rounded-3xl border border-line bg-card transition-colors open:border-lamp/40" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-6 font-semibold [&::-webkit-details-marker]:hidden">
                  {f.q[lang]}
                  <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-bg2 text-lamp transition-transform duration-300 group-open:rotate-90">
                    <Icon name="chevronRight" size={18} />
                  </span>
                </summary>
                <p className="-mt-2 px-6 pb-6 leading-relaxed text-muted">{f.a[lang]}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Help band ───────── */}
      <section className="section">
        <div className="wrap">
          <Reveal>
            <div className="grain relative overflow-hidden rounded-5xl bg-vihara p-8 text-white sm:p-12">
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-lamp2 to-transparent" />
              <Wheel className="spin-slow pointer-events-none absolute -right-16 -top-16 h-72 w-72 text-lamp2 opacity-10" />
              <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_auto]">
                <div>
                  <span aria-hidden="true" className="mb-6 grid h-14 w-14 place-items-center rounded-3xl bg-gradient-to-br from-lamp2 to-lamp text-[#1b0f02] shadow-lg ring-4 ring-white/10"><Icon name="whatsapp" size={26} /></span>
                  <h2 className="title text-3xl text-white sm:text-4xl">{j.helpTitle[lang]}</h2>
                  <p className="mt-3 max-w-xl text-white/75">{j.helpText[lang]}</p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-lamp"><Icon name="whatsapp" size={18} /> {j.whatsapp[lang]}</a>
                  <Link href={href(lang, "/contact")} className="btn border border-white/25 bg-white/10 text-white backdrop-blur hover:bg-white/20"><Icon name="mail" size={18} /> {j.contact[lang]}</Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
