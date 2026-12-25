import type { Metadata } from "next";
import { LegalPage } from "@/containers/LegalPage";
import { getLegalDocuments } from "@/lib/content";

export const metadata: Metadata = {
  title: "قوانین و شرایط",
  description: "قوانین خرید، حریم خصوصی و شرایط ارسال و بازگشت کالای PESTIRO.",
};

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const [{ tab }, docs] = await Promise.all([
    searchParams,
    getLegalDocuments(),
  ]);
  const i = docs.findIndex((d) => d.key === tab);
  return (
    <LegalPage key={tab ?? "terms"} docs={docs} initialTab={i < 0 ? 0 : i} />
  );
}
