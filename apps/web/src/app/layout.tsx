import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { headers } from "next/headers";
import { GoogleTagManager } from "@next/third-parties/google";
import "./globals.css";
import { ImpersonationBanner } from "@/components/shell/ImpersonationBanner";
import { PageViewTracker } from "@/components/analytics/PageViewTracker";
import { SiteInfoProvider } from "@/components/shell/SiteInfoProvider";
import { getSiteInfo } from "@/lib/content";
import { hasAuthCookie } from "@/lib/server/auth-cookies";
import { absoluteUrl, jsonLd } from "@/lib/json-ld";
import { appBaseUrl } from "@/lib/urls";

const TITLE = "PESTIRO | پسته با پوست از باغ خانوادگی امیری";
const DESCRIPTION =
  "طعم اصالت، در هر دانه پسته. پسته با پوست در سه رقم اکبری، احمدآقایی و کله‌قوچی، از باغ‌های خانوادگی امیری در منطقه قم.";

export const metadata: Metadata = {
  metadataBase: new URL(appBaseUrl()),
  title: { default: TITLE, template: "%s | PESTIRO" },
  description: DESCRIPTION,
  applicationName: "PESTIRO",
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: "PESTIRO",
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

// Brandbook ivory; a meta tag cannot read the CSS token.
// eslint-disable-next-line @pestiro/no-hardcoding/no-hex-colors
export const viewport: Viewport = { themeColor: "#F8F7F1" };

const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "PESTIRO",
  alternateName: "پستیرو",
  url: absoluteUrl("/"),
  slogan: "Rooted in Heritage, Nurtured by Nature.",
};

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID;
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const [siteInfo, isAuthenticated] = await Promise.all([
    getSiteInfo(),
    hasAuthCookie(),
  ]);

  return (
    <html lang="fa" dir="rtl">
      <head>
        <link
          rel="preload"
          href="/fonts/pestiro/vazirmatn-arabic-400-normal.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/pestiro/vazirmatn-arabic-900-normal.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        {gtmId ? <GoogleTagManager gtmId={gtmId} nonce={nonce} /> : null}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={jsonLd(organizationLd)}
        />
        <PageViewTracker />
        <ImpersonationBanner />
        <SiteInfoProvider info={siteInfo} isAuthenticated={isAuthenticated}>
          {children}
        </SiteInfoProvider>
      </body>
    </html>
  );
}
