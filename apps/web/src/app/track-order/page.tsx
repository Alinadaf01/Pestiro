import type { Metadata } from "next";
import { TrackOrderPage } from "@/containers/TrackOrderPage";

export const metadata: Metadata = {
  title: "پیگیری سفارش",
  description: "پیگیری وضعیت سفارش با شماره سفارش و موبایل.",
};

export default function Page() {
  return <TrackOrderPage />;
}
