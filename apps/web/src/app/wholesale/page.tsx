import type { Metadata } from "next";
import { WholesalePage } from "@/containers/WholesalePage";

export const metadata: Metadata = {
  title: "همکاری عمده",
  description: "درخواست خرید عمده‌ی پسته‌ی PESTIRO برای کسب‌وکارها.",
};

export default function Page() {
  return <WholesalePage />;
}
