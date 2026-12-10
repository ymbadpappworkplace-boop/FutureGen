"use client";

import { useState, type FormEvent } from "react";
import type { Lang } from "@/lib/i18n";
import { ui } from "@/lib/content";
import { Icon } from "./Icon";

type State = "idle" | "sending" | "ok" | "error";

const Req = () => <span aria-hidden="true" className="text-lamp"> *</span>;

export function ContactForm({ lang, type }: { lang: Lang; type: "contact" | "membership" }) {
  const t = ui.contact;
  const j = t.join;
  const [state, setState] = useState<State>("idle");
  const isContact = type === "contact";

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget; // capture before the first await
    const data = Object.fromEntries(new FormData(form).entries());
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, ...data }),
      });
      if (!res.ok) throw new Error("request failed");
      form.reset();
      setState("ok");
    } catch {
      setState("error");
    }
  }

  const card = "relative overflow-hidden rounded-4xl border border-line bg-card shadow-xl";
  const bar = <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-lamp2 via-lamp to-lamp2" />;

  if (state === "ok") {
    return (
      <div role="status" className={`${card} px-8 py-14 text-center`}>
        {bar}
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-lamp2 to-lamp text-[#1b0f02] shadow-lg shadow-lamp/30">
          <Icon name="check" size={30} />
        </span>
        {isContact ? (
          <p className="mt-6 text-lg font-semibold">{t.success[lang]}</p>
        ) : (
          <>
            <p className="title mt-6 text-2xl">{j.successTitle[lang]}</p>
            <p className="mx-auto mt-3 max-w-sm text-muted">{j.successText[lang]}</p>
          </>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className={`${card} grid gap-5 p-6 sm:p-8`}>
      {bar}
      {!isContact && (
        <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
          <div>
            <h2 className="title text-2xl">{j.formTitle[lang]}</h2>
            <p className="mt-1 text-sm text-muted">{j.formHint[lang]}</p>
          </div>
          <span aria-hidden="true" className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-lamp/15 text-lamp"><Icon name="user" size={22} /></span>
        </div>
      )}

      <label className="grid gap-2 text-sm font-medium">
        <span>{t.name[lang]}<Req /></span>
        <input name="name" required minLength={2} autoComplete="name" className="field" />
      </label>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium">
          <span>{t.email[lang]}<Req /></span>
          <input name="email" type="email" required autoComplete="email" className="field" />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          {t.phone[lang]}
          <input name="phone" type="tel" autoComplete="tel" className="field" />
        </label>
      </div>

      {isContact ? (
        <label className="grid gap-2 text-sm font-medium">
          {t.interest[lang]}
          <select name="interest" className="field" defaultValue="general">
            {t.interests.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label[lang]}
              </option>
            ))}
          </select>
        </label>
      ) : (
        <fieldset className="grid gap-3">
          <legend className="mb-2 text-sm font-medium">{j.interestLabel[lang]}</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {j.interests.map((o, i) => (
              <label key={o.value} className="cursor-pointer">
                <input type="radio" name="interest" value={o.value} defaultChecked={i === 0} className="peer sr-only" />
                <span className="flex min-h-11 items-center gap-3 rounded-2xl border border-line bg-bg2 px-4 py-2.5 text-sm font-semibold text-muted transition-colors hover:border-lamp/50 hover:text-fg peer-checked:border-lamp peer-checked:bg-lamp/10 peer-checked:text-fg peer-focus-visible:ring-2 peer-focus-visible:ring-lamp peer-checked:[&>i]:border-[5px] peer-checked:[&>i]:border-lamp">
                  <i aria-hidden="true" className="grid h-4 w-4 shrink-0 place-items-center rounded-full border-2 border-line not-italic" />
                  {o.label[lang]}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <label className="grid gap-2 text-sm font-medium">
        {isContact ? <span>{t.message[lang]}<Req /></span> : j.message[lang]}
        <textarea name="message" required={isContact} rows={isContact ? 5 : 3} className="field resize-y" />
      </label>

      {/* honeypot: hidden from people, irresistible to bots */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />

      {state === "error" && (
        <p role="alert" className="rounded-2xl bg-red-500/10 px-4 py-3 text-sm font-medium text-red-600 dark:text-red-400">
          {t.error[lang]}
        </p>
      )}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={state === "sending"} className="btn btn-lamp group w-full disabled:opacity-60 sm:w-auto">
          {state === "sending" ? t.sending[lang] : isContact ? t.send[lang] : t.joinSend[lang]}
          {state !== "sending" && <Icon name="arrowRight" size={18} className="transition-transform motion-safe:group-hover:translate-x-1" />}
        </button>
        {!isContact && (
          <p className="flex items-start gap-2 text-xs leading-relaxed text-muted sm:max-w-[16rem]">
            <Icon name="check" size={14} className="mt-0.5 shrink-0 text-lamp" />
            {j.privacy[lang]}
          </p>
        )}
      </div>
    </form>
  );
}
