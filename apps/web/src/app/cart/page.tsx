import type { Metadata } from "next";
import { CartPage } from "@/containers/CartPage";
import { getVarieties } from "@/lib/server/varieties";

export const metadata: Metadata = {
  title: "سبد خرید",
  robots: { index: false },
};

export default async function Page() {
  const meta = (await getVarieties()).map((v) => ({ slug: v.slug, en: v.en }));
  return <CartPage meta={meta} />;
}
