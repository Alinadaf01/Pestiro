/* eslint-disable */
// Generated from the PESTIRO design file OrderFailed.dc.html by tools/dc2tsx.py — edit the design and regenerate, or edit by hand.
import { Fragment } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/shell/SiteHeader";
import { SiteFooter } from "@/components/shell/SiteFooter";
import { css, slot } from "@/lib/css";

export function OrderFailedView({ v }: { v: any }) {
  return (
    <>
      <div
        dir="rtl"
        style={{
          fontFamily: "Vazirmatn, Tahoma, sans-serif",
          color: "#2B3122",
          background: "#F8F7F1",
          overflowX: "clip",
        }}
      >
        <section
          style={{
            position: "relative",
            overflow: "hidden",
            background: "#F1F0E6",
          }}
        >
          <div
            aria-hidden="true"
            className="orb"
            style={{
              position: "absolute",
              width: "700px",
              aspectRatio: "1",
              right: "-200px",
              top: "-160px",
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(168,185,138,.7), rgba(168,185,138,0) 68%)",
            }}
          />
          <div
            aria-hidden="true"
            className="orb"
            style={{
              position: "absolute",
              width: "560px",
              aspectRatio: "1",
              left: "-160px",
              bottom: "-220px",
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(217,189,128,.5), rgba(217,189,128,0) 68%)",
              animationDelay: "-8s",
            }}
          />
          <div aria-hidden="true" style={{ height: "88px" }} />
          <SiteHeader />
          <div
            style={{
              position: "relative",
              maxWidth: "1080px",
              margin: "0 auto",
              padding: "36px 32px 110px",
              display: "flex",
              flexDirection: "column",
              gap: "24px",
            }}
          >
            <nav
              aria-label="مسیر صفحه"
              className="up"
              style={{
                display: "flex",
                gap: "10px",
                alignItems: "center",
                flexWrap: "wrap",
                fontSize: "13px",
                color: "#6B7656",
              }}
            >
              <Link href="/">خانه</Link>
              <span aria-hidden="true">/</span>
              <Link href="/account">حساب کاربری</Link>
              <span aria-hidden="true">/</span>
              <span
                aria-current="page"
                style={{ color: "#2B3122", fontWeight: "700" }}
              >
                وضعیت سفارش
              </span>
            </nav>
            <div
              className="glass up"
              style={{
                animationDelay: ".1s",
                borderRadius: "40px",
                padding: "clamp(32px, 5vw, 64px)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "18px",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  width: "120px",
                  height: "120px",
                  borderRadius: "50%",
                  background: "#EFE6D6",
                  border: "1px solid #B99756",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  width="56"
                  height="56"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#8A4B2E"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7.5v5.5M12 16.4v.1" />
                </svg>
              </div>
              <div
                style={{ display: "flex", alignItems: "center", gap: "12px" }}
              >
                <span
                  style={{
                    width: "36px",
                    height: "1px",
                    background: "#B99756",
                  }}
                />
                <span
                  dir="ltr"
                  style={{
                    fontFamily: "Montserrat, sans-serif",
                    fontSize: "11px",
                    fontWeight: "600",
                    letterSpacing: ".3em",
                    color: "#8A6E35",
                  }}
                >
                  PAYMENT
                </span>
              </div>
              <h1
                style={{
                  margin: "0",
                  fontSize: "clamp(32px, 4.4vw, 56px)",
                  fontWeight: "900",
                  lineHeight: "1.3",
                }}
              >
                پرداخت انجام نشد
              </h1>
              <p
                style={{
                  margin: "0",
                  maxWidth: "600px",
                  fontSize: "16px",
                  lineHeight: "2",
                  color: "#4F5840",
                }}
              >
                سفارش شما ثبت شده ولی هنوز پرداخت نشده است؛ می‌توانید همین حالا
                دوباره پرداخت کنید. اگر مبلغی از حساب شما کسر شده، طبق روال
                بانکی حداکثر تا {slot(v.slots, "۷۲ ساعت")} به حساب‌تان
                برمی‌گردد.
              </p>
              <span
                style={{
                  padding: "10px 18px",
                  borderRadius: "999px",
                  background: "rgba(168,185,138,.25)",
                  fontSize: "14px",
                }}
              >
                شماره سفارش: <b>{slot(v.slots, "شماره سفارش")}</b>
              </span>
              <div
                style={{
                  display: "flex",
                  gap: "12px",
                  flexWrap: "wrap",
                  justifyContent: "center",
                }}
              >
                <button
                  type="button"
                  className="gbtn"
                  onClick={v.retry}
                  disabled={v.retryBusy}
                  style={{
                    padding: "16px 30px",
                    borderRadius: "999px",
                    background: "#2B3122",
                    color: "#F8F7F1",
                    fontWeight: "800",
                  }}
                >
                  {v.retryLabel}
                </button>
                <Link
                  href="/cart"
                  style={{
                    padding: "16px 30px",
                    borderRadius: "999px",
                    border: "1px solid #B99756",
                    fontWeight: "700",
                  }}
                >
                  بازگشت به سبد خرید
                </Link>
                <Link
                  href="/contact"
                  style={{
                    padding: "16px 30px",
                    borderRadius: "999px",
                    fontWeight: "700",
                  }}
                >
                  تماس با پشتیبانی
                </Link>
              </div>
            </div>
          </div>
        </section>
        <SiteFooter />
      </div>
    </>
  );
}
