import type { ReactNode } from "react";

/** Numbered section heading: "01 · Kicker", title, optional text and an action (button) on the right. */
export function SectionHead({ n, kicker, title, text, action, id, center = false, tone = "default" }: {
  n: string;
  kicker: string;
  title: string;
  text?: string;
  action?: ReactNode;
  id?: string;
  center?: boolean;
  tone?: "default" | "light";
}) {
  const accent = tone === "light" ? "text-lamp2" : "text-lamp";
  const rule = tone === "light" ? "bg-lamp2/60" : "bg-lamp/60";
  return (
    <div className={`flex flex-col gap-6 ${center ? "items-center text-center" : "lg:flex-row lg:items-end lg:justify-between"}`}>
      <div className="max-w-2xl">
        <p className={`flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] ${accent} ${center ? "justify-center" : ""}`}>
          <span aria-hidden="true" className={`h-px w-8 ${rule}`} />
          {n} · {kicker}
          {center && <span aria-hidden="true" className={`h-px w-8 ${rule}`} />}
        </p>
        <h2 id={id} className="title mt-4 text-3xl sm:text-4xl lg:text-5xl">{title}</h2>
        {text && <p className={`mt-4 text-base leading-relaxed sm:text-lg ${tone === "light" ? "text-white/75" : "text-muted"}`}>{text}</p>}
      </div>
      {action}
    </div>
  );
}
