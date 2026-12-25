"use client";

import { ShopView } from "@/views/ShopView";
import { useDC } from "@/hooks/useDC";
import { addLabelFor, useAddToCart } from "@/hooks/useAddToCart";
import { fa, type Variety } from "@/lib/pestiro";

export function ShopPage({
  varieties,
  initialVariety = -1,
}: {
  varieties: Variety[];
  initialVariety?: number;
}) {
  const [s, setState] = useDC({
    v: initialVariety,
    w: varieties.map((x) => x.defaultWeight),
  });
  const cart = useAddToCart();
  const chip = (on: boolean) =>
    "min-height:44px;padding:0 20px;border-radius:999px;cursor:pointer;font:700 14px Vazirmatn,sans-serif;" +
    (on
      ? "background:#2B3122;color:#F8F7F1;border:1px solid #2B3122"
      : "background:rgba(255,255,255,.6);color:#2B3122;border:1px solid rgba(185,151,86,.45)");
  const wb = (on: boolean) =>
    "min-height:44px;border-radius:14px;cursor:pointer;font:700 13px Vazirmatn,sans-serif;transition:all .3s;" +
    (on
      ? "background:#2B3122;color:#F8F7F1;border:1px solid #2B3122"
      : "background:#F8F7F1;color:#2B3122;border:1px solid rgba(185,151,86,.4)");
  const list = varieties
    .map((p, i) => ({ p, i }))
    .filter(({ i }) => s.v < 0 || i === s.v);

  const v = {
    filters: ["همه ارقام", ...varieties.map((x) => x.fa)].map((x, i) => ({
      key: x,
      fa: x,
      sel: s.v === i - 1,
      style: chip(s.v === i - 1),
      pick: () => setState({ v: i - 1 }),
    })),
    countFa: fa(list.length),
    items: list.map(({ p, i }) => {
      const wi = s.w[i] ?? 0;
      const w = p.weights[wi];
      const st = w ? cart.status[w.variantId] : undefined;
      return {
        key: p.slug,
        fa: p.name,
        en: p.en,
        href: p.href,
        img: p.img,
        alt: p.alt,
        wFa: w?.fa ?? "",
        slots: { قیمت: w?.priceFa },
        ws: p.weights.map((x, j) => ({
          key: x.variantId,
          fa: x.fa,
          sel: wi === j,
          style: wb(wi === j),
          pick: () => {
            const ww = s.w.slice();
            ww[i] = j;
            setState({ w: ww });
            cart.reset();
          },
        })),
        addLabel: addLabelFor(
          w,
          st,
          `افزودن ${p.name} ${w?.fa ?? ""} به سبد`,
          `${p.name} به سبد اضافه شد`,
        ),
        isAdded: st === "added",
        notAdded: st !== "added",
        addDisabled: !w?.price || !w.inStock || st === "busy",
        add: () => {
          if (w) void cart.add(p, w);
        },
      };
    }),
  };
  return <ShopView v={v} />;
}
