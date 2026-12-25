"use client";

import { useState } from "react";
import type { FaqItem } from "@pestiro/contracts";
import { FAQView } from "@/views/FAQView";
import { useSiteInfo } from "@/components/shell/SiteInfoProvider";
import { richPh } from "@/lib/css";

const chip = (on: boolean) =>
  "min-height:44px;padding:0 20px;border-radius:999px;cursor:pointer;font:700 14px Vazirmatn,sans-serif;" +
  (on
    ? "background:#2B3122;color:#F8F7F1;border:1px solid #2B3122"
    : "background:rgba(255,255,255,.6);color:#2B3122;border:1px solid rgba(185,151,86,.45)");

/** سوالات و دسته‌ها از پنل («صفحه‌های محتوا» → سوالات متداول). */
export function FAQPage({ items }: { items: FaqItem[] }) {
  const [c, setC] = useState(-1);
  const { info } = useSiteInfo();
  const cats = [...new Set(items.map((x) => x.category ?? "").filter(Boolean))];
  const hours = info?.businessHours?.length
    ? info.businessHours.map((h) => `${h.day}: ${h.time}`).join(" · ")
    : null;
  const v = {
    cats: ["همه", ...cats].map((x, i) => ({
      fa: x,
      sel: c === i - 1,
      style: chip(c === i - 1),
      pick: () => setC(i - 1),
    })),
    qs: items
      .filter((x) => c < 0 || x.category === cats[c])
      .map((x) => ({
        key: x.id,
        q: x.question,
        a: richPh(x.answer),
        cat: x.category ?? "",
      })),
    slots: { "ساعات پاسخ‌گویی": hours },
  };
  return <FAQView v={v} />;
}
