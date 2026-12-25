"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { Order } from "@pestiro/contracts";
import { OrderStatusView } from "@/views/OrderStatusView";
import { OrderFailedView } from "@/views/OrderFailedView";
import { OrderSteps, stepIndex } from "@/components/order/OrderSteps";
import { fetchOrder } from "@/lib/order-api";
import { toman } from "@/lib/css";

const PAID_STATES = new Set([
  "PAID",
  "PROCESSING",
  "READY_TO_SHIP",
  "SHIPPED",
  "DELIVERED",
]);

export function OrderPage({ orderNumber }: { orderNumber: string }) {
  const router = useRouter();
  const [order, setOrder] = useState<Order | null | undefined>(undefined);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    void fetchOrder(orderNumber).then(setOrder);
  }, [orderNumber]);

  if (order === undefined)
    return (
      <OrderStatusView
        v={{
          lead: "در حال دریافت وضعیت سفارش…",
          slots: {},
          steps: <OrderSteps current={0} />,
          barWidth: "0%",
          shipName: "",
        }}
      />
    );
  if (order === null) {
    return (
      <OrderFailedView
        v={{
          slots: { "شماره سفارش": orderNumber },
          retry: () => router.push("/account"),
          retryLabel: "سفارش‌های من",
          retryBusy: false,
        }}
      />
    );
  }

  const paid = PAID_STATES.has(order.status);
  if (!paid && order.status !== "CANCELLED") {
    const retry = async () => {
      setBusy(true);
      const res = await fetch(
        `/api/proxy/orders/${encodeURIComponent(order.orderNumber)}/payment/initiate`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: "{}",
        },
      ).catch(() => null);
      const body = res
        ? ((await res.json().catch(() => ({}))) as {
            data?: { redirectUrl?: string };
          })
        : {};
      const url = body.data?.redirectUrl;
      if (res?.ok && url) {
        if (url.startsWith("/")) {
          setOrder(await fetchOrder(order.orderNumber));
          router.replace(url);
        } else window.location.assign(url);
      }
      setBusy(false);
    };
    return (
      <OrderFailedView
        v={{
          slots: { "شماره سفارش": order.orderNumber },
          retry: () => void retry(),
          retryBusy: busy,
          retryLabel: busy
            ? "در حال انتقال به درگاه…"
            : "تلاش دوباره برای پرداخت",
        }}
      />
    );
  }

  const current = stepIndex(order.status);
  const confirmed = order.payments?.find((p) => p.status === "CONFIRMED") as
    { providerRef?: string | null } | undefined;
  const v = {
    lead:
      order.status === "CANCELLED"
        ? "این سفارش لغو شده است. برای پرسش درباره‌ی آن با پشتیبانی تماس بگیرید."
        : "پرداخت با موفقیت انجام شد و پیامک وضعیت سفارش برایتان ارسال می‌شود.",
    slots: {
      "شماره سفارش": <span dir="ltr">{order.orderNumber}</span>,
      "کد پیگیری":
        confirmed?.providerRef && confirmed.providerRef !== "demo" ? (
          <span dir="ltr">{confirmed.providerRef}</span>
        ) : null,
      شهر: order.shippingAddress.city,
      "نشانی کامل": order.shippingAddress.addressLine,
      "زمان تحویل": null,
      مبلغ: toman(order.finalTotal),
    },
    shipName: order.shippingMethodName || "ارسال پستی",
    steps: <OrderSteps current={current} />,
    barWidth: `${Math.min(current, 4) * 25}%`,
  };
  return <OrderStatusView v={v} />;
}
