import type { Metadata } from "next";
import { ShopPage } from "@/containers/ShopPage";
import { getVarieties } from "@/lib/server/varieties";

export const metadata: Metadata = {
  title: "محصولات — پسته با پوست PESTIRO ORIGINAL",
  description:
    "پسته با پوست در سه رقم اکبری، احمدآقایی و کله‌قوچی و سه وزن ۲۵۰، ۵۰۰ و ۱۰۰۰ گرم.",
  alternates: { canonical: "/products" },
};

export const revalidate = 30;

export default async function Page() {
  const varieties = await getVarieties();
  return <ShopPage varieties={varieties} />;
}
