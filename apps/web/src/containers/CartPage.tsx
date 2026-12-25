"use client";

import { useState, type ChangeEvent, type KeyboardEvent } from "react";
import { CartView } from "@/views/CartView";
import {
  applyServerCart,
  cartStore,
  useFullCart,
} from "@/lib/stores/cart-store";
import { applyCoupon, removeCoupon } from "@/lib/cart-api";
import { fa, toman } from "@/lib/css";

export interface VarietyMeta {
  slug: string;
  en: string;
}

export function CartPage({ meta }: { meta: VarietyMeta[] }) {
  const { cart, ready } = useFullCart();
  const [code, setCode] = useState("");
  const [codeBusy, setCodeBusy] = useState(false);
  const [codeMsg, setCodeMsg] = useState<string | null>(null);
  const items = cart?.items ?? [];
  const qty = items.reduce((a, l) => a + l.quantity, 0);
  const enOf = (slug: string) => meta.find((m) => m.slug === slug)?.en ?? "";

  async function apply() {
    if (cart?.coupon) {
      setCodeBusy(true);
      applyServerCart(await removeCoupon());
      setCodeBusy(false);
      setCodeMsg(null);
      return;
    }
    if (!code.trim()) return;
    setCodeBusy(true);
    const r = await applyCoupon(code.trim());
    setCodeBusy(false);
    if (r.ok) {
      applyServerCart(r.cart);
      setCodeMsg(null);
    } else setCodeMsg(r.message);
  }

  const v = {
    hasItems: ready && items.length > 0,
    isEmpty: ready && items.length === 0,
    countFa: fa(items.length),
    qtyFa: fa(qty) + " عدد",
    subtotal: cart ? toman(cart.subtotal) : "",
    discount: cart ? toman(cart.discountTotal) : "",
    total: cart ? toman(cart.subtotal - cart.discountTotal) : "",
    codeOn: Boolean(cart?.coupon),
    code: cart?.coupon?.code ?? code,
    setCode: (e: ChangeEvent<HTMLInputElement>) => {
      setCode(e.target.value);
      setCodeMsg(null);
    },
    codeKey: (e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter") void apply();
    },
    codeBusy,
    codeLabel: codeBusy
      ? "…"
      : cart?.coupon
        ? "حذف"
        : codeMsg
          ? "نامعتبر"
          : "اعمال",
    applyCode: () => void apply(),
    lines: items.map((l) => ({
      key: l.id,
      fa: l.variant.productName,
      en: enOf(l.variant.productSlug),
      href: `/products/${l.variant.productSlug}`,
      img: l.variant.image ?? "/design/nut-macro.jpg",
      alt: `پسته با پوست ${l.variant.productName.replace(/^پسته\s+/, "")}`,
      w: l.variant.label,
      slots: { "قیمت واحد": toman(l.variant.price.final) },
      qFa: fa(l.quantity),
      inc: () =>
        void cartStore.setQty(l.variant.id, Math.min(l.quantity + 1, 20)),
      dec: () =>
        void cartStore.setQty(l.variant.id, Math.max(l.quantity - 1, 1)),
      del: () => void cartStore.removeItem(l.variant.id),
    })),
  };
  return (
    <>
      <CartView v={v} />
      {codeMsg ? (
        <div role="alert" className="sr-only">
          {codeMsg}
        </div>
      ) : null}
    </>
  );
}
