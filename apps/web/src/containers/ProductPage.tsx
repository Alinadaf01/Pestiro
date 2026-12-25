"use client";

import { ProductView } from "@/views/ProductView";
import { useDC } from "@/hooks/useDC";
import { addLabelFor, useAddToCart } from "@/hooks/useAddToCart";
import { fa, type Variety } from "@/lib/pestiro";
import { useSiteImage } from "@/components/shell/SiteImg";

const TW = ["170px", "200px", "230px"];
const MINI = ["16px", "19px", "22px"];

export function ProductPage({
  variety,
  others,
}: {
  variety: Variety;
  others: Variety[];
}) {
  const [s, setState] = useDC({ g: 0, w: variety.defaultWeight, q: 1, t: 0 });
  const cart = useAddToCart();
  const w = variety.weights[s.w] ?? variety.weights[0];

  const cluster = useSiteImage("pistachio-cluster");
  const orchard = useSiteImage("orchard-hill");
  // The design's gallery has four fixed layers: the product's photo (from the admin), the packaging,
  // and two brand photos the admin sets under Settings → Site images (the product's second photo wins).
  const gal: { label: string; src?: string; tin?: boolean }[] = [
    { label: "عکس محصول", src: variety.img },
    { label: "بسته‌بندی", tin: true },
    {
      label: variety.more[0] ? "عکس دوم محصول" : "خوشه‌های پسته",
      src: variety.more[0]?.src ?? cluster,
    },
    {
      label: variety.more[1] ? "عکس سوم محصول" : "باغ PESTIRO",
      src: variety.more[1]?.src ?? orchard,
    },
  ];
  const layer = (on: boolean) =>
    "position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:flex;align-items:center;justify-content:center;transition:opacity .9s ease,transform 1.4s cubic-bezier(.22,1,.36,1);" +
    (on
      ? "opacity:1;transform:scale(1)"
      : "opacity:0;transform:scale(1.06);pointer-events:none");
  const th = (on: boolean) =>
    "aspect-ratio:1;padding:0;overflow:hidden;cursor:pointer;border-radius:18px;background:#141410;" +
    (on
      ? "border:2px solid #B99756"
      : "border:2px solid transparent;opacity:.75");
  const wb = (on: boolean) =>
    "display:flex;align-items:flex-end;justify-content:center;gap:8px;min-height:64px;padding:10px 6px;white-space:nowrap;border-radius:18px;cursor:pointer;font:700 14px Vazirmatn,sans-serif;transition:all .3s;" +
    (on
      ? "background:#2B3122;color:#F8F7F1;border:1px solid #2B3122"
      : "background:rgba(255,255,255,.6);color:#2B3122;border:1px solid rgba(185,151,86,.4)");
  const tb = (on: boolean) =>
    "min-height:44px;padding:0 clamp(14px,3vw,24px);white-space:nowrap;border:0;border-radius:999px;cursor:pointer;font:700 15px Vazirmatn,sans-serif;transition:all .35s;" +
    (on
      ? "background:#2B3122;color:#F8F7F1"
      : "background:transparent;color:#4F5840");

  const v = {
    name: variety.name,
    fa: variety.fa,
    en: variety.en,
    img: variety.img,
    alt: variety.alt,
    description: variety.description,
    slots: { قیمت: w?.priceFa },
    g0: layer(s.g === 0),
    g1: layer(s.g === 1),
    g2: layer(s.g === 2),
    g3: layer(s.g === 3),
    gLabel: gal[s.g]!.label,
    thumbs: gal.map((x, i) => ({
      key: i,
      label: "نمایش " + x.label,
      src: x.src ?? "",
      isImg: !x.tin,
      isTin: !!x.tin,
      sel: s.g === i,
      style: th(s.g === i),
      pick: () => setState({ g: i }),
    })),
    tinW: TW[s.w] ?? TW[1],
    wLatin: "ORIGINAL · " + (w?.en ?? ""),
    wFa: w?.fa ?? "",
    weights: variety.weights.map((x, i) => ({
      key: x.variantId,
      fa: x.fa,
      tw: MINI[i],
      sel: s.w === i,
      style: wb(s.w === i),
      pick: () => {
        setState({ w: i });
        cart.reset();
      },
    })),
    qtyFa: fa(s.q),
    inc: () => {
      setState({ q: Math.min(s.q + 1, 20) });
      cart.reset();
    },
    dec: () => {
      setState({ q: Math.max(s.q - 1, 1) });
      cart.reset();
    },
    add: () => {
      if (w) void cart.add(variety, w, s.q);
    },
    addDisabled: !w?.price || !w.inStock,
    addLabel: addLabelFor(
      w,
      w && cart.status[w.variantId],
      "افزودن به سبد خرید",
      "به سبد اضافه شد",
    ),
    tabs: ["توضیحات", "مشخصات", "نگهداری"].map((x, i) => ({
      key: x,
      fa: x,
      sel: s.t === i,
      style: tb(s.t === i),
      pick: () => setState({ t: i }),
    })),
    t0: s.t === 0,
    t1: s.t === 1,
    t2: s.t === 2,
    others: others.map((o) => ({
      href: o.href,
      img: o.img,
      alt: o.alt,
      en: o.en,
      name: o.name,
    })),
  };
  return <ProductView v={v} />;
}
