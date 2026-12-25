"use client";

import { useRef, useState } from "react";
import { WholesaleView } from "@/views/WholesaleView";
import { field, MOBILE_RE, normalizeMobile, postJSON } from "@/lib/forms";
import { richPh } from "@/lib/css";

/** Volume ranges are still placeholders in the design; the client fills them in. */
const VOLUMES = ["[بازه‌ی ۱]", "[بازه‌ی ۲]", "[بازه‌ی ۳]", "[بازه‌ی ۴]"];
const chip = (on: boolean) =>
  "min-height:44px;padding:0 18px;border-radius:999px;cursor:pointer;font:700 14px Vazirmatn,sans-serif;transition:all .3s;" +
  (on
    ? "background:#2B3122;color:#F8F7F1;border:1px solid #2B3122"
    : "background:rgba(255,255,255,.65);color:#2B3122;border:1px solid rgba(185,151,86,.45)");

export function WholesalePage() {
  const root = useRef<HTMLDivElement>(null);
  const [sel, setSel] = useState(1);
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit() {
    const body = {
      fullName: field(root.current, "نام و نام خانوادگی"),
      businessName: field(root.current, "نام کسب‌وکار"),
      phone: normalizeMobile(field(root.current, "شماره تماس")),
      city: field(root.current, "شهر محل فعالیت"),
      volumeRange: VOLUMES[sel]!.replace(/[[\]]/g, ""),
      notes: field(root.current, "توضیحات تکمیلی"),
    };
    if (body.fullName.length < 2)
      return setError("نام و نام خانوادگی را وارد کنید.");
    if (body.businessName.length < 2)
      return setError("نام کسب‌وکار را وارد کنید.");
    if (!MOBILE_RE.test(body.phone))
      return setError("شماره موبایل را به شکل ۰۹xxxxxxxxx وارد کنید.");
    if (body.city.length < 2) return setError("شهر محل فعالیت را وارد کنید.");
    setBusy(true);
    setError(null);
    const res = await postJSON("wholesale/requests", body);
    setBusy(false);
    if (res.ok) setSent(true);
    else setError(res.message);
  }

  const v = {
    vols: VOLUMES.map((x, i) => ({
      fa: richPh(x),
      sel: sel === i,
      style: chip(sel === i),
      pick: () => setSel(i),
    })),
    open: !sent,
    sent,
    busy,
    error,
    submit: () => void submit(),
    reset: () => {
      setSent(false);
      setError(null);
    },
  };
  return (
    <div ref={root}>
      <WholesaleView v={v} />
    </div>
  );
}
