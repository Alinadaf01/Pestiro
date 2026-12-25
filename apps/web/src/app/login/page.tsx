import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginPage } from "@/containers/LoginPage";

export const metadata: Metadata = {
  title: "ورود یا ثبت‌نام",
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <Suspense>
      <LoginPage />
    </Suspense>
  );
}
