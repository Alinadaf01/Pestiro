/* eslint-disable */
// Generated from the PESTIRO design file Contact.dc.html by tools/dc2tsx.py — edit the design and regenerate, or edit by hand.
import { Fragment } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/shell/SiteHeader";
import { SiteFooter } from "@/components/shell/SiteFooter";
import { css, slot } from "@/lib/css";

export function ContactView({ v }: { v: any }) {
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
              padding: "36px 32px 56px",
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
                تماس با ما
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
                  CONTACT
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
              تماس با ما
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
              برای پرسش درباره‌ی محصولات، پیگیری سفارش یا همکاری، از راه‌های زیر
              با ما در ارتباط باشید.
            </p>
          </div>
        </section>
        <section style={{ position: "relative", background: "#F1F0E6" }}>
          <div
            style={{
              position: "relative",
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "0 32px 56px",
            }}
          >
            <div className="g4" style={{ display: "grid", gap: "16px" }}>
              <div
                className="glass rv opt"
                style={{
                  borderRadius: "26px",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <span
                  style={{
                    width: "50px",
                    height: "50px",
                    borderRadius: "50%",
                    background: "#2B3122",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    width="21"
                    height="21"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#D9BD80"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                  </svg>
                </span>
                <div style={{ fontSize: "13px", color: "#6B7656" }}>تلفن</div>
                <div
                  dir="ltr"
                  style={{
                    fontSize: "18px",
                    fontWeight: "800",
                    textAlign: "right",
                  }}
                >
                  {slot(v.slots, "شماره تماس")}
                </div>
              </div>
              <div
                className="glass rv opt"
                style={{
                  borderRadius: "26px",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <span
                  style={{
                    width: "50px",
                    height: "50px",
                    borderRadius: "50%",
                    background: "#2B3122",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    width="21"
                    height="21"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#D9BD80"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="4" y="4" width="16" height="16" rx="5" />
                    <circle cx="12" cy="12" r="3.6" />
                    <circle cx="17" cy="7" r=".8" />
                  </svg>
                </span>
                <div style={{ fontSize: "13px", color: "#6B7656" }}>
                  اینستاگرام
                </div>
                <div
                  dir="ltr"
                  style={{
                    fontSize: "18px",
                    fontWeight: "800",
                    textAlign: "right",
                  }}
                >
                  {slot(v.slots, "@آیدی اینستاگرام")}
                </div>
              </div>
              <div
                className="glass rv opt"
                style={{
                  borderRadius: "26px",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <span
                  style={{
                    width: "50px",
                    height: "50px",
                    borderRadius: "50%",
                    background: "#2B3122",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    width="21"
                    height="21"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#D9BD80"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="3" />
                    <path d="m4 7 8 6 8-6" />
                  </svg>
                </span>
                <div style={{ fontSize: "13px", color: "#6B7656" }}>ایمیل</div>
                <div
                  dir="ltr"
                  style={{
                    fontSize: "18px",
                    fontWeight: "800",
                    textAlign: "right",
                  }}
                >
                  {slot(v.slots, "ایمیل")}
                </div>
              </div>
              <div
                className="glass rv opt"
                style={{
                  borderRadius: "26px",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <span
                  style={{
                    width: "50px",
                    height: "50px",
                    borderRadius: "50%",
                    background: "#2B3122",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    width="21"
                    height="21"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#D9BD80"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                </span>
                <div style={{ fontSize: "13px", color: "#6B7656" }}>
                  ساعات پاسخ‌گویی
                </div>
                <div
                  dir="rtl"
                  style={{
                    fontSize: "18px",
                    fontWeight: "800",
                    textAlign: "right",
                  }}
                >
                  {slot(v.slots, "روزها و ساعت‌ها")}
                </div>
              </div>
            </div>
          </div>
        </section>
        <section aria-label="فرم تماس" style={{ background: "#F8F7F1" }}>
          <div
            className="split"
            style={{
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "80px 32px 110px",
            }}
          >
            <div
              className="glass rv"
              style={{
                borderRadius: "36px",
                padding: "clamp(24px, 3.5vw, 40px)",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              <h2 style={{ margin: "0", fontSize: "26px", fontWeight: "900" }}>
                ارسال پیام
              </h2>
              {v.open ? (
                <>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "20px",
                    }}
                  >
                    <div className="lbl">
                      موضوع
                      <div
                        role="radiogroup"
                        aria-label="موضوع پیام"
                        style={{
                          display: "flex",
                          gap: "8px",
                          flexWrap: "wrap",
                        }}
                      >
                        {(v.topics ?? []).map((t: any, i: number) => (
                          <Fragment key={t?.key ?? i}>
                            <button
                              role="radio"
                              aria-checked={t.sel}
                              onClick={t.pick}
                              style={css(t.style)}
                            >
                              {t.fa}
                            </button>
                          </Fragment>
                        ))}
                      </div>
                    </div>
                    {v.isB2b ? (
                      <>
                        <Link
                          href="/wholesale"
                          className="vfade"
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            gap: "12px",
                            padding: "14px 18px",
                            borderRadius: "18px",
                            background: "rgba(217,189,128,.25)",
                            fontSize: "14px",
                            fontWeight: "700",
                          }}
                        >
                          برای همکاری عمده، فرم ویژه‌ی همکاری سریع‌تر بررسی
                          می‌شود.
                          <svg
                            width="17"
                            height="17"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#8A6E35"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M19 12H5m6-6-6 6 6 6" />
                          </svg>
                        </Link>
                      </>
                    ) : null}
                    <div className="f2">
                      <label className="lbl">
                        نام و نام خانوادگی
                        <input
                          className="inp"
                          autoComplete="name"
                          data-field="نام و نام خانوادگی"
                        />
                      </label>
                      <label className="lbl">
                        شماره موبایل
                        <input
                          className="inp"
                          dir="ltr"
                          inputMode="tel"
                          placeholder="09xx xxx xxxx"
                          style={{ textAlign: "right" }}
                          data-field="شماره موبایل"
                        />
                      </label>
                    </div>
                    <label className="lbl">
                      پیام شما
                      <textarea className="inp" data-field="پیام شما" />
                    </label>
                    {v.error ? (
                      <p
                        role="alert"
                        className="ferr"
                        style={{
                          flexBasis: "100%",
                          margin: "0",
                          fontSize: "14px",
                        }}
                      >
                        {v.error}
                      </p>
                    ) : null}
                    <button
                      className="gbtn"
                      disabled={v.busy}
                      onClick={v.submit}
                      style={{
                        alignSelf: "flex-start",
                        minHeight: "58px",
                        padding: "0 40px",
                        border: "0",
                        borderRadius: "999px",
                        background: "#2B3122",
                        color: "#F8F7F1",
                        font: "800 16px Vazirmatn, sans-serif",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                      }}
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#D9BD80"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M21 3 3 10.5l7 2.5 2.5 7z" />
                        <path d="m10 13 4-4" />
                      </svg>
                      {v.busy ? "در حال ارسال…" : "ارسال پیام"}
                    </button>
                  </div>
                </>
              ) : null}
              {v.sent ? (
                <>
                  <div
                    className="vfade"
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: "14px",
                      textAlign: "center",
                      padding: "40px 0",
                    }}
                  >
                    <div
                      className="pulse"
                      style={{
                        width: "96px",
                        height: "96px",
                        borderRadius: "50%",
                        background: "#2B3122",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <svg
                        width="96"
                        height="96"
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
                    <h3
                      style={{
                        margin: "0",
                        fontSize: "26px",
                        fontWeight: "900",
                      }}
                    >
                      پیام شما رسید
                    </h3>
                    <p
                      style={{ margin: "0", color: "#4F5840", lineHeight: "2" }}
                    >
                      در {slot(v.slots, "ساعات پاسخ‌گویی")} با شما تماس
                      می‌گیریم.
                    </p>
                    <button
                      onClick={v.reset}
                      style={{
                        minHeight: "46px",
                        padding: "0 22px",
                        borderRadius: "999px",
                        border: "1px solid #B99756",
                        background: "transparent",
                        cursor: "pointer",
                        font: "700 14px Vazirmatn, sans-serif",
                        color: "#2B3122",
                      }}
                    >
                      پیام دیگر
                    </button>
                  </div>
                </>
              ) : null}
            </div>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "16px" }}
            >
              <div
                className="rv"
                style={{
                  position: "relative",
                  borderRadius: "32px",
                  overflow: "hidden",
                  minHeight: "300px",
                  background: "#E7E2D2",
                }}
              >
                <div
                  data-picture-slot
                  style={{
                    position: "absolute",
                    inset: "0",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "13px",
                    color: "#4F5840",
                    background:
                      "repeating-linear-gradient(45deg, rgba(168,185,138,.18) 0 14px, rgba(168,185,138,.08) 14px 28px)",
                  }}
                >
                  نقشه‌ی موقعیت
                </div>
                <div
                  className="glass"
                  style={{
                    position: "absolute",
                    right: "16px",
                    left: "16px",
                    bottom: "16px",
                    borderRadius: "22px",
                    padding: "16px 18px",
                    display: "flex",
                    gap: "12px",
                    alignItems: "flex-start",
                    fontSize: "14px",
                    lineHeight: "1.9",
                  }}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#8A6E35"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 21s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z" />
                    <circle cx="12" cy="9" r="2.5" />
                  </svg>
                  <div>
                    <b>منطقه قم، ایران</b>
                    <br />
                    {slot(v.slots, "نشانی دقیق دفتر")}
                  </div>
                </div>
              </div>
              <Link
                className="glass rv opt"
                href="/faq"
                style={{
                  borderRadius: "24px",
                  padding: "20px 22px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "12px",
                }}
              >
                <span
                  style={{
                    display: "flex",
                    gap: "12px",
                    alignItems: "center",
                    fontWeight: "800",
                  }}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#6B7656"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.2v.1" />
                  </svg>
                  پرسش‌های متداول
                </span>
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#8A6E35"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M19 12H5m6-6-6 6 6 6" />
                </svg>
              </Link>
              <Link
                className="glass rv opt"
                href="/track-order"
                style={{
                  borderRadius: "24px",
                  padding: "20px 22px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "12px",
                }}
              >
                <span
                  style={{
                    display: "flex",
                    gap: "12px",
                    alignItems: "center",
                    fontWeight: "800",
                  }}
                >
                  <svg
                    width="20"
                    height="20"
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
                  پیگیری سفارش
                </span>
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#8A6E35"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M19 12H5m6-6-6 6 6 6" />
                </svg>
              </Link>
            </div>
          </div>
        </section>
        <SiteFooter />
      </div>
    </>
  );
}
