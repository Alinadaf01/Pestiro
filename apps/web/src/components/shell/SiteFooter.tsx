"use client";

import Link from "next/link";
import { useSiteInfo } from "./SiteInfoProvider";
import { LogoSlot } from "./Logo";
import { Placeholder } from "@/components/ui/Placeholder";

export function SiteFooter() {
  const { info } = useSiteInfo();
  const phone = info?.phone ?? null;
  const badge = info?.trustBadge ?? null;
  return (
    <footer
      id="site-footer"
      style={{
        background: "#1F2418",
        color: "#D3D8C6",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "90px 32px 0" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 32,
            flexWrap: "wrap",
            paddingBottom: 56,
            borderBottom: "1px solid rgba(217,189,128,.25)",
          }}
        >
          <div
            dir="ltr"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontStyle: "italic",
              fontSize: "clamp(38px, 5vw, 72px)",
              lineHeight: 1.05,
              color: "#F8F7F1",
              textAlign: "right",
              maxWidth: 760,
            }}
          >
            Rooted in Heritage,
            <br />
            <span style={{ color: "#D9BD80" }}>Nurtured by Nature.</span>
          </div>
          <Link
            className="gbtn"
            href="/products"
            style={{
              padding: "16px 34px",
              borderRadius: 999,
              border: "1px solid #D9BD80",
              color: "#E9D7A8",
              fontWeight: 700,
            }}
          >
            مشاهده محصولات
          </Link>
        </div>
        <div
          style={{
            padding: "56px 0",
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 200px), 1fr))",
            gap: 40,
            fontSize: 14,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <LogoSlot
              label="لوگوی اصلی (نسخه تیره)"
              style={{
                width: 170,
                height: 100,
                borderRadius: 14,
                background: "rgba(255,255,255,.05)",
                border: "1px solid rgba(255,255,255,.1)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 12,
              }}
            />
            <div style={{ lineHeight: 1.9 }}>
              برند خانوادگی امیری
              <br />
              AMIRI PRODUCT
            </div>
          </div>
          <nav
            aria-label="فروشگاه"
            style={{ display: "flex", flexDirection: "column", gap: 12 }}
          >
            <div style={{ fontWeight: 700, color: "#D9BD80" }}>فروشگاه</div>
            <Link href="/products">محصولات</Link>
            <Link href="/about">داستان ما</Link>
            <Link href="/wholesale">همکاری عمده</Link>
            <Link href="/contact">تماس با ما</Link>
          </nav>
          <nav
            aria-label="راهنمای خرید"
            style={{ display: "flex", flexDirection: "column", gap: 12 }}
          >
            <div style={{ fontWeight: 700, color: "#D9BD80" }}>
              راهنمای خرید
            </div>
            <Link href="/track-order">پیگیری سفارش</Link>
            <Link href="/faq">پرسش‌های متداول</Link>
            <Link href="/legal?tab=shipping">شرایط ارسال و بازگشت کالا</Link>
            <Link href="/legal?tab=terms">قوانین و مقررات</Link>
            <Link href="/legal?tab=privacy">حریم خصوصی</Link>
          </nav>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ fontWeight: 700, color: "#D9BD80" }}>
              ارتباط با ما
            </div>
            <div>منطقه قم، ایران</div>
            <div>
              {phone ? (
                <a href={phone.href} dir="ltr">
                  {phone.display}
                </a>
              ) : (
                <Placeholder>شماره تماس</Placeholder>
              )}
            </div>
            <div dir="ltr" style={{ textAlign: "right" }}>
              pestiro.ir
            </div>
            {badge ? (
              <a
                href={badge.url ?? undefined}
                target="_blank"
                rel="noopener noreferrer"
                referrerPolicy="origin"
                style={{ marginTop: 6 }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={badge.imageUrl}
                  alt={badge.label}
                  width={96}
                  height={96}
                  style={{ borderRadius: 14, background: "#fff" }}
                />
              </a>
            ) : (
              <LogoSlot
                label="اینماد"
                style={{
                  marginTop: 6,
                  width: 96,
                  height: 96,
                  borderRadius: 14,
                  border: "1px dashed rgba(217,189,128,.5)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 11,
                }}
              />
            )}
          </div>
        </div>
      </div>
      <div style={{ borderTop: "1px solid rgba(255,255,255,.08)" }}>
        <div
          style={{
            maxWidth: 1280,
            margin: "0 auto",
            padding: "22px 32px",
            display: "flex",
            justifyContent: "space-between",
            gap: 12,
            flexWrap: "wrap",
            fontSize: 12,
            color: "#9EA58F",
          }}
        >
          <span>© PESTIRO — An Amiri Family Brand</span>
          <span>تمام حقوق محفوظ است.</span>
        </div>
      </div>
    </footer>
  );
}
