import type { Metadata } from "next";
import { FAQPage } from "@/containers/FAQPage";
import { getFaq } from "@/lib/content";

export const metadata: Metadata = {
  title: "پرسش‌های متداول",
  description: "پاسخ پرسش‌های رایج درباره‌ی محصول، خرید، ارسال و همکاری.",
};

export default async function Page() {
  return <FAQPage items={await getFaq()} />;
}
