/* eslint-disable */
// Generated from the PESTIRO design file TrackOrder.dc.html by tools/dc2tsx.py — edit the design and regenerate, or edit by hand.
import { Fragment } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/shell/SiteHeader";
import { SiteFooter } from "@/components/shell/SiteFooter";
import { css, slot } from "@/lib/css";

export function TrackOrderView({ v }: { v: any }) {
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
              padding: "36px 32px 40px",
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
                پیگیری سفارش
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
                  ORDER TRACKING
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
              پیگیری سفارش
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
              شماره سفارش و شماره موبایلی را که با آن خرید کرده‌اید وارد کنید تا
              وضعیت سفارش را ببینید.
            </p>
          </div>
        </section>
        <section aria-label="نتیجه پیگیری" style={{ background: "#F1F0E6" }}>
          <div
            style={{
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "0 32px 110px",
              display: "flex",
              flexDirection: "column",
              gap: "24px",
            }}
          >
            <div
              className="glass up"
              style={{
                animationDelay: ".2s",
                borderRadius: "36px",
                padding: "clamp(24px, 3.5vw, 40px)",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              <div className="f2">
                <label className="lbl">
                  شماره سفارش
                  <input
                    className="inp"
                    dir="ltr"
                    placeholder="PST-xxxx"
                    style={{
                      textAlign: "right",
                      fontFamily: "Montserrat, sans-serif",
                    }}
                    data-field="شماره سفارش"
                  />
                </label>
                <label className="lbl">
                  شماره موبایل ثبت‌شده
                  <input
                    className="inp"
                    dir="ltr"
                    inputMode="tel"
                    placeholder="09xx xxx xxxx"
                    style={{
                      textAlign: "right",
                      fontFamily: "Montserrat, sans-serif",
                    }}
                    data-field="شماره موبایل ثبت‌شده"
                  />
                </label>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "16px",
                  flexWrap: "wrap",
                }}
              >
                <span
                  style={{
                    fontSize: "13px",
                    lineHeight: "1.9",
                    color: "#4F5840",
                  }}
                >
                  وارد حساب هستید؟ همه‌ی سفارش‌ها در{" "}
                  <Link
                    href="/account"
                    style={{
                      borderBottom: "1px solid #B99756",
                      color: "#2B3122",
                      fontWeight: "700",
                    }}
                  >
                    حساب کاربری
                  </Link>{" "}
                  است.
                </span>
                <button
                  className="gbtn"
                  disabled={v.busy}
                  onClick={v.find}
                  style={{
                    minHeight: "56px",
                    padding: "0 36px",
                    border: "0",
                    borderRadius: "999px",
                    background: "#2B3122",
                    color: "#F8F7F1",
                    font: "800 15px Vazirmatn, sans-serif",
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
                    <circle cx="11" cy="11" r="7" />
                    <path d="m20 20-4-4" />
                  </svg>
                  {v.busy ? "در حال جست‌وجو…" : "پیگیری سفارش"}
                </button>
              </div>
            </div>
            {v.notFound ? (
              <p
                role="alert"
                className="ferr vfade"
                style={{
                  margin: "0",
                  padding: "16px 20px",
                  borderRadius: "18px",
                  background: "rgba(185,151,86,.15)",
                  fontSize: "15px",
                }}
              >
                {v.notFound}
              </p>
            ) : null}
            {v.found ? (
              <>
                <div className="vfade split" style={{ gap: "20px" }}>
                  <div
                    className="glass"
                    style={{
                      borderRadius: "32px",
                      padding: "30px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "22px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "12px",
                        flexWrap: "wrap",
                      }}
                    >
                      <h2
                        style={{
                          margin: "0",
                          fontSize: "22px",
                          fontWeight: "900",
                        }}
                      >
                        سفارش{" "}
                        <span
                          dir="ltr"
                          style={{ fontFamily: "Montserrat, sans-serif" }}
                        >
                          {v.num}
                        </span>
                      </h2>
                      <span
                        style={{
                          padding: "8px 16px",
                          borderRadius: "999px",
                          background: "rgba(217,189,128,.35)",
                          color: "#5E4A20",
                          fontSize: "13px",
                          fontWeight: "700",
                        }}
                      >
                        {v.statusLabel}
                      </span>
                    </div>
                    {v.timeline}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "16px",
                    }}
                  >
                    <div
                      className="glass"
                      style={{
                        borderRadius: "28px",
                        padding: "24px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "12px",
                      }}
                    >
                      <div style={{ fontWeight: "800" }}>اقلام سفارش</div>
                      {v.items}
                    </div>
                    <div
                      className="glass"
                      style={{
                        borderRadius: "28px",
                        padding: "24px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "10px",
                        fontSize: "14px",
                        lineHeight: "1.9",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          gap: "10px",
                          alignItems: "center",
                          fontWeight: "800",
                        }}
                      >
                        <svg
                          width="19"
                          height="19"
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
                        {v.shipName}
                      </div>
                      <div style={{ color: "#4F5840" }}>
                        کد رهگیری را در سامانه‌ی پست هم می‌توانید دنبال کنید.
                      </div>
                      <div
                        dir="ltr"
                        style={{
                          font: "700 16px Montserrat, sans-serif",
                          textAlign: "right",
                        }}
                      >
                        {slot(v.slots, "کد رهگیری پست")}
                      </div>
                    </div>
                    <Link
                      href="/contact"
                      style={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        gap: "8px",
                        minHeight: "52px",
                        borderRadius: "999px",
                        border: "1px solid #B99756",
                        fontWeight: "700",
                      }}
                    >
                      سؤالی دارید؟ تماس با ما
                    </Link>
                  </div>
                </div>
              </>
            ) : null}
          </div>
        </section>
        <SiteFooter />
      </div>
    </>
  );
}
