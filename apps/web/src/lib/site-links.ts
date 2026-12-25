import type { SiteInfo } from "@pestiro/contracts";

/** لینک شبکه‌ها/تماس از تنظیمات سایت؛ خالی = «#» تا مدیر از پنل پر کند. */
export function siteLinks(info: SiteInfo | null) {
  const ig = info?.socials.instagram;
  const tg = info?.socials.telegram;
  return {
    instagram: ig
      ? ig.startsWith("http")
        ? ig
        : `https://instagram.com/${ig.replace(/^@/, "")}`
      : "#",
    instagramHandle: ig
      ? `@${ig
          .replace(/^https?:\/\/(www\.)?instagram\.com\//, "")
          .replace(/^@/, "")
          .replace(/\/$/, "")}`
      : null,
    telegram: tg
      ? tg.startsWith("http")
        ? tg
        : `https://t.me/${tg.replace(/^@/, "")}`
      : "#",
    phone: info?.phone?.href ?? "/contact",
    phoneDisplay: info?.phone?.display ?? null,
    email: info?.email ?? null,
  };
}
