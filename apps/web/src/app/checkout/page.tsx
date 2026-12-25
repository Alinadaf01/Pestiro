import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { CheckoutPage } from "@/containers/CheckoutPage";
import { hasAuthCookie } from "@/lib/server/auth-cookies";

export const metadata: Metadata = {
  title: "تکمیل خرید",
  robots: { index: false },
};
export const dynamic = "force-dynamic";

/** مهمان اجازه‌ی پرداخت ندارد؛ اول ورود با کد پیامکی. */
export default async function Page() {
  if (!(await hasAuthCookie())) redirect("/login?next=/checkout");
  return <CheckoutPage />;
}
