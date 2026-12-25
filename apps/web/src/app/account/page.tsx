import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AccountPage } from "@/containers/AccountPage";
import { hasAuthCookie } from "@/lib/server/auth-cookies";

export const metadata: Metadata = {
  title: "حساب کاربری",
  robots: { index: false },
};
export const dynamic = "force-dynamic";

const TABS = ["dashboard", "orders", "addresses", "profile"];

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  if (!(await hasAuthCookie())) redirect("/login?next=/account");
  const { tab } = await searchParams;
  return <AccountPage initialTab={Math.max(0, TABS.indexOf(tab ?? ""))} />;
}
