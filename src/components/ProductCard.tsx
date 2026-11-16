import Image from "next/image";
import type { Lang } from "@/lib/i18n";
import { ui, type Product } from "@/lib/content";
import { Icon } from "./Icon";

/**
 * Product card that previews a Nas.io product inside a small browser frame.
 * The whole card is a link: clicking anywhere opens the product on Nas.io.
 */
export function ProductCard({ product, lang }: { product: Product; lang: Lang }) {
  const t = ui.products;
  const itemsLabel = lang === "en" && product.items === 1 ? "item" : t.items[lang];
  const sectionsLabel = lang === "en" && product.sections === 1 ? "section" : t.sections[lang];

  return (
    <a
      href={product.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${product.title[lang]} — ${t.open[lang]}`}
      className="group surface flex h-full flex-col overflow-hidden rounded-4xl transition-transform duration-300 hover:-translate-y-1.5"
    >
      <div className="flex items-center gap-2 border-b border-line bg-bg2/70 px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </span>
        <span className="ml-1 flex min-w-0 flex-1 items-center gap-1.5 rounded-full border border-line bg-card px-3 py-1 text-[0.7rem] text-muted">
          <Icon name="globe" size={12} className="shrink-0" />
          <span className="truncate">nas.com/ymbafuturegen-academy</span>
        </span>
        <Icon name="arrowUpRight" size={14} className="shrink-0 text-muted" />
      </div>

      <div className="relative aspect-[16/9] overflow-hidden bg-bg2 [container-type:inline-size]">
        <Image
          src={product.cover}
          alt=""
          aria-hidden="true"
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
        <iframe
          src={product.url}
          title={`${product.title[lang]} — ${t.webview[lang]}`}
          loading="lazy"
          tabIndex={-1}
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute left-0 top-0 origin-top-left border-0 bg-white"
          style={{ width: 1200, height: 1400, transform: "scale(calc(100cqw / 1200px))" }}
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/0 to-black/0" />
        <span className="absolute left-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-[0.68rem] font-semibold text-white backdrop-blur">
          {t.webview[lang]}
        </span>
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#1b0f02] shadow-sm">
          <Icon name="arrowUpRight" size={14} />
          {t.open[lang]}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h2 className="title text-xl">{product.title[lang]}</h2>
        <p className="mt-2 line-clamp-3 text-sm text-muted">{product.description[lang]}</p>

        <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
          <span className="rounded-full border border-line bg-bg2 px-3 py-1">
            {product.items} {itemsLabel}
          </span>
          {product.sections ? (
            <span className="rounded-full border border-line bg-bg2 px-3 py-1">
              {product.sections} {sectionsLabel}
            </span>
          ) : null}
          <span className="rounded-full bg-lamp/20 px-3 py-1 text-fg">{t.free[lang]}</span>
        </div>

        <span className="btn btn-ink mt-5 w-full sm:w-auto">
          {t.getAccess[lang]}
          <Icon name="arrowUpRight" size={16} />
        </span>
      </div>
    </a>
  );
}
