import Image from "next/image";
import Link from "next/link";
import { href, type Lang } from "@/lib/i18n";
import { ui } from "@/lib/content";
import { leadership, memberCopy, portrait, type Member } from "@/lib/members";
import { Icon } from "./Icon";
import { Wheel } from "./Logo";
import { ProfileButton } from "./ProfileButton";

// Stretched button: the whole person block opens the profile popup.
const stretch = "after:absolute after:inset-0 after:z-10 after:rounded-4xl after:content-[''] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-lamp";
const short = (role: string) => role.split(" — ")[0];

function Photo({ m, lang, sizes }: { m: Member; lang: Lang; sizes: string }) {
  const p = portrait(m);
  return (
    <div className="relative aspect-square overflow-hidden rounded-full bg-gradient-to-br from-lamp/20 via-bg2 to-gen/15">
      {m.image && (
        <div className="absolute inset-0" style={p.zoom}>
          <Image src={m.image} alt={m.name[lang]} fill sizes={sizes} style={p.img} className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-105" />
        </div>
      )}
    </div>
  );
}

/** Home and About leadership: the President featured, then the other leaders in `leadership` order. Each opens a profile popup. */
export function Leaders({ lang }: { lang: Lang }) {
  const [president, ...rest] = leadership;
  return (
    <div>
      {president && (
        <article className="group relative mx-auto flex max-w-2xl flex-col items-center gap-6 overflow-hidden rounded-4xl border border-lamp/40 bg-card p-6 text-center shadow-lg shadow-lamp/5 transition-all duration-300 hover:-translate-y-1 hover:border-lamp/70 hover:shadow-xl sm:flex-row sm:gap-8 sm:p-7 sm:text-left">
          <Wheel className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 text-lamp opacity-[0.07]" />
          <div className="relative w-36 shrink-0 rounded-full bg-gradient-to-br from-lamp2 via-lamp to-lamp2/40 p-[3px] shadow-xl shadow-lamp/20 sm:w-40">
            <div className="rounded-full bg-card p-1"><Photo m={president} lang={lang} sizes="160px" /></div>
          </div>
          <div className="relative min-w-0 flex-1">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-lamp">{short(president.role[lang])}</p>
            <h3 className="title mt-2 text-2xl sm:text-3xl">
              <ProfileButton member={president} lang={lang} className={`${stretch} text-center sm:text-left`}>{president.name[lang]}</ProfileButton>
            </h3>
            {president.bio && <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted">{president.bio[lang][0]}</p>}
            <span aria-hidden="true" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-lamp">
              {memberCopy.open[lang]} <Icon name="arrowRight" size={16} className="transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </article>
      )}

      <ul className="mt-12 flex flex-wrap justify-center gap-y-10">
        {rest.map((m) => (
          <li key={m.id} className="w-1/2 px-2 sm:w-1/3 sm:px-4 lg:w-1/5">
            <article className="group relative flex flex-col items-center rounded-4xl px-2 py-3 text-center">
              <div className="relative w-full max-w-[9.5rem] rounded-full border border-lamp/30 p-1.5 transition-colors duration-300 group-hover:border-lamp/80">
                <div className="shadow-[0_12px_30px_-15px_rgba(66,28,13,0.45)] rounded-full ring-1 ring-line"><Photo m={m} lang={lang} sizes="152px" /></div>
                <span aria-hidden="true" className="absolute -bottom-1 left-1/2 h-1.5 w-6 -translate-x-1/2 rounded-full border-2 border-bg bg-lamp transition-all duration-300 group-hover:w-10" />
              </div>
              <p className="mt-5 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-lamp">{short(m.role[lang])}</p>
              <h3 className="mt-1.5 text-base font-semibold leading-snug">
                <ProfileButton member={m} lang={lang} className={stretch}>{m.name[lang]}</ProfileButton>
              </h3>
            </article>
          </li>
        ))}
      </ul>

      <div className="mt-10 text-center">
        <Link href={href(lang, "/community")} className="btn btn-ghost">
          {ui.home.leadersCta[lang]} <Icon name="arrowRight" size={18} />
        </Link>
      </div>
    </div>
  );
}
