"use client";

import { useState } from "react";
import type { LegalDocument } from "@pestiro/contracts";
import { LegalView } from "@/views/LegalView";
import { richPh } from "@/lib/css";

const tb = (on: boolean) =>
  "min-height:44px;padding:0 clamp(12px,2.4vw,22px);border:0;border-radius:999px;cursor:pointer;font:700 14px Vazirmatn,sans-serif;transition:all .35s;" +
  (on
    ? "background:#2B3122;color:#F8F7F1"
    : "background:transparent;color:#4F5840");

const KICK: Record<string, string> = {
  terms: "TERMS",
  privacy: "PRIVACY",
  shipping: "SHIPPING & RETURNS",
  returns: "RETURNS",
  warranty: "QUALITY",
};

/** متن قوانین از پنل («صفحه‌های محتوا» → قوانین و اسناد). سند خالی پنهان است. */
export function LegalPage({
  docs,
  initialTab,
}: {
  docs: LegalDocument[];
  initialTab: number;
}) {
  const [t, setT] = useState(initialTab);
  const cur = docs[t];
  const pick = (i: number) => {
    setT(i);
    window.history.replaceState(null, "", `/legal?tab=${docs[i]!.key}`);
  };
  const secs = (cur?.blocks ?? []).flatMap((b, i) =>
    b.heading || b.paragraphs.length
      ? [
          {
            key: i,
            t: b.heading,
            d: richPh(b.paragraphs.join("\n\n")),
            n: String(i + 1).padStart(2, "0"),
            id: `l${t}-${i}`,
          },
        ]
      : [],
  );
  const v = {
    tabs: docs.map((x, i) => ({
      key: x.key,
      fa: x.title,
      sel: t === i,
      style: tb(t === i),
      pick: () => pick(i),
    })),
    title: cur?.title ?? "قوانین و شرایط",
    kick: cur ? (KICK[cur.key] ?? "") : "",
    secs,
    slots: cur ? {} : { "متن قوانین": null },
  };
  return <LegalView v={v} />;
}
