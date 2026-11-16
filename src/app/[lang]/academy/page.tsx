import type { Metadata } from "next";
import Link from "next/link";
import { products, ui } from "@/lib/content";
import { getLang, href } from "@/lib/i18n";
import { siteConfig } from "@/lib/site";
import { Icon } from "@/components/Icon";
import { PageHeader } from "@/components/PageHeader";
import { CourseExplorer } from "@/components/CourseExplorer";
import { ProductCard } from "@/components/ProductCard";

const NAS_PRODUCTS_URL = "https://nas.com/ymbafuturegen-academy/products";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = await getLang(params);
  return { title: ui.academy.title[lang], description: ui.academy.quote[lang] };
}

export default async function AcademyPage({ params }: { params: Promise<{ lang: string }> }) {
  const lang = await getLang(params);
  const t = ui.academy;
  const tp = ui.products;

  return (
    <>
      <PageHeader title={t.title[lang]} intro={t.quote[lang]} />

      <section className="wrap">
        <div className="surface max-w-3xl rounded-4xl p-6 text-lg sm:p-8">{t.intro[lang]}</div>
      </section>

      <section className="section">
        <div className="wrap">
          <CourseExplorer lang={lang} />
        </div>
      </section>

      <section className="section pt-0">
        <div className="wrap">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="display text-3xl sm:text-4xl">{tp.title[lang]}</h2>
            <p className="max-w-xl text-muted">{tp.intro[lang]}</p>
          </div>

          <ul className="mt-8 grid gap-6 md:grid-cols-2">
            {products.map((p) => (
              <li key={p.id}>
                <ProductCard product={p} lang={lang} />
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-4 rounded-4xl border border-line bg-card p-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl text-sm text-muted">{tp.hostedNote[lang]}</p>
            <a href={NAS_PRODUCTS_URL} target="_blank" rel="noopener noreferrer" className="btn btn-lamp">
              <Icon name="globe" size={18} />
              {tp.browseAll[lang]}
            </a>
          </div>
        </div>
      </section>

      <section className="pb-12">
        <div className="wrap">
          <h2 className="display text-3xl sm:text-4xl">{t.howTitle[lang]}</h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {t.steps.map((s, i) => (
              <li key={i} className="surface rounded-4xl p-6">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-lamp/20 text-lamp"><Icon name={s.icon} /></span>
                <h3 className="title mt-5 text-xl">{s.title[lang]}</h3>
                <p className="mt-2 text-muted">{s.text[lang]}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={siteConfig.appUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ink">{t.openDsms[lang]}</a>
            <Link href={href(lang, "/software")} className="btn btn-ghost">{ui.common.learnMore[lang]}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
