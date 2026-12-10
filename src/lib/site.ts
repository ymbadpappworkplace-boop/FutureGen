import type { L } from "./i18n";
import type { IconName } from "@/components/Icon";

/**
 * Central site settings. Replace the placeholder values (marked TODO) before going live.
 */
export const siteConfig = {
  name: "YMBA FutureGen",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "futurgen@colomboymba.com",
  phone: "+94 11 000 0000", // TODO: official phone / WhatsApp number (the floating WhatsApp button uses it)
  address: { si: "කොළඹ, ශ්‍රී ලංකාව", en: "Colombo, Sri Lanka" } as L, // TODO
  // From the official overview document. Used by the AI assistant and its "talk to a person" link.
  postalAddress: "70, D.S. Senanayake Mawatha, Borella, Colombo 08, Sri Lanka",
  whatsappCommunity: "https://chat.whatsapp.com/GphvTmoIluBKwnn84xhO7P",
  academyUrl: "https://nas.com/ymbafuturegen-academy",
  parentUrl: "https://www.colomboymba.org/",
  social: {
    facebook: "https://www.facebook.com/", // TODO
    youtube: "https://www.youtube.com/", // TODO
  },
  appUrl: "https://example.com/dsms", // TODO: link to the DSMS app / sign-in
  donateUrl: process.env.NEXT_PUBLIC_DONATE_URL ?? "",
  // Zoom link for /events/worldwide. When empty, the page offers a WhatsApp request instead.
  worldwideZoomUrl: process.env.NEXT_PUBLIC_WORLDWIDE_ZOOM_URL ?? "",
  bank: {
    accountName: "Colombo Young Men's Buddhist Association", // TODO
    bank: "Your Bank", // TODO
    branch: "Your Branch", // TODO
    accountNo: "0000 0000 0000", // TODO
  },
};

export type NavKey = "events" | "blog" | "academy" | "software" | "community" | "about";

export const navItems: { key: NavKey; path: string; icon: IconName }[] = [
  { key: "events", path: "/events", icon: "calendar" },
  { key: "blog", path: "/blog", icon: "book" },
  { key: "academy", path: "/academy", icon: "cap" },
  { key: "software", path: "/software", icon: "smartphone" },
  { key: "community", path: "/community", icon: "users" },
  { key: "about", path: "/about", icon: "sparkles" },
];
