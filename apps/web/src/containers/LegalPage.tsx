"use client";

import { useState } from "react";
import { LegalView } from "@/views/LegalView";
import { LEGAL_DOCS } from "@/lib/static-content";
import { richPh } from "@/lib/css";

const tb = (on: boolean) =>
  "min-height:44px;padding:0 clamp(12px,2.4vw,22px);border:0;border-radius:999px;cursor:pointer;font:700 14px Vazirmatn,sans-serif;transition:all .35s;" +
  (on
    ? "background:#2B3122;color:#F8F7F1"
    : "background:transparent;color:#4F5840");

export function LegalPage({ initialTab }: { initialTab: number }) {
  const [t, setT] = useState(initialTab);
  const cur = LEGAL_DOCS[t]!;
  const pick = (i: number) => {
    setT(i);
    window.history.replaceState(null, "", `/legal?tab=${LEGAL_DOCS[i]!.key}`);
  };
  const v = {
    tabs: LEGAL_DOCS.map((x, i) => ({
      key: x.key,
      fa: x.t,
      sel: t === i,
      style: tb(t === i),
      pick: () => pick(i),
    })),
    title: cur.t,
    kick: cur.k,
    secs: cur.s.map((x, i) => ({
      key: i,
      t: x.t,
      d: richPh(x.d),
      n: String(i + 1).padStart(2, "0"),
      id: `l${t}-${i}`,
    })),
    slots: {},
  };
  return <LegalView v={v} />;
}
