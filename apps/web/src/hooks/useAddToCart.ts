"use client";

import { useState } from "react";
import { cartStore } from "@/lib/stores/cart-store";
import type { Variety, WeightOption } from "@/lib/pestiro";

export type AddStatus = "idle" | "busy" | "added" | "error";

/** افزودن یک وزنِ یک رقم به سبد سرور. وزنی که قیمت ندارد قابل خرید نیست. */
export function useAddToCart() {
  const [status, setStatus] = useState<Record<string, AddStatus>>({});
  async function add(variety: Variety, weight: WeightOption, qty = 1) {
    if (!weight.price || !weight.inStock) return false;
    setStatus((s) => ({ ...s, [weight.variantId]: "busy" }));
    const ok = await cartStore.addItem(weight.variantId, variety.slug, qty);
    setStatus((s) => ({ ...s, [weight.variantId]: ok ? "added" : "error" }));
    return ok;
  }
  const reset = (variantId?: string) =>
    setStatus((s) => (variantId ? { ...s, [variantId]: "idle" } : {}));
  return { add, status, reset };
}

export function addLabelFor(
  weight: WeightOption | undefined,
  status: AddStatus | undefined,
  idle: string,
  added: string,
) {
  if (!weight?.price) return "قیمت به‌زودی";
  if (!weight.inStock) return "ناموجود";
  if (status === "busy") return "در حال افزودن…";
  if (status === "added") return added;
  if (status === "error") return "افزوده نشد، دوباره امتحان کنید";
  return idle;
}
