import type { Metadata } from "next";
import { LegalPage } from "@/containers/LegalPage";
import { LEGAL_DOCS } from "@/lib/static-content";

export const metadata: Metadata = {
  title: "قوانین و شرایط",
  description: "قوانین خرید، حریم خصوصی و شرایط ارسال و بازگشت کالای PESTIRO.",
};

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const { tab } = await searchParams;
  const i = LEGAL_DOCS.findIndex((d) => d.key === tab);
  return <LegalPage key={tab ?? "terms"} initialTab={i < 0 ? 0 : i} />;
}
