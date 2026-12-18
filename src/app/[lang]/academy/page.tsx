import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { courses, products, ui } from "@/lib/content";
import { getLang, href } from "@/lib/i18n";
import { siteConfig } from "@/lib/site";
import { Icon } from "@/components/Icon";
import { CourseExplorer } from "@/components/CourseExplorer";
import { ProductCard } from "@/components/ProductCard";
import { Book } from "@/components/Cover";
import { Wheel } from "@/components/Logo";
import { Reveal } from "@/components/Reveal";

const NAS_PRODUCTS_URL = "https://nas.com/ymbafuturegen-academy/products";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = await getLang(params);
  return { title: ui.academy.title[lang], description: ui.academy.quote[lang] };
}

function SectionTitle({ children, aside }: { children: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <Reveal className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <h2 className="display flex items-center gap-4 text-3xl sm:text-5xl">
        <span aria-hidden="true" className="h-10 w-1.5 shrink-0 rounded-full bg-gradient-to-b from-lamp to-vihara" />
        {children}
      </h2>
      {aside && <p className="max-w-xl text-muted">{aside}</p>}
    </Reveal>
  );
}

export default async function AcademyPage({ params }: { params: Promise<{ lang: string }> }) {
  const lang = await getLang(params);
  const t = ui.academy;
  const tp = ui.products;
  const fan = courses.slice(0, 3);
  const stats = [
    { n: courses.filter((c) => c.kind === "course").length, label: t.kind.course[lang], icon: "cap" as const },
    { n: courses.filter((c) => c.kind === "pdf").length, label: t.kind.pdf[lang], icon: "book" as const },
    { n: products.length, label: tp.title[lang], icon: "sparkles" as const },
  ];

  return (
    <>
      {/* Hero */}
      <header className="relative overflow-hidden pb-14 pt-32 sm:pb-20 sm:pt-40">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[560px]" style={{ background: "radial-gradient(50% 70% at 75% 10%, var(--glow), transparent 70%)" }} />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:radial-gradient(var(--line)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" />
        <div className="wrap relative grid items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <h1 className="display text-[2.6rem] leading-[1.05] sm:text-7xl">
              <span className="text-gradient">{t.title[lang]}</span>
            </h1>
            <blockquote className="relative mt-8 max-w-xl border-l-2 border-lamp/60 pl-6 text-lg text-muted sm:text-xl">
              {t.quote[lang]}
            </blockquote>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href={NAS_PRODUCTS_URL} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                <Icon name="globe" size={18} /> {tp.browseAll[lang]}
              </a>
            </div>
          </div>

          {/* fanned book stack */}
          <div aria-hidden="true" className="relative mx-auto hidden h-[24rem] w-full max-w-md sm:block">
            <div className="absolute inset-10 rounded-full bg-lamp/25 blur-3xl" />
            <Wheel className="spin-slow absolute left-1/2 top-1/2 h-[22rem] w-[22rem] -translate-x-1/2 -translate-y-1/2 text-lamp opacity-10" />
            {fan.map((c, i) => (
              <div
                key={c.id}
                className="absolute left-1/2 top-1/2 w-44"
                style={{
                  transform: `translate(-50%, -50%) translateX(${(i - 1) * 7.5}rem) rotate(${(i - 1) * 9}deg)`,
                  zIndex: i === 1 ? 3 : 1,
                }}
              >
                <div style={{ transform: `translateY(${i === 1 ? -1.25 : 0.75}rem) scale(${i === 1 ? 1.08 : 0.94})` }}>
                  <div className="float-y" style={{ animationDelay: `${i * -1.6}s` }}>
                    <Book seed={c.seed} title={c.title[lang]} badge={c.kind === "pdf" ? "PDF" : undefined} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Intro + stats */}
      <section className="wrap">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#5c0f14] via-[#3a0a0e] to-[#1b0f02] p-7 text-[#ffe9b8] shadow-2xl sm:p-10">
            <Wheel className="spin-slow absolute -bottom-24 -right-20 h-80 w-80 opacity-10" />
            <div className="relative grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
              <p className="text-lg leading-relaxed sm:text-xl">{t.intro[lang]}</p>
              <ul className="grid gap-3 min-[480px]:grid-cols-3">
                {stats.map((s) => (
                  <li key={s.label} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur min-[480px]:block min-[480px]:p-4 min-[480px]:text-center">
                    <Icon name={s.icon} size={20} className="shrink-0 text-lamp min-[480px]:mx-auto" />
                    <p className="text-2xl font-bold tabular-nums text-white min-[480px]:mt-2 min-[480px]:text-3xl">{s.n}</p>
                    <p className="text-sm leading-snug opacity-80 min-[480px]:mt-1 min-[480px]:text-xs">{s.label}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Courses */}
      <section className="section">
        <div className="wrap">
          <CourseExplorer lang={lang} />
        </div>
      </section>

      {/* Products */}
      <section className="section pt-0">
        <div className="wrap">
          <SectionTitle aside={tp.intro[lang]}>{tp.title[lang]}</SectionTitle>

          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {products.map((p, i) => (
              <li key={p.id}>
                <Reveal delay={i * 120} className="h-full">
                  <ProductCard product={p} lang={lang} />
                </Reveal>
              </li>
            ))}
          </ul>

          <div className="relative mt-8 overflow-hidden rounded-[2rem] bg-gradient-to-r from-[#06306b] via-[#0057b8] to-[#3b78e8] p-6 text-white sm:p-8">
            <div aria-hidden="true" className="absolute -right-10 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
            <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex max-w-2xl items-start gap-4 text-[0.95rem] text-white/90">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/15"><Icon name="globe" size={20} /></span>
                {tp.hostedNote[lang]}
              </p>
              <a href={NAS_PRODUCTS_URL} target="_blank" rel="noopener noreferrer" className="btn shrink-0 bg-white text-[#06306b] hover:bg-lamp hover:text-[#1b0f02]">
                {tp.browseAll[lang]}
                <Icon name="arrowUpRight" size={18} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section pt-0">
        <div className="wrap">
          <SectionTitle>{t.howTitle[lang]}</SectionTitle>
          <ol className="relative mt-12 grid gap-6 md:grid-cols-3">
            {t.steps.map((s, i) => (
              <li key={i} className="relative">
                <Reveal delay={i * 140} className="h-full">
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-4xl border border-line bg-card p-2 transition-all duration-300 hover:-translate-y-1.5 hover:border-lamp/50 hover:shadow-2xl hover:shadow-lamp/10">
                    {/* photo header */}
                    <div className="relative aspect-[16/11] overflow-hidden rounded-[1.6rem] bg-bg2">
                      <Image src={s.image} alt="" fill sizes="(min-width: 768px) 24rem, 100vw" style={{ objectPosition: s.focus }} className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-105" />
                      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/5 to-transparent" />
                      <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-black/40 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                        <span className="grid h-5 w-5 place-items-center rounded-full bg-gradient-to-br from-lamp2 to-lamp text-[0.7rem] font-bold tabular-nums text-[#1b0f02]">{i + 1}</span>
                        <span aria-hidden="true">/ {t.steps.length}</span>
                      </span>
                    </div>

                    <div className="relative flex flex-1 flex-col px-5 pb-6 sm:px-6">
                      <span aria-hidden="true" className="-mt-7 grid h-14 w-14 place-items-center rounded-3xl border-4 border-card bg-gradient-to-br from-lamp2 to-lamp text-[#1b0f02] shadow-lg shadow-lamp/25 transition-transform duration-300 motion-safe:group-hover:-rotate-6">
                        <Icon name={s.icon} size={24} />
                      </span>
                      <h3 className="title mt-4 text-xl sm:text-2xl">{s.title[lang]}</h3>
                      <p className="mt-2 leading-relaxed text-muted">{s.text[lang]}</p>
                    </div>
                  </article>
                </Reveal>
                {/* arrow between steps */}
                {i < t.steps.length - 1 && (
                  <span aria-hidden="true" className="absolute -right-[1.875rem] top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-line bg-card text-lamp shadow-md md:grid">
                    <Icon name="chevronRight" size={18} />
                  </span>
                )}
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a href={siteConfig.appUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ink">{t.openDsms[lang]}</a>
            <Link href={href(lang, "/software")} className="btn btn-ghost">{ui.common.learnMore[lang]}</Link>
          </div>
        </div>
      </section>
      <div className="pb-8" />
    </>
  );
}
