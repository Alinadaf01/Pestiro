"use client";

import { useRef } from "react";
import { HomeView } from "@/views/HomeView";
import { useDC } from "@/hooks/useDC";
import { addLabelFor, useAddToCart } from "@/hooks/useAddToCart";
import { useSiteInfo } from "@/components/shell/SiteInfoProvider";
import { siteLinks } from "@/lib/site-links";
import type { FaqItem } from "@pestiro/contracts";
import { fa, type Variety } from "@/lib/pestiro";
import { richPh } from "@/lib/css";

const TINW = ["170px", "200px", "230px"];
const CARD_TIN = ["44px", "52px", "60px"];

export function HomePage({
  varieties,
  faq = [],
}: {
  varieties: Variety[];
  faq?: FaqItem[];
}) {
  const [s, setState] = useDC({ v: 0, w: 1, f: -1 as number });
  const rail = useRef<HTMLDivElement | null>(null);
  const { info } = useSiteInfo();
  const links = siteLinks(info);
  const cart = useAddToCart();

  const vs = varieties;
  const cur = vs[s.v] ?? vs[0];
  const curW = cur?.weights[s.w] ?? cur?.weights[0];

  const slide = (dir: number) => {
    if (!rail.current) return;
    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    rail.current.scrollBy({
      left: dir * 342,
      behavior: reduce ? "auto" : "smooth",
    });
  };

  const tab = (on: boolean) =>
    "min-height:44px;padding:0 clamp(14px,3vw,26px);white-space:nowrap;border:0;border-radius:999px;cursor:pointer;font:700 15px Vazirmatn,sans-serif;transition:all .35s;" +
    (on
      ? "background:#F8F7F1;color:#1F2418"
      : "background:transparent;color:#D3D8C6");
  const wb = (on: boolean) =>
    "min-height:48px;border-radius:14px;cursor:pointer;font:600 14px Vazirmatn,sans-serif;transition:all .3s;" +
    (on
      ? "background:#D9BD80;color:#1F2418;border:1px solid #D9BD80"
      : "background:transparent;color:#F8F7F1;border:1px solid rgba(255,255,255,.22)");
  const chip = (on: boolean) =>
    "display:flex;align-items:center;gap:10px;min-height:44px;padding:0 8px 0 20px;border-radius:999px;cursor:pointer;font:700 14px Vazirmatn,sans-serif;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);" +
    (on
      ? "background:#2B3122;color:#F8F7F1;border:1px solid #2B3122"
      : "background:rgba(255,255,255,.55);color:#2B3122;border:1px solid rgba(185,151,86,.4)");
  const cnt = (on: boolean) =>
    "min-width:28px;height:28px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;font-size:12px;" +
    (on
      ? "background:#B99756;color:#1F2418"
      : "background:rgba(168,185,138,.35);color:#4F5840");
  const im = (on: boolean) =>
    "position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:opacity .9s ease,transform 1.4s cubic-bezier(.22,1,.36,1);" +
    (on ? "opacity:1;transform:scale(1)" : "opacity:0;transform:scale(1.08)");

  const prods: Record<string, unknown>[] = [];
  [0, 1, 2].forEach((wi) =>
    vs.forEach((x, vi) => {
      if (s.f !== -1 && s.f !== vi) return;
      const w = x.weights[wi];
      if (!w) return;
      const st = cart.status[w.variantId];
      const on = st === "added";
      prods.push({
        key: w.variantId,
        fa: x.fa,
        en: x.en,
        img: x.img,
        alt: x.alt,
        wfa: w.fa,
        tw: CARD_TIN[wi],
        href: x.href,
        slots: { قیمت: w.priceFa },
        addAria: w.price
          ? `افزودن پسته ${x.fa} ${w.fa} به سبد`
          : `قیمت پسته ${x.fa} ${w.fa} هنوز اعلام نشده`,
        added: on,
        notAdded: !on,
        addDisabled: !w.price || !w.inStock || st === "busy",
        addStyle:
          "width:48px;height:48px;border-radius:50%;border:0;cursor:pointer;display:flex;align-items:center;justify-content:center;" +
          (on ? "background:#D9BD80" : "background:#2B3122"),
        add: () => void cart.add(x, w),
      });
    }),
  );

  const v = {
    links,
    faq: (faq.some((f) => f.onHome) ? faq.filter((f) => f.onHome) : faq)
      .slice(0, 6)
      .map((f) => ({ key: f.id, q: f.question, a: richPh(f.answer) })),
    slots: { قیمت: curW?.priceFa, "@pestiro": links.instagramHandle },
    cur: cur ? { fa: cur.fa, en: cur.en } : { fa: "", en: "" },
    vImg0: im(s.v === 0),
    vImg1: im(s.v === 1),
    vImg2: im(s.v === 2),
    tinW: TINW[s.w],
    wLatin: "ORIGINAL · " + (curW?.en ?? ""),
    tabs: vs.map((x, i) => ({
      key: x.slug,
      fa: x.fa,
      sel: s.v === i,
      style: tab(s.v === i),
      pick: () => {
        setState({ v: i });
        cart.reset();
      },
    })),
    weights: (cur?.weights ?? []).map((x, i) => ({
      key: x.variantId,
      fa: x.fa,
      sel: s.w === i,
      style: wb(s.w === i),
      pick: () => {
        setState({ w: i });
        cart.reset();
      },
    })),
    addLabel: addLabelFor(
      curW,
      curW && cart.status[curW.variantId],
      "افزودن به سبد",
      "به سبد اضافه شد",
    ),
    addDisabled: !curW?.price || !curW.inStock,
    add: () => {
      if (cur && curW) void cart.add(cur, curW);
    },
    railRef: (el: HTMLDivElement | null) => {
      rail.current = el;
    },
    prev: () => slide(1),
    next: () => slide(-1),
    chips: [{ fa: "همه ارقام", i: -1 }]
      .concat(vs.map((x, i) => ({ fa: x.fa, i })))
      .map((c) => ({
        key: c.i,
        fa: c.fa,
        n: fa(
          c.i < 0
            ? vs.reduce((a, x) => a + x.weights.length, 0)
            : (vs[c.i]?.weights.length ?? 0),
        ),
        sel: s.f === c.i,
        style: chip(s.f === c.i),
        cStyle: cnt(s.f === c.i),
        pick: () => {
          setState({ f: c.i });
          if (rail.current) rail.current.scrollLeft = 0;
        },
      })),
    countFa: fa(prods.length),
    prods,
  };
  return <HomeView v={v} />;
}
