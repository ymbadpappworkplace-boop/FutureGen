"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import type { Lang } from "@/lib/i18n";
import { memberCategories, memberCopy as t, type Member } from "@/lib/members";
import { Icon } from "./Icon";
import { Wheel } from "./Logo";

const SOURCE = "https://www.colomboymba.org/organization";

const initials = (name: string) =>
  name.replace(/^(Most Venerable|Ven\.?|Mr\.?|Mrs\.?|Ms\.?)\s+/, "").split(" ").slice(0, 2).map((part) => part[0]).join("");

/**
 * A button that opens a member's profile in a modal dialog. Give it `className="after:absolute after:inset-0"`
 * inside a `relative` card to make the whole card clickable (stretched link pattern).
 */
export function ProfileButton({ member, lang, className = "", children }: { member: Member; lang: Lang; className?: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" aria-haspopup="dialog" onClick={() => setOpen(true)} className={className}>
        {children}
      </button>
      {open && createPortal(<ProfileDialog member={member} lang={lang} onClose={() => setOpen(false)} />, document.body)}
    </>
  );
}

function ProfileDialog({ member, lang, onClose }: { member: Member; lang: Lang; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = `profile-${member.id}`;
  const bio = member.bio?.[lang] ?? [];
  const lists = member.lists ?? [];
  const sparse = !lists.length;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    dialog.showModal();
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
      if (dialog.open) dialog.close();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      // dev Strict Mode runs the effect twice: the first cleanup's async "close" event lands after
      // showModal() has reopened the dialog, so only treat it as a real close when it is shut
      onClose={(e) => { if (!e.currentTarget.open) onClose(); }}
      onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
      className="profile-dialog m-auto max-h-[calc(100dvh-1.5rem)] w-[min(60rem,calc(100%-1.5rem))] overflow-y-auto overscroll-contain rounded-4xl border border-line bg-card p-0 text-fg shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm md:overflow-hidden"
    >
      {/* zero-height sticky row: the close button stays at the dialog's top-right even while it scrolls */}
      <div className="sticky top-0 z-20 flex h-0 justify-end">
        <button type="button" onClick={() => ref.current?.close()} aria-label={t.close[lang]} className="icon-btn mr-4 mt-4 border border-line bg-card/90 shadow-md backdrop-blur">
          <Icon name="x" size={20} />
        </button>
      </div>
      {/* phones: the whole dialog scrolls (photo, then details); md+: side by side, the details column scrolls */}
      <div className="grid md:grid-cols-[19rem_1fr]">
        {/* Portrait panel */}
        <div className="relative h-56 overflow-hidden bg-gradient-to-br from-lamp/30 via-bg2 to-gen/20 min-[400px]:h-64 sm:h-80 md:h-auto md:min-h-[min(32rem,calc(100dvh-1.5rem))]">
          <Wheel className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 text-lamp opacity-10" />
          {member.image ? (
            <Image src={member.image} alt={member.name[lang]} fill sizes="(min-width: 768px) 19rem, 100vw" className="object-cover object-top" />
          ) : (
            <div aria-hidden="true" className="absolute inset-0 grid place-items-center">
              <span className="grid h-32 w-32 place-items-center rounded-full bg-gradient-to-br from-lamp2 to-lamp p-[3px] shadow-lg shadow-lamp/20">
                <span className="grid h-full w-full place-items-center rounded-full bg-card text-4xl font-semibold">{initials(member.name.en)}</span>
              </span>
            </div>
          )}
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/50 to-transparent" />
          {member.category && (
            <span className="absolute bottom-4 left-4 rounded-full bg-black/40 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
              {memberCategories[member.category][lang]}
            </span>
          )}
        </div>

        {/* Details */}
        <div className="relative p-6 sm:p-9 md:max-h-[calc(100dvh-1.5rem)] md:overflow-y-auto md:overscroll-contain">
          <p className="flex items-center gap-3 pr-12 text-sm font-semibold uppercase tracking-[0.18em] text-lamp">
            <span aria-hidden="true" className="h-px w-8 bg-lamp/60" />
            {t.about[lang]}
          </p>
          <h2 id={titleId} className="title mt-4 pr-10 text-3xl sm:text-4xl">{member.name[lang]}</h2>
          <p className="mt-2 font-semibold text-lamp">{member.role[lang]}</p>

          <div className="mt-6 space-y-4 leading-relaxed text-muted">
            {bio.map((p, i) => <p key={i}>{p}</p>)}
          </div>

          {lists.length > 0 && (
            <div className="mt-8 grid gap-5 lg:grid-cols-2">
              {lists.map((list) => (
                <section key={list.title.en} className="rounded-3xl border border-line bg-bg2 p-5">
                  <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-fg">{list.title[lang]}</h3>
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
                    {list.items.map((item) => (
                      <li key={item.en} className="flex gap-3">
                        <span aria-hidden="true" className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-lamp/15 text-lamp"><Icon name="check" size={12} /></span>
                        <span>{item[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          )}

          {sparse && (
            <p className="mt-8 flex items-center gap-3 rounded-3xl border border-dashed border-line px-5 py-4 text-sm text-muted">
              <Icon name="sparkles" size={18} className="shrink-0 text-lamp" />
              {t.profilePending[lang]}
            </p>
          )}

          <a href={SOURCE} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-lamp">
            {t.source[lang]} <Icon name="arrowUpRight" size={16} />
          </a>
        </div>
      </div>
    </dialog>
  );
}
