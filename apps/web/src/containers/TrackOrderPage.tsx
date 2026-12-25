"use client";

import { useRef, useState } from "react";
import type { GuestOrder } from "@pestiro/contracts";
import { TrackOrderView } from "@/views/TrackOrderView";
import { ORDER_STEPS, stepIndex } from "@/components/order/OrderSteps";
import { TrackTimeline } from "@/components/order/TrackTimeline";
import { trackOrder } from "@/lib/track-api";
import { field, MOBILE_RE, normalizeMobile, toEnDigits } from "@/lib/forms";
import { fa } from "@/lib/css";
import { useSiteImage } from "@/components/shell/SiteImg";
import { formatJalaliLong } from "@/lib/jalali";

export function TrackOrderPage() {
  const imgs = {
    a: useSiteImage("variety-akbari"),
    h: useSiteImage("variety-ahmad-aghaei"),
    k: useSiteImage("variety-kalleh-ghouchi"),
  };
  const imgFor = (name: string) =>
    name.includes("احمد") ? imgs.h : name.includes("کله") ? imgs.k : imgs.a;
  const root = useRef<HTMLDivElement>(null);
  const [order, setOrder] = useState<GuestOrder | null>(null);
  const [busy, setBusy] = useState(false);
  const [notFound, setNotFound] = useState<string | null>(null);

  async function find() {
    const num = toEnDigits(field(root.current, "شماره سفارش"))
      .toUpperCase()
      .replace(/\s/g, "");
    const mobile = normalizeMobile(field(root.current, "شماره موبایل ثبت‌شده"));
    if (!num || !MOBILE_RE.test(mobile))
      return setNotFound("شماره سفارش و شماره موبایل ۱۱ رقمی را وارد کنید.");
    setBusy(true);
    setNotFound(null);
    const res = await trackOrder(
      num.startsWith("PST-") ? num : `PST-${num}`,
      mobile,
    );
    setBusy(false);
    if (res.ok) setOrder(res.order);
    else {
      setOrder(null);
      setNotFound(
        "سفارشی با این شماره و موبایل پیدا نشد. اطلاعات را بررسی کنید.",
      );
    }
  }

  const cur = order ? stepIndex(order.status) : 0;
  const tracking = order?.shipment?.trackingNumber ?? null;
  const notes: (string | null)[] = order
    ? [
        formatJalaliLong(order.createdAt),
        null,
        null,
        cur >= 3 ? (tracking ? `کد رهگیری: ${tracking}` : null) : null,
        order.shipment?.deliveredAt
          ? formatJalaliLong(order.shipment.deliveredAt)
          : null,
      ]
    : [];

  const v = {
    find: () => void find(),
    busy,
    notFound,
    found: !!order,
    num: order?.orderNumber,
    statusLabel:
      order?.status === "CANCELLED"
        ? "لغو شده"
        : ORDER_STEPS[Math.min(cur, ORDER_STEPS.length - 1)],
    timeline: <TrackTimeline current={cur} notes={notes} />,
    items: (order?.items ?? []).map((it) => (
      <div
        key={it.id}
        style={{ display: "flex", gap: "12px", alignItems: "center" }}
      >
        <img
          src={imgFor(it.productName)}
          alt={it.productName}
          style={{
            width: "56px",
            height: "56px",
            borderRadius: "14px",
            objectFit: "cover",
          }}
        />
        <div>
          <div style={{ fontWeight: "700" }}>{it.productName}</div>
          <div style={{ fontSize: "13px", color: "#4F5840" }}>
            {it.variantLabel ? `${it.variantLabel} × ` : "× "}
            {fa(it.quantity)}
          </div>
        </div>
      </div>
    )),
    shipName: order?.shippingMethodName || "ارسال پستی",
    slots: { "کد رهگیری پست": tracking },
  };
  return (
    <div ref={root}>
      <TrackOrderView v={v} />
    </div>
  );
}
