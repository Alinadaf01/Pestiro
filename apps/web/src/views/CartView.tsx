/* eslint-disable */
// Generated from the PESTIRO design file Cart.dc.html by tools/dc2tsx.py — edit the design and regenerate, or edit by hand.
import { Fragment } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/shell/SiteHeader";
import { SiteFooter } from "@/components/shell/SiteFooter";
import { css, slot } from "@/lib/css";

export function CartView({ v }: { v: any }) {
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
              <Link href="/products">محصولات</Link>
              <span aria-hidden="true">/</span>
              <span
                aria-current="page"
                style={{ color: "#2B3122", fontWeight: "700" }}
              >
                سبد خرید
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
                  YOUR CART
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
              سبد خرید
            </h1>

            <nav
              aria-label="مراحل خرید"
              className="up glass stp"
              style={{
                animationDelay: ".15s",
                marginTop: "10px",
                display: "flex",
                alignItems: "center",
                gap: "14px",
                padding: "14px 22px",
                borderRadius: "999px",
                maxWidth: "760px",
              }}
            >
              <div
                aria-current="step"
                style={{ display: "flex", alignItems: "center", gap: "10px" }}
              >
                <span
                  style={{
                    width: "38px",
                    height: "38px",
                    flex: "0 0 auto",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "#2B3122",
                    color: "#F8F7F1",
                    border: "1px solid rgba(185,151,86,.5)",
                    fontWeight: "800",
                    fontSize: "15px",
                    boxShadow: "0 0 0 5px rgba(185,151,86,.3)",
                  }}
                >
                  ۱
                </span>
                <span
                  style={{
                    fontSize: "14px",
                    fontWeight: "800",
                    color: "#2B3122",
                    whiteSpace: "nowrap",
                  }}
                >
                  سبد خرید
                </span>
              </div>
              <div
                aria-hidden="true"
                style={{
                  flex: "1 1 40px",
                  minWidth: "24px",
                  height: "2px",
                  borderRadius: "2px",
                  background: "rgba(185,151,86,.25)",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div
                  className="bar"
                  style={{
                    position: "absolute",
                    inset: "0",
                    width: "0%",
                    background: "#B99756",
                  }}
                />
              </div>
              <div
                style={{ display: "flex", alignItems: "center", gap: "10px" }}
              >
                <span
                  style={{
                    width: "38px",
                    height: "38px",
                    flex: "0 0 auto",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "rgba(255,255,255,.6)",
                    color: "#4F5840",
                    border: "1px solid rgba(185,151,86,.5)",
                    fontWeight: "800",
                    fontSize: "15px",
                  }}
                >
                  ۲
                </span>
                <span
                  className="stl"
                  style={{
                    fontSize: "14px",
                    fontWeight: "600",
                    color: "#2B3122",
                    whiteSpace: "nowrap",
                  }}
                >
                  اطلاعات ارسال
                </span>
              </div>
              <div
                aria-hidden="true"
                style={{
                  flex: "1 1 40px",
                  minWidth: "24px",
                  height: "2px",
                  borderRadius: "2px",
                  background: "rgba(185,151,86,.25)",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div
                  className="bar"
                  style={{
                    position: "absolute",
                    inset: "0",
                    width: "0%",
                    background: "#B99756",
                  }}
                />
              </div>
              <div
                style={{ display: "flex", alignItems: "center", gap: "10px" }}
              >
                <span
                  style={{
                    width: "38px",
                    height: "38px",
                    flex: "0 0 auto",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "rgba(255,255,255,.6)",
                    color: "#4F5840",
                    border: "1px solid rgba(185,151,86,.5)",
                    fontWeight: "800",
                    fontSize: "15px",
                  }}
                >
                  ۳
                </span>
                <span
                  className="stl"
                  style={{
                    fontSize: "14px",
                    fontWeight: "600",
                    color: "#2B3122",
                    whiteSpace: "nowrap",
                  }}
                >
                  پرداخت
                </span>
              </div>
            </nav>
          </div>
        </section>
        <section aria-label="سبد خرید" style={{ background: "#F8F7F1" }}>
          <div
            style={{
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "56px 32px 110px",
            }}
          >
            {v.hasItems ? (
              <>
                <div className="split">
                  <div
                    className="glass up"
                    style={{
                      animationDelay: ".2s",
                      borderRadius: "32px",
                      padding: "14px",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        padding: "10px 18px 16px",
                        borderBottom: "1px solid rgba(185,151,86,.3)",
                      }}
                    >
                      <h2
                        style={{
                          margin: "0",
                          fontSize: "20px",
                          fontWeight: "900",
                        }}
                      >
                        {v.countFa} کالا در سبد شما
                      </h2>
                      <Link
                        href="/products"
                        style={{
                          fontSize: "14px",
                          fontWeight: "700",
                          borderBottom: "1px solid #B99756",
                        }}
                      >
                        ادامه‌ی خرید
                      </Link>
                    </div>
                    {(v.lines ?? []).map((l: any, i: number) => (
                      <Fragment key={l?.key ?? i}>
                        <div
                          className="row cline"
                          style={{ padding: "18px", borderRadius: "24px" }}
                        >
                          <Link
                            href={l.href}
                            style={{
                              display: "block",
                              width: "96px",
                              height: "96px",
                              borderRadius: "20px",
                              overflow: "hidden",
                              background: "#141410",
                            }}
                          >
                            <img
                              src={l.img}
                              alt={l.alt}
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                                display: "block",
                              }}
                            />
                          </Link>
                          <div
                            style={{
                              minWidth: "0",
                              display: "flex",
                              flexDirection: "column",
                              gap: "4px",
                            }}
                          >
                            <div
                              dir="ltr"
                              style={{
                                fontFamily: "'Cormorant Garamond', serif",
                                fontStyle: "italic",
                                fontSize: "17px",
                                color: "#8A6E35",
                                textAlign: "right",
                              }}
                            >
                              {l.en}
                            </div>
                            <Link
                              href={l.href}
                              style={{ fontSize: "18px", fontWeight: "800" }}
                            >
                              {l.fa}
                            </Link>
                            <div style={{ fontSize: "13px", color: "#4F5840" }}>
                              پسته با پوست · {l.w} ·{" "}
                              {slot(l?.slots ?? v.slots, "قیمت واحد")} تومان
                            </div>
                          </div>
                          <div
                            className="cctl"
                            style={{
                              display: "flex",
                              flexDirection: "column",
                              alignItems: "flex-end",
                              gap: "10px",
                            }}
                          >
                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "2px",
                                padding: "3px",
                                borderRadius: "999px",
                                border: "1px solid rgba(185,151,86,.45)",
                                background: "rgba(255,255,255,.7)",
                              }}
                            >
                              <button
                                className="qb"
                                aria-label="یکی بیشتر"
                                onClick={l.inc}
                                style={{
                                  width: "44px",
                                  height: "44px",
                                  border: "0",
                                  borderRadius: "50%",
                                  background: "transparent",
                                  cursor: "pointer",
                                  font: "700 18px Vazirmatn, sans-serif",
                                  color: "#2B3122",
                                }}
                              >
                                +
                              </button>
                              <output
                                aria-live="polite"
                                style={{
                                  minWidth: "26px",
                                  textAlign: "center",
                                  fontWeight: "800",
                                }}
                              >
                                {l.qFa}
                              </output>
                              <button
                                className="qb"
                                aria-label="یکی کمتر"
                                onClick={l.dec}
                                style={{
                                  width: "44px",
                                  height: "44px",
                                  border: "0",
                                  borderRadius: "50%",
                                  background: "transparent",
                                  cursor: "pointer",
                                  font: "700 18px Vazirmatn, sans-serif",
                                  color: "#2B3122",
                                }}
                              >
                                −
                              </button>
                            </div>
                            <button
                              className="icb"
                              aria-label={`حذف ${l.fa} از سبد`}
                              onClick={l.del}
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "6px",
                                minHeight: "36px",
                                padding: "0 12px",
                                border: "0",
                                borderRadius: "999px",
                                background: "transparent",
                                cursor: "pointer",
                                font: "500 13px Vazirmatn, sans-serif",
                                color: "#6B7656",
                              }}
                            >
                              <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="#6B7656"
                                strokeWidth="1.6"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                              >
                                <path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3" />
                              </svg>
                              حذف
                            </button>
                          </div>
                        </div>
                      </Fragment>
                    ))}
                  </div>
                  <aside
                    aria-label="خلاصه سفارش"
                    className="glass up"
                    style={{
                      animationDelay: ".3s",
                      borderRadius: "32px",
                      padding: "28px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "18px",
                    }}
                  >
                    <h2
                      style={{
                        margin: "0",
                        fontSize: "20px",
                        fontWeight: "900",
                      }}
                    >
                      خلاصه‌ی سفارش
                    </h2>
                    <dl
                      style={{
                        margin: "0",
                        display: "grid",
                        gridTemplateColumns: "1fr auto",
                        rowGap: "14px",
                        fontSize: "15px",
                      }}
                    >
                      <dt style={{ color: "#4F5840" }}>
                        جمع کالاها ({v.qtyFa})
                      </dt>
                      <dd style={{ margin: "0", fontWeight: "700" }}>
                        {v.subtotal} تومان
                      </dd>
                      <dt style={{ color: "#4F5840" }}>هزینه‌ی ارسال</dt>
                      <dd
                        style={{
                          margin: "0",
                          fontSize: "13px",
                          color: "#6B7656",
                        }}
                      >
                        در مرحله‌ی بعد
                      </dd>
                      {v.codeOn ? (
                        <>
                          <dt style={{ color: "#4F5840" }}>کد تخفیف</dt>
                          <dd
                            style={{
                              margin: "0",
                              fontWeight: "700",
                              color: "#6B7656",
                            }}
                          >
                            − {v.discount} تومان
                          </dd>
                        </>
                      ) : null}
                    </dl>
                    <div style={{ display: "flex", gap: "8px" }}>
                      <label
                        htmlFor="code"
                        style={{
                          position: "absolute",
                          width: "1px",
                          height: "1px",
                          overflow: "hidden",
                          clip: "rect(0 0 0 0)",
                        }}
                      >
                        کد تخفیف
                      </label>
                      <input
                        id="code"
                        className="inp"
                        placeholder="کد تخفیف"
                        value={v.code}
                        onChange={v.setCode}
                        onKeyDown={v.codeKey}
                        style={{ minHeight: "48px", flex: "1" }}
                      />
                      <button
                        onClick={v.applyCode}
                        disabled={v.codeBusy}
                        style={{
                          minHeight: "48px",
                          padding: "0 18px",
                          borderRadius: "16px",
                          border: "1px solid #2B3122",
                          background: "transparent",
                          cursor: "pointer",
                          font: "700 14px Vazirmatn, sans-serif",
                          color: "#2B3122",
                        }}
                      >
                        {v.codeLabel}
                      </button>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "baseline",
                        paddingTop: "18px",
                        borderTop: "1px solid rgba(185,151,86,.35)",
                      }}
                    >
                      <span style={{ fontWeight: "700" }}>
                        مبلغ قابل پرداخت
                      </span>
                      <span style={{ fontSize: "26px", fontWeight: "900" }}>
                        {v.total}{" "}
                        <span
                          style={{
                            fontSize: "13px",
                            fontWeight: "500",
                            color: "#6B7656",
                          }}
                        >
                          تومان
                        </span>
                      </span>
                    </div>
                    <Link
                      className="gbtn"
                      href="/checkout"
                      style={{
                        minHeight: "60px",
                        borderRadius: "999px",
                        background: "#2B3122",
                        color: "#F8F7F1",
                        fontWeight: "800",
                        fontSize: "16px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "12px",
                      }}
                    >
                      ادامه و تکمیل خرید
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
                        <path d="M19 12H5m6-6-6 6 6 6" />
                      </svg>
                    </Link>
                    <div
                      style={{
                        display: "flex",
                        gap: "10px",
                        alignItems: "flex-start",
                        fontSize: "13px",
                        lineHeight: "1.9",
                        color: "#4F5840",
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
                        <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                      </svg>
                      <span>
                        برای تکمیل خرید، با شماره موبایل و کد پیامکی وارد حساب
                        می‌شوید.
                      </span>
                    </div>
                  </aside>
                </div>
              </>
            ) : null}
            {v.isEmpty ? (
              <>
                <div
                  className="glass vfade"
                  style={{
                    borderRadius: "36px",
                    padding: "72px 32px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "18px",
                    textAlign: "center",
                  }}
                >
                  <div
                    className="float"
                    style={{
                      width: "110px",
                      height: "110px",
                      borderRadius: "50%",
                      background: "rgba(168,185,138,.3)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg
                      width="44"
                      height="44"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#6B7656"
                      strokeWidth="1.3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8z" />
                      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
                    </svg>
                  </div>
                  <h2
                    style={{ margin: "0", fontSize: "28px", fontWeight: "900" }}
                  >
                    سبد خرید شما خالی است
                  </h2>
                  <p style={{ margin: "0", color: "#4F5840", lineHeight: "2" }}>
                    سه رقم پسته‌ی با پوست PESTIRO در فروشگاه منتظر انتخاب شماست.
                  </p>
                  <Link
                    className="gbtn"
                    href="/products"
                    style={{
                      padding: "16px 34px",
                      borderRadius: "999px",
                      background: "#2B3122",
                      color: "#F8F7F1",
                      fontWeight: "800",
                    }}
                  >
                    مشاهده محصولات
                  </Link>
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
