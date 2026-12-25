/* eslint-disable */
// Generated from the PESTIRO design file Checkout.dc.html by tools/dc2tsx.py — edit the design and regenerate, or edit by hand.
import { Fragment } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/shell/SiteHeader";
import { SiteFooter } from "@/components/shell/SiteFooter";
import { PROVINCES } from "@/lib/provinces";
import { css, slot } from "@/lib/css";

export function CheckoutView({ v }: { v: any }) {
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
              <Link href="/cart">سبد خرید</Link>
              <span aria-hidden="true">/</span>
              <span
                aria-current="page"
                style={{ color: "#2B3122", fontWeight: "700" }}
              >
                تکمیل خرید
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
                  CHECKOUT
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
              تکمیل خرید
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
              <Link
                href="/cart"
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
                  }}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#D9BD80"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m5 12.5 4.5 4.5L19 7.5" />
                  </svg>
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
                  سبد خرید
                </span>
              </Link>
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
                    width: "100%",
                    background: "#B99756",
                  }}
                />
              </div>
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
                  ۲
                </span>
                <span
                  style={{
                    fontSize: "14px",
                    fontWeight: "800",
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
        <section aria-label="تکمیل خرید" style={{ background: "#F8F7F1" }}>
          <div
            className="split"
            style={{
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "56px 32px 110px",
            }}
          >
            <div
              style={{ display: "flex", flexDirection: "column", gap: "20px" }}
            >
              <div
                className="glass up"
                style={{
                  animationDelay: "0.2s",
                  borderRadius: "32px",
                  padding: "clamp(22px, 3vw, 32px)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "20px",
                }}
              >
                <div
                  style={{ display: "flex", alignItems: "center", gap: "14px" }}
                >
                  <span
                    dir="ltr"
                    style={{
                      width: "42px",
                      height: "42px",
                      flex: "0 0 auto",
                      borderRadius: "50%",
                      border: "1px solid #B99756",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "20px",
                      color: "#8A6E35",
                    }}
                  >
                    I
                  </span>
                  <h2
                    style={{ margin: "0", fontSize: "21px", fontWeight: "900" }}
                  >
                    نشانی تحویل
                  </h2>
                </div>
                <div
                  role="radiogroup"
                  aria-label="نشانی تحویل"
                  style={{
                    display: "grid",
                    gridTemplateColumns:
                      "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
                    gap: "12px",
                  }}
                >
                  {(v.addrs ?? []).map((o: any, i: number) => (
                    <Fragment key={o?.key ?? i}>
                      <button
                        className="opt"
                        role="radio"
                        aria-checked={o.sel}
                        onClick={o.pick}
                        disabled={o.disabled}
                        style={css(o.style)}
                      >
                        <span
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            gap: "10px",
                          }}
                        >
                          <span
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "10px",
                              fontWeight: "800",
                              fontSize: "16px",
                            }}
                          >
                            {o.isNew ? (
                              <>
                                <svg
                                  width="18"
                                  height="18"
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
                              </>
                            ) : null}
                            {o.isSaved ? (
                              <>
                                <svg
                                  width="18"
                                  height="18"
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
                              </>
                            ) : null}
                            {o.t}
                          </span>
                          <span aria-hidden="true" style={css(o.dot)} />
                        </span>
                        <span
                          style={{
                            fontSize: "13px",
                            lineHeight: "1.9",
                            color: "#4F5840",
                          }}
                        >
                          {o.isSaved ? <>{o.dNode}</> : null}
                          {o.isNew ? <>{o.d}</> : null}
                        </span>
                      </button>
                    </Fragment>
                  ))}
                </div>
                {v.newAddr ? (
                  <>
                    <div className="vfade f2">
                      <label className="lbl">
                        نام و نام خانوادگی گیرنده
                        <input
                          className="inp"
                          autoComplete="name"
                          data-field="نام و نام خانوادگی گیرنده"
                        />
                      </label>
                      <label className="lbl">
                        موبایل گیرنده
                        <input
                          className="inp"
                          dir="ltr"
                          inputMode="tel"
                          placeholder="09xx xxx xxxx"
                          style={{ textAlign: "right" }}
                          data-field="موبایل گیرنده"
                        />
                      </label>
                      <label className="lbl">
                        استان
                        <select
                          className="inp"
                          data-field="استان"
                          defaultValue=""
                        >
                          <option value="" disabled>
                            انتخاب استان
                          </option>
                          {PROVINCES.map((p) => (
                            <option key={p}>{p}</option>
                          ))}
                        </select>
                      </label>
                      <label className="lbl">
                        شهر
                        <input className="inp" data-field="شهر" />
                      </label>
                      <label className="lbl" style={{ gridColumn: "1 / -1" }}>
                        نشانی کامل
                        <input
                          className="inp"
                          placeholder="خیابان، کوچه، پلاک، واحد"
                          data-field="نشانی کامل"
                        />
                      </label>
                      <label className="lbl">
                        کد پستی
                        <input
                          className="inp"
                          dir="ltr"
                          inputMode="numeric"
                          placeholder="xxxxxxxxxx"
                          style={{ textAlign: "right" }}
                          data-field="کد پستی"
                        />
                      </label>
                      <label className="lbl">
                        عنوان نشانی
                        <input
                          className="inp"
                          placeholder="مثلاً خانه"
                          data-field="عنوان نشانی"
                        />
                      </label>
                    </div>
                  </>
                ) : null}
              </div>
              <div
                className="glass up"
                style={{
                  animationDelay: "0.25s",
                  borderRadius: "32px",
                  padding: "clamp(22px, 3vw, 32px)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "20px",
                }}
              >
                <div
                  style={{ display: "flex", alignItems: "center", gap: "14px" }}
                >
                  <span
                    dir="ltr"
                    style={{
                      width: "42px",
                      height: "42px",
                      flex: "0 0 auto",
                      borderRadius: "50%",
                      border: "1px solid #B99756",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "20px",
                      color: "#8A6E35",
                    }}
                  >
                    II
                  </span>
                  <h2
                    style={{ margin: "0", fontSize: "21px", fontWeight: "900" }}
                  >
                    روش ارسال
                  </h2>
                </div>
                <div
                  role="radiogroup"
                  aria-label="روش ارسال"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                  }}
                >
                  {(v.ships ?? []).map((o: any, i: number) => (
                    <Fragment key={o?.key ?? i}>
                      <button
                        className="opt"
                        role="radio"
                        aria-checked={o.sel}
                        onClick={o.pick}
                        disabled={o.disabled}
                        style={css(o.style)}
                      >
                        <span
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            gap: "12px",
                            flexWrap: "wrap",
                          }}
                        >
                          <span
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "12px",
                            }}
                          >
                            <span aria-hidden="true" style={css(o.dot)} />
                            <span
                              style={{
                                display: "flex",
                                flexDirection: "column",
                                gap: "2px",
                                textAlign: "right",
                              }}
                            >
                              <span
                                style={{ fontWeight: "800", fontSize: "16px" }}
                              >
                                {o.t}
                              </span>
                              <span
                                style={{ fontSize: "13px", color: "#4F5840" }}
                              >
                                تحویل {o.dNode}
                              </span>
                            </span>
                          </span>
                          {o.pNode}
                        </span>
                      </button>
                    </Fragment>
                  ))}
                </div>
              </div>
              <div
                className="glass up"
                style={{
                  animationDelay: "0.3s",
                  borderRadius: "32px",
                  padding: "clamp(22px, 3vw, 32px)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "20px",
                }}
              >
                <div
                  style={{ display: "flex", alignItems: "center", gap: "14px" }}
                >
                  <span
                    dir="ltr"
                    style={{
                      width: "42px",
                      height: "42px",
                      flex: "0 0 auto",
                      borderRadius: "50%",
                      border: "1px solid #B99756",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "20px",
                      color: "#8A6E35",
                    }}
                  >
                    III
                  </span>
                  <h2
                    style={{ margin: "0", fontSize: "21px", fontWeight: "900" }}
                  >
                    فاکتور
                  </h2>
                </div>
                <button
                  role="switch"
                  aria-checked={v.inv}
                  onClick={v.toggleInv}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "16px",
                    padding: "16px 20px",
                    borderRadius: "20px",
                    border: "1px solid rgba(185,151,86,.4)",
                    background: "rgba(255,255,255,.6)",
                    cursor: "pointer",
                    font: "700 15px Vazirmatn, sans-serif",
                    color: "#2B3122",
                    textAlign: "right",
                  }}
                >
                  <span
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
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
                      <path d="M7 3h7l5 5v13H7z" />
                      <path d="M14 3v5h5M10 13h6M10 17h6" />
                    </svg>
                    فاکتور رسمی به نام شرکت می‌خواهم
                  </span>
                  <span aria-hidden="true" style={css(v.swTrack)}>
                    <span style={css(v.swKnob)} />
                  </span>
                </button>
                {v.inv ? (
                  <>
                    <div className="vfade f2">
                      <label className="lbl">
                        نام شرکت
                        <input className="inp" data-field="نام شرکت" />
                      </label>
                      <label className="lbl">
                        شناسه ملی
                        <input
                          className="inp"
                          dir="ltr"
                          inputMode="numeric"
                          style={{ textAlign: "right" }}
                          data-field="شناسه ملی"
                        />
                      </label>
                      <p
                        style={{
                          gridColumn: "1 / -1",
                          margin: "0",
                          fontSize: "13px",
                          color: "#6B7656",
                        }}
                      >
                        برای فاکتور رسمی، نام شرکت و شناسه ملی الزامی است.
                      </p>
                    </div>
                  </>
                ) : null}
              </div>
              <div
                className="glass up"
                style={{
                  animationDelay: "0.35s",
                  borderRadius: "32px",
                  padding: "clamp(22px, 3vw, 32px)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "20px",
                }}
              >
                <div
                  style={{ display: "flex", alignItems: "center", gap: "14px" }}
                >
                  <span
                    dir="ltr"
                    style={{
                      width: "42px",
                      height: "42px",
                      flex: "0 0 auto",
                      borderRadius: "50%",
                      border: "1px solid #B99756",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "20px",
                      color: "#8A6E35",
                    }}
                  >
                    IV
                  </span>
                  <h2
                    style={{ margin: "0", fontSize: "21px", fontWeight: "900" }}
                  >
                    روش پرداخت
                  </h2>
                </div>
                <div
                  role="radiogroup"
                  aria-label="روش پرداخت"
                  style={{
                    display: "grid",
                    gridTemplateColumns:
                      "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
                    gap: "12px",
                  }}
                >
                  {(v.pays ?? []).map((o: any, i: number) => (
                    <Fragment key={o?.key ?? i}>
                      <button
                        className="opt"
                        role="radio"
                        aria-checked={o.sel}
                        onClick={o.pick}
                        disabled={o.disabled}
                        style={css(o.style)}
                      >
                        <span
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            gap: "10px",
                          }}
                        >
                          <span
                            data-picture-slot="contain"
                            style={{
                              width: "72px",
                              height: "40px",
                              borderRadius: "10px",
                              background: "rgba(168,185,138,.22)",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontSize: "10px",
                              color: "#4F5840",
                            }}
                          >
                            لوگوی درگاه
                          </span>
                          <span aria-hidden="true" style={css(o.dot)} />
                        </span>
                        <span style={{ fontWeight: "800", fontSize: "16px" }}>
                          {o.t}
                        </span>
                        <span style={{ fontSize: "13px", color: "#4F5840" }}>
                          {o.d}
                        </span>
                      </button>
                    </Fragment>
                  ))}
                </div>
              </div>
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
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <h2
                  style={{ margin: "0", fontSize: "20px", fontWeight: "900" }}
                >
                  سفارش شما
                </h2>
                <Link
                  href="/cart"
                  style={{
                    fontSize: "13px",
                    fontWeight: "700",
                    borderBottom: "1px solid #B99756",
                  }}
                >
                  ویرایش سبد
                </Link>
              </div>
              {(v.mini ?? []).map((m: any, i: number) => (
                <Fragment key={m?.key ?? i}>
                  <div
                    style={{
                      display: "flex",
                      gap: "14px",
                      alignItems: "center",
                    }}
                  >
                    <span
                      style={{
                        position: "relative",
                        width: "64px",
                        height: "64px",
                        flex: "0 0 auto",
                        borderRadius: "16px",
                        overflow: "hidden",
                        background: "#141410",
                      }}
                    >
                      <img
                        src={m.img}
                        alt={m.alt}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          display: "block",
                        }}
                      />
                    </span>
                    <div style={{ flex: "1", minWidth: "0" }}>
                      <div style={{ fontWeight: "800" }}>{m.fa}</div>
                      <div style={{ fontSize: "13px", color: "#4F5840" }}>
                        {m.w} · {m.q}
                      </div>
                    </div>
                    <div
                      style={{
                        fontSize: "14px",
                        fontWeight: "700",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {slot(m?.slots ?? v.slots, "مبلغ")}
                    </div>
                  </div>
                </Fragment>
              ))}
              <dl
                style={{
                  margin: "0",
                  display: "grid",
                  gridTemplateColumns: "1fr auto",
                  rowGap: "12px",
                  fontSize: "15px",
                  paddingTop: "16px",
                  borderTop: "1px solid rgba(185,151,86,.3)",
                }}
              >
                <dt style={{ color: "#4F5840" }}>جمع کالاها</dt>
                <dd style={{ margin: "0", fontWeight: "700" }}>
                  {v.subtotal} تومان
                </dd>
                <dt style={{ color: "#4F5840" }}>ارسال ({v.shipName})</dt>
                <dd style={{ margin: "0", fontWeight: "700" }}>
                  {v.shipCost} تومان
                </dd>
              </dl>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  paddingTop: "16px",
                  borderTop: "1px solid rgba(185,151,86,.35)",
                }}
              >
                <span style={{ fontWeight: "700" }}>مبلغ قابل پرداخت</span>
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
              <label
                style={{
                  display: "flex",
                  gap: "10px",
                  alignItems: "flex-start",
                  fontSize: "13px",
                  lineHeight: "1.9",
                  color: "#4F5840",
                  cursor: "pointer",
                }}
              >
                <input
                  type="checkbox"
                  checked={v.terms}
                  onChange={v.toggleTerms}
                  style={{
                    width: "20px",
                    height: "20px",
                    margin: "3px 0 0",
                    accentColor: "#2B3122",
                    flex: "0 0 auto",
                  }}
                />
                <span>
                  <Link
                    href="/legal"
                    style={{
                      borderBottom: "1px solid #B99756",
                      color: "#2B3122",
                    }}
                  >
                    قوانین و مقررات
                  </Link>{" "}
                  و{" "}
                  <Link
                    href="/legal"
                    style={{
                      borderBottom: "1px solid #B99756",
                      color: "#2B3122",
                    }}
                  >
                    شرایط ارسال و بازگشت کالا
                  </Link>{" "}
                  را خوانده‌ام و می‌پذیرم.
                </span>
              </label>
              <button
                type="button"
                className="gbtn"
                onClick={v.pay}
                disabled={v.payDisabled}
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
                <svg
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#D9BD80"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
                {v.payLabel}
              </button>
              {v.error ? (
                <p
                  role="alert"
                  className="ferr"
                  style={{ margin: 0, textAlign: "center", lineHeight: 1.9 }}
                >
                  {v.error}
                </p>
              ) : null}
              <div
                style={{
                  textAlign: "center",
                  fontSize: "12px",
                  color: "#6B7656",
                }}
              >
                پس از پرداخت، به صفحه‌ی وضعیت سفارش برمی‌گردید.
              </div>
            </aside>
          </div>
        </section>
        <SiteFooter />
      </div>
    </>
  );
}
