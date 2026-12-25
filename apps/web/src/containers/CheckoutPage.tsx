"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { Address, ShippingMethod } from "@pestiro/contracts";
import { CheckoutView } from "@/views/CheckoutView";
import {
  cartStore,
  applyServerCart,
  useFullCart,
} from "@/lib/stores/cart-store";
import { setShippingMethod } from "@/lib/cart-api";
import {
  createAddress,
  createOrder,
  fetchAddresses,
  fetchShippingMethods,
} from "@/lib/checkout-api";
import { fa, toman } from "@/lib/css";

const card = (on: boolean) =>
  "display:flex;flex-direction:column;gap:8px;padding:18px 20px;border-radius:22px;cursor:pointer;text-align:right;font:500 15px Vazirmatn,sans-serif;color:#2B3122;" +
  (on
    ? "background:#FFFFFF;border:1.5px solid #6B7656;box-shadow:0 18px 40px -26px rgba(47,53,38,.6)"
    : "background:rgba(255,255,255,.45);border:1.5px solid rgba(185,151,86,.3)");
const dot = (on: boolean) =>
  "width:22px;height:22px;flex:0 0 auto;box-sizing:border-box;border-radius:50%;transition:all .3s;" +
  (on
    ? "border:7px solid #2B3122;background:#D9BD80"
    : "border:1.5px solid rgba(107,118,86,.6);background:transparent");

function field(root: HTMLElement | null, label: string): string {
  const el = root?.querySelector<HTMLInputElement | HTMLSelectElement>(
    `[data-field="${label}"]`,
  );
  return el?.value.trim() ?? "";
}

export function CheckoutPage() {
  const router = useRouter();
  const root = useRef<HTMLDivElement>(null);
  const { cart, ready } = useFullCart();
  const [addresses, setAddresses] = useState<Address[] | null>(null);
  const [methods, setMethods] = useState<ShippingMethod[]>([]);
  const [a, setA] = useState(0);
  const [sh, setSh] = useState(0);
  const [inv, setInv] = useState(false);
  const [terms, setTerms] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const idem = useRef<string>(
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : String(Date.now()),
  );

  useEffect(() => {
    void fetchAddresses().then((list) => {
      setAddresses(list);
      const def = list.findIndex((x) => x.isDefault);
      setA(list.length === 0 ? 0 : Math.max(def, 0));
    });
    void fetchShippingMethods().then(setMethods);
  }, []);

  useEffect(() => {
    if (ready && cart && cart.items.length === 0) router.replace("/cart");
  }, [ready, cart, router]);

  // روش ارسال انتخاب‌شده روی سبد سرور ثبت می‌شود تا هزینه‌اش در جمع بیاید.
  const method = methods[sh];
  useEffect(() => {
    if (!method || !cart || cart.shippingMethod?.id === method.id) return;
    void setShippingMethod(method.id).then((c) => c && applyServerCart(c));
  }, [method, cart]);

  const saved = addresses ?? [];
  const isNew = a === saved.length;

  const A = useMemo(
    () => [
      ...saved.map((x) => ({
        key: x.id,
        t: x.isDefault ? "نشانی پیش‌فرض" : x.recipientName,
        d: `${x.city}، ${x.addressLine} · ${x.recipientName}`,
        isSaved: true,
        isNew: false,
      })),
      {
        key: "new",
        t: "نشانی جدید",
        d: "افزودن نشانی تازه برای این سفارش",
        isSaved: false,
        isNew: true,
      },
    ],
    [saved],
  );

  const shippingCost = cart?.shippingCost ?? 0;

  async function pay() {
    if (busy || !cart) return;
    setError(null);
    if (!terms)
      return setError("برای ثبت سفارش، پذیرش قوانین و شرایط ارسال لازم است.");
    if (!method) return setError("روش ارسال را انتخاب کنید.");

    let addressId = saved[a]?.id;
    if (isNew) {
      const input = {
        recipientName: field(root.current, "نام و نام خانوادگی گیرنده"),
        mobile: field(root.current, "موبایل گیرنده").replace(/[۰-۹]/g, (d) =>
          String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)),
        ),
        province: field(root.current, "استان"),
        city: field(root.current, "شهر"),
        addressLine: field(root.current, "نشانی کامل"),
        postalCode:
          field(root.current, "کد پستی").replace(/[۰-۹]/g, (d) =>
            String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)),
          ) || undefined,
      };
      if (
        !input.recipientName ||
        !input.city ||
        !input.addressLine ||
        !input.province
      )
        return setError("نام گیرنده، استان، شهر و نشانی کامل را وارد کنید.");
      if (!/^09\d{9}$/.test(input.mobile))
        return setError("موبایل گیرنده را درست وارد کنید؛ مثلاً ۰۹۱۲۳۴۵۶۷۸۹.");
      if (input.postalCode && !/^\d{10}$/.test(input.postalCode))
        return setError("کد پستی ۱۰ رقم است.");
      setBusy(true);
      const created = await createAddress(input);
      if (!created) {
        setBusy(false);
        return setError("ذخیره‌ی نشانی ناموفق بود. اطلاعات را بررسی کنید.");
      }
      setAddresses([...saved, created]);
      setA(saved.length);
      addressId = created.id;
    }
    if (!addressId) return setError("نشانی تحویل را انتخاب کنید.");

    const companyName = field(root.current, "نام شرکت");
    const nationalId = field(root.current, "شناسه ملی").replace(/[۰-۹]/g, (d) =>
      String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)),
    );
    if (inv && (!companyName || !/^\d{11}$/.test(nationalId)))
      return setError(
        "برای فاکتور رسمی، نام شرکت و شناسه ملی ۱۱ رقمی الزامی است.",
      );

    setBusy(true);
    const result = await createOrder(
      {
        addressId,
        paymentPlan: "ONLINE",
        invoiceType: inv ? "CORPORATE" : "PERSONAL",
        companyName: inv ? companyName : undefined,
        nationalId: inv ? nationalId : undefined,
      },
      idem.current,
    );
    if (!result.ok) {
      setBusy(false);
      return setError(result.message);
    }
    const n = result.order.orderNumber;
    try {
      const res = await fetch(
        `/api/proxy/orders/${encodeURIComponent(n)}/payment/initiate`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: "{}",
        },
      );
      const body = (await res.json().catch(() => ({}))) as {
        data?: { redirectUrl?: string };
      };
      const url = body.data?.redirectUrl;
      await cartStore.refresh().catch(() => undefined);
      if (res.ok && url) {
        if (url.startsWith("/")) router.push(url);
        else window.location.assign(url);
        return;
      }
    } catch {
      /* به صفحه‌ی سفارش می‌رویم؛ آن‌جا دکمه‌ی تلاش دوباره هست. */
    }
    router.push(`/orders/${encodeURIComponent(n)}?paid=0`);
  }

  const S = methods.map((m) => ({
    key: m.id,
    t: m.name,
    dNode: m.estimatedDays ? (
      m.estimatedDays
    ) : (
      <span className="phx">زمان تحویل</span>
    ),
    pNode:
      m.cost > 0 ? (
        `${toman(m.cost)} تومان`
      ) : (
        <span className="phx">هزینه</span>
      ),
  }));
  const Y = [
    {
      key: "online",
      t: "پرداخت آنلاین",
      d: "درگاه زرین‌پال · همه‌ی کارت‌های عضو شتاب",
      disabled: false,
    },
    {
      key: "second",
      t: "درگاه دوم",
      d: "در صورت نیاز فعال می‌شود",
      disabled: true,
    },
  ];
  const mk = <T extends object>(
    arr: T[],
    cur: number,
    set: (i: number) => void,
  ) =>
    arr.map((o, i) => ({
      ...o,
      sel: cur === i,
      style: card(cur === i),
      dot: dot(cur === i),
      pick: () => set(i),
    }));

  const v = {
    addrs: mk(A, a, setA),
    newAddr: addresses !== null && isNew,
    ships: mk(S, sh, setSh),
    shipName: method?.name ?? "—",
    pays: mk(Y, 0, () => undefined),
    inv,
    toggleInv: () => setInv(!inv),
    swTrack:
      "position:relative;width:48px;height:28px;flex:0 0 auto;border-radius:999px;transition:background .3s;background:" +
      (inv ? "#2B3122" : "rgba(107,118,86,.3)"),
    swKnob:
      "position:absolute;top:3px;width:22px;height:22px;border-radius:50%;background:#F8F7F1;transition:right .3s;right:" +
      (inv ? "23px" : "3px"),
    mini: (cart?.items ?? []).map((l) => ({
      key: l.id,
      fa: l.variant.productName,
      img: l.variant.image ?? "/design/nut-macro.jpg",
      alt: l.variant.productName,
      w: l.variant.label,
      q: fa(l.quantity) + " عدد",
      slots: { مبلغ: toman(l.lineTotal) },
    })),
    subtotal: cart ? toman(cart.subtotal - cart.discountTotal) : "…",
    shipCost:
      shippingCost > 0 ? (
        toman(shippingCost)
      ) : (
        <span className="phx">هزینه</span>
      ),
    total: cart ? toman(cart.finalTotal) : "…",
    terms,
    toggleTerms: () => setTerms(!terms),
    pay: () => void pay(),
    payDisabled: busy || !cart || cart.items.length === 0,
    payLabel: busy ? "در حال ثبت سفارش…" : "پرداخت و ثبت سفارش",
    error,
  };
  return (
    <div ref={root} style={{ display: "contents" }}>
      <CheckoutView v={v} />
    </div>
  );
}
