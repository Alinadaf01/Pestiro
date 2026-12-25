/* eslint-disable */
// Generated from the PESTIRO design file FAQ.dc.html by tools/dc2tsx.py — edit the design and regenerate, or edit by hand.
import { Fragment } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/shell/SiteHeader";
import { SiteFooter } from "@/components/shell/SiteFooter";
import { css, slot } from "@/lib/css";

export function FAQView({ v }: { v: any }) {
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
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "36px 32px 64px",
              display: "flex",
              flexDirection: "column",
              gap: "18px",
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
              <span
                aria-current="page"
                style={{ color: "#2B3122", fontWeight: "700" }}
              >
                پرسش‌های متداول
              </span>
            </nav>
            <div
              className="up"
              style={{ marginTop: "14px", animationDelay: ".05s" }}
            >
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
                  FAQ
                </span>
              </div>
            </div>
            <h1
              className="up"
              style={{
                margin: "0",
                fontSize: "clamp(38px, 5vw, 68px)",
                lineHeight: "1.25",
                fontWeight: "900",
                animationDelay: ".1s",
              }}
            >
              پرسش‌های متداول
            </h1>
            <p
              className="up"
              style={{
                margin: "0",
                maxWidth: "680px",
                fontSize: "17px",
                lineHeight: "2",
                color: "#4F5840",
                animationDelay: ".2s",
              }}
            >
              پاسخ کوتاه به پرسش‌هایی که پیش از خرید مطرح می‌شود. پاسخ پرسش
              دیگری را می‌خواهید؟ با ما در تماس باشید.
            </p>
            <div
              className="up"
              role="group"
              aria-label="دسته‌بندی پرسش‌ها"
              style={{
                animationDelay: ".3s",
                marginTop: "10px",
                display: "flex",
                gap: "8px",
                flexWrap: "wrap",
              }}
            >
              {(v.cats ?? []).map((c: any, i: number) => (
                <Fragment key={c?.key ?? i}>
                  <button
                    className="chip"
                    aria-pressed={c.sel}
                    onClick={c.pick}
                    style={css(c.style)}
                  >
                    {c.fa}
                  </button>
                </Fragment>
              ))}
            </div>
          </div>
        </section>
        <section aria-label="پرسش‌ها" style={{ background: "#F8F7F1" }}>
          <div
            className="splitF"
            style={{
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "64px 32px 110px",
            }}
          >
            <div
              style={{ display: "flex", flexDirection: "column", gap: "12px" }}
            >
              {(v.qs ?? []).map((q: any, i: number) => (
                <Fragment key={q?.key ?? i}>
                  <details
                    className="faq2"
                    style={{
                      borderRadius: "24px",
                      background: "rgba(255,255,255,.5)",
                      border: "1px solid rgba(185,151,86,.3)",
                    }}
                  >
                    <summary
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "16px",
                        padding: "22px 26px",
                        fontSize: "17px",
                        fontWeight: "800",
                      }}
                    >
                      <span
                        style={{
                          display: "flex",
                          gap: "14px",
                          alignItems: "center",
                        }}
                      >
                        <span
                          className="faqcat"
                          style={{
                            fontSize: "12px",
                            fontWeight: "700",
                            padding: "5px 12px",
                            borderRadius: "999px",
                            background: "rgba(168,185,138,.3)",
                            color: "#3D4630",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {q.cat}
                        </span>
                        {q.q}
                      </span>
                      <span
                        className="chev"
                        style={{
                          width: "36px",
                          height: "36px",
                          flex: "0 0 auto",
                          borderRadius: "50%",
                          border: "1px solid #B99756",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#8A6E35"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                      </span>
                    </summary>
                    <div
                      className="ans"
                      style={{
                        padding: "0 26px 24px",
                        fontSize: "15px",
                        lineHeight: "2.1",
                        color: "#4F5840",
                      }}
                    >
                      {q.a}
                    </div>
                  </details>
                </Fragment>
              ))}
            </div>
            <aside
              className="rv"
              style={{
                position: "relative",
                overflow: "hidden",
                borderRadius: "32px",
                background: "#2B3122",
                color: "#F8F7F1",
                padding: "32px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
              }}
            >
              <div
                aria-hidden="true"
                className="orb"
                style={{
                  position: "absolute",
                  width: "300px",
                  aspectRatio: "1",
                  left: "-80px",
                  top: "-120px",
                  borderRadius: "50%",
                  background:
                    "radial-gradient(circle, rgba(217,189,128,.35), rgba(217,189,128,0) 68%)",
                }}
              />
              <div
                style={{
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                }}
              >
                <svg
                  width="36"
                  height="36"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#D9BD80"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.2v.1" />
                </svg>
                <div style={{ fontSize: "24px", fontWeight: "900" }}>
                  پاسخ‌تان را پیدا نکردید؟
                </div>
                <p style={{ margin: "0", color: "#D3D8C6", lineHeight: "2" }}>
                  تیم PESTIRO در {slot(v.slots, "ساعات پاسخ‌گویی")} پاسخ‌گوی
                  شماست.
                </p>
                <Link
                  className="gbtn"
                  href="/contact"
                  style={{
                    alignSelf: "flex-start",
                    padding: "14px 28px",
                    borderRadius: "999px",
                    background: "#D9BD80",
                    color: "#1F2418",
                    fontWeight: "800",
                  }}
                >
                  تماس با ما
                </Link>
                <Link
                  href="/track-order"
                  style={{
                    alignSelf: "flex-start",
                    color: "#F1DDA8",
                    fontWeight: "700",
                    borderBottom: "1px solid #B99756",
                  }}
                >
                  پیگیری سفارش
                </Link>
              </div>
            </aside>
          </div>
        </section>
        <SiteFooter />
      </div>
    </>
  );
}
