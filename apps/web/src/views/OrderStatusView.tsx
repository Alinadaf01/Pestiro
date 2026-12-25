/* eslint-disable */
// Generated from the PESTIRO design file OrderStatus.dc.html by tools/dc2tsx.py — edit the design and regenerate, or edit by hand.
import { Fragment } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/shell/SiteHeader";
import { SiteFooter } from "@/components/shell/SiteFooter";
import { css, slot } from "@/lib/css";

export function OrderStatusView({ v }: { v: any }) {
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
              style={{ display: "flex", flexDirection: "column", gap: "24px" }}
            >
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
                  className="pulse"
                  style={{
                    width: "120px",
                    height: "120px",
                    borderRadius: "50%",
                    background: "#2B3122",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    width="120"
                    height="120"
                    viewBox="0 0 120 120"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle
                      className="ring"
                      pathLength="1"
                      cx="60"
                      cy="60"
                      r="50"
                      stroke="#D9BD80"
                      strokeWidth="2"
                    />
                    <path
                      className="tick"
                      pathLength="1"
                      d="m40 61 13 13 28-28"
                      stroke="#F1DDA8"
                      strokeWidth="5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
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
                    THANK YOU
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
                  سفارش شما <span className="shine">ثبت شد</span>
                </h1>
                <p
                  style={{
                    margin: "0",
                    maxWidth: "560px",
                    fontSize: "16px",
                    lineHeight: "2",
                    color: "#4F5840",
                  }}
                >
                  از اعتماد شما سپاسگزاریم. {v.lead}
                </p>
                <div
                  style={{
                    display: "flex",
                    gap: "10px",
                    flexWrap: "wrap",
                    justifyContent: "center",
                  }}
                >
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
                  <span
                    style={{
                      padding: "10px 18px",
                      borderRadius: "999px",
                      background: "rgba(168,185,138,.25)",
                      fontSize: "14px",
                    }}
                  >
                    کد پیگیری پرداخت: <b>{slot(v.slots, "کد پیگیری")}</b>
                  </span>
                </div>
              </div>
              <div
                className="glass rv"
                style={{
                  borderRadius: "32px",
                  padding: "28px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "22px",
                }}
              >
                <h2
                  style={{ margin: "0", fontSize: "20px", fontWeight: "900" }}
                >
                  مسیر سفارش
                </h2>
                <div style={{ position: "relative", overflowX: "auto" }}>
                  <div
                    aria-hidden="true"
                    className="otlbar"
                    style={{
                      position: "absolute",
                      top: "15px",
                      right: "10%",
                      left: "10%",
                      height: "2px",
                      background: "rgba(185,151,86,.3)",
                    }}
                  >
                    <div
                      className="bar"
                      style={{
                        width: v.barWidth,
                        height: "100%",
                        background: "#B99756",
                      }}
                    />
                  </div>
                  {v.steps}
                </div>
              </div>
              <div className="c3" style={{ gap: "16px" }}>
                <div
                  className="glass rv"
                  style={{
                    borderRadius: "26px",
                    padding: "24px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                  }}
                >
                  <span
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      fontSize: "13px",
                      color: "#6B7656",
                    }}
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#6B7656"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 21s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z" />
                      <circle cx="12" cy="9" r="2.5" />
                    </svg>
                    نشانی تحویل
                  </span>
                  <div
                    style={{
                      fontWeight: "800",
                      fontSize: "16px",
                      lineHeight: "1.8",
                    }}
                  >
                    {slot(v.slots, "شهر")}، {slot(v.slots, "نشانی کامل")}
                  </div>
                </div>
                <div
                  className="glass rv"
                  style={{
                    borderRadius: "26px",
                    padding: "24px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                  }}
                >
                  <span
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      fontSize: "13px",
                      color: "#6B7656",
                    }}
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#6B7656"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7" />
                      <circle cx="7" cy="17.5" r="1.8" />
                      <circle cx="17" cy="17.5" r="1.8" />
                    </svg>
                    روش ارسال
                  </span>
                  <div
                    style={{
                      fontWeight: "800",
                      fontSize: "16px",
                      lineHeight: "1.8",
                    }}
                  >
                    {v.shipName}
                    <span style={{ color: "#B99756", margin: "0 6px" }}>|</span>
                    {slot(v.slots, "زمان تحویل")}
                  </div>
                </div>
                <div
                  className="glass rv"
                  style={{
                    borderRadius: "26px",
                    padding: "24px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                  }}
                >
                  <span
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      fontSize: "13px",
                      color: "#6B7656",
                    }}
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#6B7656"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="3" y="5" width="18" height="14" rx="3" />
                      <path d="M3 10h18M7 15h4" />
                    </svg>
                    مبلغ پرداخت‌شده
                  </span>
                  <div
                    style={{
                      fontWeight: "800",
                      fontSize: "16px",
                      lineHeight: "1.8",
                    }}
                  >
                    {slot(v.slots, "مبلغ")} تومان
                  </div>
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  gap: "12px",
                  flexWrap: "wrap",
                  justifyContent: "center",
                }}
              >
                <Link
                  className="gbtn"
                  href="/track-order"
                  style={{
                    padding: "16px 30px",
                    borderRadius: "999px",
                    background: "#2B3122",
                    color: "#F8F7F1",
                    fontWeight: "800",
                  }}
                >
                  پیگیری سفارش
                </Link>
                <Link
                  href="/account"
                  style={{
                    padding: "16px 30px",
                    borderRadius: "999px",
                    border: "1px solid #B99756",
                    fontWeight: "700",
                  }}
                >
                  سفارش‌های من
                </Link>
                <Link
                  href="/products"
                  style={{
                    padding: "16px 30px",
                    borderRadius: "999px",
                    fontWeight: "700",
                    borderBottom: "1px solid transparent",
                  }}
                >
                  بازگشت به فروشگاه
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
