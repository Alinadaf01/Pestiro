import type { Metadata } from "next";
import { ContactPage } from "@/containers/ContactPage";

export const metadata: Metadata = {
  title: "تماس با ما",
  description: "راه‌های ارتباط با PESTIRO و فرم ارسال پیام.",
};

export default function Page() {
  return <ContactPage />;
}
