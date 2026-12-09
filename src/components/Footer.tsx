import Link from "next/link";
import { href, type Lang } from "@/lib/i18n";
import { ui } from "@/lib/content";
import { navItems, siteConfig } from "@/lib/site";
import { Icon } from "./Icon";
import { Logo } from "./Logo";

/**
 * Compact footer bar. The "More" toggle (a native <details>) slides open the full footer
 * (slogan, explore links, contact details) below the bar; no client JS needed.
 */
export function Footer({ lang }: { lang: Lang }) {
  const t = ui.footer;
  return (
    <footer className="group/f relative mt-10 border-t border-line bg-bg2/50 pb-[calc(6.5rem+env(safe-area-inset-bottom))] pt-5 lg:pb-5">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 mx-auto h-px w-1/3 bg-gradient-to-r from-transparent via-lamp/60 to-transparent" />

      {/* compact bar */}
      <div className="wrap flex flex-wrap items-center gap-x-6 gap-y-3">
        <div className="origin-left scale-90"><Logo lang={lang} /></div>
        <p className="order-last w-full text-xs text-muted md:order-none md:w-auto md:flex-1">
          © {new Date().getFullYear()} {ui.site.org[lang]}. {t.rights[lang]}
        </p>
        <div className="ml-auto flex items-center gap-2">
          <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="icon-btn h-9 w-9 border border-line">
            <Icon name="facebook" size={16} />
          </a>
          <a href={siteConfig.social.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="icon-btn h-9 w-9 border border-line">
            <Icon name="youtube" size={16} />
          </a>
          <a href="#main" aria-label={t.top[lang]} title={t.top[lang]} className="icon-btn h-9 w-9 border border-line">
            <Icon name="arrowRight" size={15} className="-rotate-90" />
          </a>
          <details className="group">
            <summary className="flex min-h-9 cursor-pointer list-none items-center gap-1.5 rounded-full border border-line bg-card px-4 text-xs font-semibold transition-colors hover:border-lamp/60 [&::-webkit-details-marker]:hidden">
              <span className="group-open:hidden">{t.more[lang]}</span>
              <span className="hidden group-open:inline">{t.less[lang]}</span>
              <Icon name="chevronRight" size={14} className="-rotate-90 transition-transform duration-300 group-open:rotate-90" />
            </summary>
          </details>
        </div>
      </div>

      {/* full footer, revealed when the toggle is open */}
      <div className="invisible grid grid-rows-[0fr] opacity-0 transition-all duration-500 ease-out group-has-[details[open]]/f:visible group-has-[details[open]]/f:grid-rows-[1fr] group-has-[details[open]]/f:opacity-100">
        <div className="overflow-hidden">
          <div className="wrap mt-5 grid gap-10 border-t border-line pt-8 pb-3 sm:grid-cols-2 lg:grid-cols-[1.25fr_1fr_1fr] lg:gap-16">
            <div className="sm:col-span-2 lg:col-span-1">
              <p className="max-w-sm text-sm leading-relaxed text-fg/80">{ui.site.slogan[lang]}.</p>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-muted">{ui.site.org[lang]}</p>
            </div>

            <nav aria-label={t.explore[lang]}>
              <h2 className="text-sm font-semibold tracking-wide">{t.explore[lang]}</h2>
              <ul className="mt-4 grid grid-cols-2 gap-x-5 gap-y-1 text-sm text-muted">
                {[...navItems.map((n) => ({ key: n.key, path: n.path })), { key: "donate" as const, path: "/donate" }].map((n) => (
                  <li key={n.key}>
                    <Link href={href(lang, n.path)} className="inline-flex min-h-9 items-center transition-colors hover:text-fg">
                      {ui.nav[n.key][lang]}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className="text-sm font-semibold tracking-wide">{t.connect[lang]}</h2>
              <ul className="mt-4 grid gap-3.5 text-sm text-muted">
                <li>
                  <a href={`mailto:${siteConfig.email}`} className="inline-flex max-w-full items-center gap-3 transition-colors hover:text-fg">
                    <Icon name="mail" size={17} className="shrink-0" /> <span className="break-all">{siteConfig.email}</span>
                  </a>
                </li>
                <li><a href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`} className="inline-flex items-center gap-3 transition-colors hover:text-fg"><Icon name="phone" size={17} className="shrink-0" /> {siteConfig.phone}</a></li>
                <li className="inline-flex items-start gap-3"><Icon name="pin" size={17} className="mt-0.5 shrink-0" /> {siteConfig.address[lang]}</li>
                <li>
                  <Link href={href(lang, "/contact")} className="inline-flex min-h-9 items-center gap-3 rounded-full border border-line bg-card px-4 text-xs font-semibold text-fg transition-colors hover:border-lamp/60">{ui.nav.contact[lang]} <Icon name="arrowUpRight" size={15} /></Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
