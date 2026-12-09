import { ui } from "@/lib/content";
import type { Lang } from "@/lib/i18n";
import { siteConfig } from "@/lib/site";

/**
 * Site-wide floating WhatsApp contact, bottom-right (the convention visitors expect).
 * On phones it sits above the tab bar; on desktop a label slides out on hover/focus.
 */
export function WhatsAppButton({ lang }: { lang: Lang }) {
  const url = `https://wa.me/${siteConfig.phone.replace(/\D/g, "")}`;
  const label = ui.common.whatsapp[lang];

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="group fixed right-4 z-40 flex items-center gap-0 rounded-full bg-[#25D366] p-3 text-white shadow-[0_12px_32px_-10px_rgba(18,140,126,0.75)] ring-1 ring-black/5 transition-all duration-300 hover:gap-2.5 hover:bg-[#1ebe5b] hover:pr-5 focus-visible:gap-2.5 focus-visible:pr-5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40 bottom-[calc(max(0.75rem,env(safe-area-inset-bottom))+5.25rem)] lg:bottom-6 lg:right-6"
    >
      <svg viewBox="0 0 24 24" width={28} height={28} aria-hidden="true" className="shrink-0">
        <path
          fill="currentColor"
          d="M20.5 11.8a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.3-4.7a8.5 8.5 0 1 1 16.2-4z"
        />
        <path
          fill="#25D366"
          d="M8.2 7.6c.2-.5.5-.5.8-.5h.4c.2 0 .4.1.5.4l.8 2c.1.3.1.5-.1.7l-.7.8c-.2.2-.1.4 0 .6.5 1 1.3 1.8 2.3 2.3.2.1.4.2.6 0l.9-1c.2-.2.4-.3.7-.2l1.9.9c.3.1.5.3.5.5 0 .3-.2 1.4-.9 1.9-.6.5-1.4.8-2.5.5-1.1-.3-2.5-.9-4.1-2.3-1.3-1.2-2.2-2.7-2.5-3.7-.3-1-.1-2.2.4-2.9z"
        />
      </svg>
      <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold opacity-0 transition-all duration-300 group-hover:max-w-[14rem] group-hover:opacity-100 group-focus-visible:max-w-[14rem] group-focus-visible:opacity-100 lg:inline">
        {ui.common.whatsappShort[lang]}
      </span>
    </a>
  );
}
