"use client";

import { useRef, useState } from "react";
import { ContactView } from "@/views/ContactView";
import { useSiteInfo } from "@/components/shell/SiteInfoProvider";
import { siteLinks } from "@/lib/site-links";
import { field, MOBILE_RE, normalizeMobile, postJSON } from "@/lib/forms";

const TOPICS = ["پرسش درباره‌ی محصول", "پیگیری سفارش", "همکاری عمده", "سایر"];
const chip = (on: boolean) =>
  "min-height:44px;padding:0 18px;border-radius:999px;cursor:pointer;font:700 14px Vazirmatn,sans-serif;transition:all .3s;" +
  (on
    ? "background:#2B3122;color:#F8F7F1;border:1px solid #2B3122"
    : "background:rgba(255,255,255,.65);color:#2B3122;border:1px solid rgba(185,151,86,.45)");

export function ContactPage() {
  const root = useRef<HTMLDivElement>(null);
  const { info } = useSiteInfo();
  const links = siteLinks(info);
  const [t, setT] = useState(0);
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit() {
    const name = field(root.current, "نام و نام خانوادگی");
    const phone = normalizeMobile(field(root.current, "شماره موبایل"));
    const message = field(root.current, "پیام شما");
    if (name.length < 2) return setError("نام و نام خانوادگی را وارد کنید.");
    if (!MOBILE_RE.test(phone))
      return setError("شماره موبایل را به شکل ۰۹xxxxxxxxx وارد کنید.");
    if (message.length < 10) return setError("متن پیام دست‌کم ۱۰ حرف باشد.");
    setBusy(true);
    setError(null);
    const res = await postJSON("contact", {
      name,
      phone,
      topic: TOPICS[t],
      message,
    });
    setBusy(false);
    if (res.ok) setSent(true);
    else setError(res.message);
  }

  const hours = info?.businessHours?.length
    ? info.businessHours.map((h) => `${h.day}: ${h.time}`).join(" · ")
    : null;
  const v = {
    topics: TOPICS.map((x, i) => ({
      fa: x,
      sel: t === i,
      style: chip(t === i),
      pick: () => setT(i),
    })),
    isB2b: t === 2,
    open: !sent,
    sent,
    busy,
    error,
    submit: () => void submit(),
    reset: () => {
      setSent(false);
      setError(null);
    },
    slots: {
      "شماره تماس": links.phoneDisplay ? (
        <a href={links.phone} dir="ltr">
          {links.phoneDisplay}
        </a>
      ) : null,
      "@آیدی اینستاگرام": links.instagramHandle ? (
        <a
          href={links.instagram}
          target="_blank"
          rel="noopener noreferrer"
          dir="ltr"
        >
          {links.instagramHandle}
        </a>
      ) : null,
      ایمیل: links.email ? (
        <a href={`mailto:${links.email}`} dir="ltr">
          {links.email}
        </a>
      ) : null,
      "روزها و ساعت‌ها": hours,
      "ساعات پاسخ‌گویی": hours,
      "نشانی دقیق دفتر": info?.addresses?.[0]?.address ?? null,
    },
  };
  return (
    <div ref={root}>
      <ContactView v={v} />
    </div>
  );
}
