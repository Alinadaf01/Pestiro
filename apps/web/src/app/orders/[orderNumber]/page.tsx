import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { OrderPage } from "@/containers/OrderPage";
import { hasAuthCookie } from "@/lib/server/auth-cookies";

export const metadata: Metadata = {
  title: "وضعیت سفارش",
  robots: { index: false },
};
export const dynamic = "force-dynamic";

export default async function Page({
  params,
}: {
  params: Promise<{ orderNumber: string }>;
}) {
  const { orderNumber } = await params;
  if (!(await hasAuthCookie()))
    redirect(`/login?next=/orders/${encodeURIComponent(orderNumber)}`);
  return <OrderPage orderNumber={decodeURIComponent(orderNumber)} />;
}
