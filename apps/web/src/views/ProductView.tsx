/* eslint-disable */
// Generated from the PESTIRO design file Product-Akbari.dc.html by tools/dc2tsx.py — edit the design and regenerate, or edit by hand.
import { Fragment } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/shell/SiteHeader";
import { SiteFooter } from "@/components/shell/SiteFooter";
import { SiteImg } from "@/components/shell/SiteImg";
import { css, slot } from "@/lib/css";

export function ProductView({ v }: { v: any }) {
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
              top: "-120px",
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
              bottom: "-160px",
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
              padding: "36px 32px 110px",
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
              <Link href="/products">فروشگاه</Link>
              <span aria-hidden="true">/</span>
              <span style={{ color: "#2B3122", fontWeight: "700" }}>
                {v.name}
              </span>
            </nav>
            <div
              className="pgrid"
              style={{
                marginTop: "28px",
                display: "grid",
                gap: "48px",
                alignItems: "start",
              }}
            >
              <div
                className="up"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                  animationDelay: ".1s",
                }}
              >
                <div
                  style={{
                    position: "relative",
                    aspectRatio: "1",
                    borderRadius: "36px",
                    overflow: "hidden",
                    background: "#141410",
                    boxShadow:
                      "0 50px 90px -40px rgba(31,36,24,.7), 0 0 0 8px rgba(255,255,255,.55), 0 0 0 9px rgba(185,151,86,.5)",
                  }}
                >
                  <img src={v.img} alt={v.alt} style={css(v.g0)} />
                  <div style={css(v.g1)}>
                    <div
                      style={{
                        position: "absolute",
                        inset: "0",
                        background:
                          "radial-gradient(circle at 50% 45%, #F8F7F1, #E7E2D2 70%)",
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="spin"
                      style={{
                        position: "absolute",
                        width: "74%",
                        aspectRatio: "1",
                        borderRadius: "50%",
                        border: "1px dashed rgba(185,151,86,.6)",
                      }}
                    />
                    <div
                      aria-hidden="true"
                      style={{
                        position: "absolute",
                        bottom: "15%",
                        width: "40%",
                        height: "26px",
                        borderRadius: "50%",
                        background: "rgba(47,53,38,.3)",
                        filter: "blur(12px)",
                      }}
                    />
                    <div className="float" style={{ position: "relative" }}>
                      <div className="tin" style={css(`--tw: ${v.tinW}`)}>
                        <div className="lid" />
                        <div className="bd">
                          <div className="lb">
                            <div
                              data-picture-slot="contain"
                              style={{
                                width: "110px",
                                height: "50px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: "10px",
                                color: "#6B7656",
                              }}
                            >
                              لوگو
                            </div>
                            <div
                              style={{
                                fontSize: "12px",
                                fontWeight: "700",
                                color: "#4F5840",
                              }}
                            >
                              {v.fa}
                            </div>
                            <div
                              dir="ltr"
                              style={{
                                fontFamily: "Montserrat, sans-serif",
                                fontSize: "9px",
                                letterSpacing: ".25em",
                                color: "#6B7656",
                              }}
                            >
                              {v.wLatin}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <img
                    src={v.thumbs?.[2]?.src}
                    alt="خوشه‌های پسته‌ی رسیده روی درخت"
                    style={css(v.g2)}
                  />
                  <img
                    src={v.thumbs?.[3]?.src}
                    alt="باغ پسته در دامنه‌ی تپه‌های سنگی"
                    style={css(v.g3)}
                  />
                  <div
                    style={{
                      position: "absolute",
                      top: "18px",
                      right: "18px",
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "9px 16px",
                      borderRadius: "999px",
                      background: "rgba(255,255,255,.6)",
                      backdropFilter: "blur(16px)",
                      WebkitBackdropFilter: "blur(16px)",
                      border: "1px solid rgba(185,151,86,.45)",
                    }}
                  >
                    <span
                      dir="ltr"
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontStyle: "italic",
                        fontSize: "16px",
                        color: "#8A6E35",
                      }}
                    >
                      Original
                    </span>
                    <span
                      style={{
                        width: "1px",
                        height: "14px",
                        background: "#B99756",
                      }}
                    />
                    <span style={{ fontSize: "12px", fontWeight: "700" }}>
                      {v.gLabel}
                    </span>
                  </div>
                </div>
                <div
                  role="group"
                  aria-label="تصاویر محصول"
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
                    gap: "12px",
                  }}
                >
                  {(v.thumbs ?? []).map((t: any, i: number) => (
                    <Fragment key={t?.key ?? i}>
                      <button
                        className="thumb"
                        aria-label={t.label}
                        aria-pressed={t.sel}
                        onClick={t.pick}
                        style={css(t.style)}
                      >
                        {t.isImg ? (
                          <>
                            <img
                              src={t.src}
                              alt=""
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                                display: "block",
                              }}
                            />
                          </>
                        ) : null}
                        {t.isTin ? (
                          <>
                            <span
                              style={{
                                display: "flex",
                                width: "100%",
                                height: "100%",
                                alignItems: "center",
                                justifyContent: "center",
                                background: "#EFEBDF",
                              }}
                            >
                              <span
                                className="tin"
                                style={
                                  { "--tw": "30px", filter: "none" } as any
                                }
                              >
                                <span
                                  className="lid"
                                  style={{ display: "block" }}
                                />
                                <span
                                  className="bd"
                                  style={{ display: "flex" }}
                                >
                                  <span
                                    className="lb"
                                    style={{ display: "flex" }}
                                  />
                                </span>
                              </span>
                            </span>
                          </>
                        ) : null}
                      </button>
                    </Fragment>
                  ))}
                </div>
              </div>

              <div
                className="up"
                style={{
                  animationDelay: ".3s",
                  padding: "clamp(24px, 3vw, 40px)",
                  borderRadius: "36px",
                  background: "rgba(255,255,255,.5)",
                  backdropFilter: "blur(24px)",
                  WebkitBackdropFilter: "blur(24px)",
                  border: "1px solid rgba(185,151,86,.35)",
                  boxShadow: "0 30px 70px -40px rgba(47,53,38,.45)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "26px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                    }}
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
                      PESTIRO ORIGINAL
                    </span>
                  </div>
                  <h1
                    style={{
                      margin: "0",
                      fontSize: "clamp(38px, 4vw, 56px)",
                      lineHeight: "1.2",
                      fontWeight: "900",
                    }}
                  >
                    {v.name}
                  </h1>
                  <div
                    dir="ltr"
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontStyle: "italic",
                      fontSize: "26px",
                      color: "#6B7656",
                      textAlign: "right",
                    }}
                  >
                    {v.en} · In-shell Pistachio
                  </div>
                  <p
                    style={{
                      margin: "6px 0 0",
                      fontSize: "16px",
                      lineHeight: "2",
                      color: "#4F5840",
                    }}
                  >
                    {v.description}
                  </p>
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns:
                      "repeat(auto-fit, minmax(min(100%, 150px), 1fr))",
                    gap: "10px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      gap: "10px",
                      alignItems: "center",
                      padding: "12px 14px",
                      borderRadius: "18px",
                      background: "rgba(168,185,138,.18)",
                      fontSize: "13px",
                      lineHeight: "1.6",
                    }}
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#6B7656"
                      strokeWidth="1.6"
                      aria-hidden="true"
                    >
                      <path d="M12 21s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z" />
                      <circle cx="12" cy="9" r="2.5" />
                    </svg>
                    باغ خانوادگی امیری، قم
                  </div>
                  <div
                    style={{
                      display: "flex",
                      gap: "10px",
                      alignItems: "center",
                      padding: "12px 14px",
                      borderRadius: "18px",
                      background: "rgba(168,185,138,.18)",
                      fontSize: "13px",
                      lineHeight: "1.6",
                    }}
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#6B7656"
                      strokeWidth="1.6"
                      aria-hidden="true"
                    >
                      <path d="M4 7h10M4 12h16M4 17h7" />
                      <circle cx="18" cy="7" r="2" />
                      <circle cx="15" cy="17" r="2" />
                    </svg>
                    تفکیک رقم هنگام برداشت
                  </div>
                  <div
                    style={{
                      display: "flex",
                      gap: "10px",
                      alignItems: "center",
                      padding: "12px 14px",
                      borderRadius: "18px",
                      background: "rgba(168,185,138,.18)",
                      fontSize: "13px",
                      lineHeight: "1.6",
                    }}
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#6B7656"
                      strokeWidth="1.6"
                      aria-hidden="true"
                    >
                      <path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15" />
                      <path d="M5 19 13 11" />
                    </svg>
                    بدون کود و سم شیمیایی در باغ
                  </div>
                </div>
                <div>
                  <div
                    style={{
                      fontSize: "14px",
                      fontWeight: "700",
                      marginBottom: "12px",
                    }}
                  >
                    وزن خالص
                  </div>
                  <div
                    role="radiogroup"
                    aria-label="وزن"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                      gap: "10px",
                    }}
                  >
                    {(v.weights ?? []).map((w: any, i: number) => (
                      <Fragment key={w?.key ?? i}>
                        <button
                          role="radio"
                          aria-checked={w.sel}
                          onClick={w.pick}
                          style={css(w.style)}
                        >
                          <span
                            className="tin"
                            aria-hidden="true"
                            style={css(`--tw: ${w.tw}; filter: none`)}
                          >
                            <span
                              className="lid"
                              style={{ display: "block" }}
                            />
                            <span className="bd" style={{ display: "flex" }}>
                              <span
                                className="lb"
                                style={{ display: "flex" }}
                              />
                            </span>
                          </span>
                          <span>{w.fa}</span>
                        </button>
                      </Fragment>
                    ))}
                  </div>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-end",
                    gap: "16px",
                    flexWrap: "wrap",
                    paddingTop: "22px",
                    borderTop: "1px solid rgba(185,151,86,.35)",
                  }}
                >
                  <div>
                    <div style={{ fontSize: "13px", color: "#6B7656" }}>
                      قیمت برای {v.wFa}
                    </div>
                    <div style={{ fontSize: "32px", fontWeight: "900" }}>
                      {slot(v.slots, "قیمت")}{" "}
                      <span
                        style={{
                          fontSize: "15px",
                          fontWeight: "500",
                          color: "#6B7656",
                        }}
                      >
                        تومان
                      </span>
                    </div>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                      padding: "4px",
                      borderRadius: "999px",
                      border: "1px solid rgba(185,151,86,.45)",
                      background: "rgba(255,255,255,.6)",
                    }}
                  >
                    <button
                      className="qb"
                      aria-label="یکی بیشتر"
                      onClick={v.inc}
                      style={{
                        width: "44px",
                        height: "44px",
                        border: "0",
                        borderRadius: "50%",
                        background: "transparent",
                        cursor: "pointer",
                        font: "700 20px Vazirmatn, sans-serif",
                        color: "#2B3122",
                      }}
                    >
                      +
                    </button>
                    <output
                      aria-live="polite"
                      style={{
                        minWidth: "32px",
                        textAlign: "center",
                        fontWeight: "800",
                        fontSize: "17px",
                      }}
                    >
                      {v.qtyFa}
                    </output>
                    <button
                      className="qb"
                      aria-label="یکی کمتر"
                      onClick={v.dec}
                      style={{
                        width: "44px",
                        height: "44px",
                        border: "0",
                        borderRadius: "50%",
                        background: "transparent",
                        cursor: "pointer",
                        font: "700 20px Vazirmatn, sans-serif",
                        color: "#2B3122",
                      }}
                    >
                      −
                    </button>
                  </div>
                </div>
                <button
                  className="gbtn"
                  onClick={v.add}
                  disabled={v.addDisabled}
                  style={{
                    minHeight: "60px",
                    border: "0",
                    borderRadius: "999px",
                    background: "#2B3122",
                    color: "#F8F7F1",
                    font: "800 16px Vazirmatn, sans-serif",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "12px",
                  }}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#D9BD80"
                    strokeWidth="1.6"
                    aria-hidden="true"
                  >
                    <path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8z" />
                    <path d="M9 8V6a3 3 0 0 1 6 0v2" />
                  </svg>
                  {v.addLabel}
                </button>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: "12px",
                    flexWrap: "wrap",
                    fontSize: "13px",
                    color: "#6B7656",
                  }}
                >
                  <Link
                    href="/legal"
                    style={{ borderBottom: "1px solid #DCC9A6" }}
                  >
                    شرایط ارسال و بازگشت کالا
                  </Link>
                  <Link
                    href="/wholesale"
                    style={{ borderBottom: "1px solid #DCC9A6" }}
                  >
                    خرید عمده؟ درخواست همکاری
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section aria-label="اطلاعات محصول" style={{ background: "#F8F7F1" }}>
          <div
            className="tgrid"
            style={{
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "110px 32px",
              display: "grid",
              gap: "56px",
              alignItems: "center",
            }}
          >
            <div
              className="rv"
              style={{ display: "flex", flexDirection: "column", gap: "28px" }}
            >
              <div
                role="tablist"
                aria-label="اطلاعات محصول"
                style={{
                  display: "flex",
                  gap: "4px",
                  flexWrap: "nowrap",
                  maxWidth: "100%",
                  boxSizing: "border-box",
                  padding: "6px",
                  width: "fit-content",
                  borderRadius: "999px",
                  background: "#EFEBDF",
                  border: "1px solid #DCC9A6",
                }}
              >
                {(v.tabs ?? []).map((t: any, i: number) => (
                  <Fragment key={t?.key ?? i}>
                    <button
                      role="tab"
                      aria-selected={t.sel}
                      onClick={t.pick}
                      style={css(t.style)}
                    >
                      {t.fa}
                    </button>
                  </Fragment>
                ))}
              </div>
              <div role="tabpanel" style={{ minHeight: "300px" }}>
                {v.t0 ? (
                  <>
                    <div
                      className="vfade"
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "18px",
                        fontSize: "17px",
                        lineHeight: "2.1",
                        color: "#4F5840",
                      }}
                    >
                      <h2
                        style={{
                          margin: "0",
                          fontSize: "34px",
                          fontWeight: "900",
                          color: "#2B3122",
                        }}
                      >
                        رقم {v.fa}، جداگانه از باغ تا قوطی
                      </h2>
                      <p style={{ margin: "0" }}>
                        در باغ PESTIRO سه رقم اکبری، احمدآقایی و کله‌قوچی پرورش
                        داده می‌شود. پسته {v.fa} هنگام برداشت به‌صورت جداگانه
                        تفکیک می‌شود تا هویت و ویژگی محصول حفظ شود.
                      </p>
                      <p style={{ margin: "0" }}>
                        طبق روش تولید اعلام‌شده، در باغ از کود و سم شیمیایی
                        استفاده نمی‌شود. فرآوری محصول (شست‌وشو، جداسازی و
                        آماده‌سازی) در مجموعه همکار انجام می‌شود.
                      </p>
                    </div>
                  </>
                ) : null}
                {v.t1 ? (
                  <>
                    <div className="vfade">
                      <h2
                        style={{
                          margin: "0 0 18px",
                          fontSize: "34px",
                          fontWeight: "900",
                        }}
                      >
                        مشخصات
                      </h2>
                      <dl
                        style={{
                          margin: "0",
                          display: "grid",
                          gridTemplateColumns: "auto 1fr",
                          fontSize: "16px",
                        }}
                      >
                        <dt
                          style={{
                            padding: "14px 0",
                            color: "#6B7656",
                            borderBottom: "1px solid #DCC9A6",
                          }}
                        >
                          رقم
                        </dt>
                        <dd
                          style={{
                            margin: "0",
                            padding: "14px 24px 14px 0",
                            fontWeight: "700",
                            borderBottom: "1px solid #DCC9A6",
                          }}
                        >
                          {v.fa}
                        </dd>
                        <dt
                          style={{
                            padding: "14px 0",
                            color: "#6B7656",
                            borderBottom: "1px solid #DCC9A6",
                          }}
                        >
                          نوع محصول
                        </dt>
                        <dd
                          style={{
                            margin: "0",
                            padding: "14px 24px 14px 0",
                            fontWeight: "700",
                            borderBottom: "1px solid #DCC9A6",
                          }}
                        >
                          پسته با پوست
                        </dd>
                        <dt
                          style={{
                            padding: "14px 0",
                            color: "#6B7656",
                            borderBottom: "1px solid #DCC9A6",
                          }}
                        >
                          وزن خالص
                        </dt>
                        <dd
                          style={{
                            margin: "0",
                            padding: "14px 24px 14px 0",
                            fontWeight: "700",
                            borderBottom: "1px solid #DCC9A6",
                          }}
                        >
                          {v.wFa}
                        </dd>
                        <dt
                          style={{
                            padding: "14px 0",
                            color: "#6B7656",
                            borderBottom: "1px solid #DCC9A6",
                          }}
                        >
                          برند
                        </dt>
                        <dd
                          style={{
                            margin: "0",
                            padding: "14px 24px 14px 0",
                            fontWeight: "700",
                            borderBottom: "1px solid #DCC9A6",
                          }}
                        >
                          PESTIRO ORIGINAL
                        </dd>
                        <dt
                          style={{
                            padding: "14px 0",
                            color: "#6B7656",
                            borderBottom: "1px solid #DCC9A6",
                          }}
                        >
                          منشأ تولید
                        </dt>
                        <dd
                          style={{
                            margin: "0",
                            padding: "14px 24px 14px 0",
                            fontWeight: "700",
                            borderBottom: "1px solid #DCC9A6",
                          }}
                        >
                          منطقه قم، ایران
                        </dd>
                        <dt style={{ padding: "14px 0", color: "#6B7656" }}>
                          فرآوری
                        </dt>
                        <dd
                          style={{
                            margin: "0",
                            padding: "14px 24px 14px 0",
                            fontWeight: "700",
                          }}
                        >
                          مجموعه همکار
                        </dd>
                      </dl>
                    </div>
                  </>
                ) : null}
                {v.t2 ? (
                  <>
                    <div
                      className="vfade"
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "18px",
                        fontSize: "17px",
                        lineHeight: "2.1",
                        color: "#4F5840",
                      }}
                    >
                      <h2
                        style={{
                          margin: "0",
                          fontSize: "34px",
                          fontWeight: "900",
                          color: "#2B3122",
                        }}
                      >
                        نگهداری
                      </h2>
                      <p style={{ margin: "0" }}>
                        پسته را در ظرف دربسته، در جای خشک و خنک و دور از نور
                        مستقیم نگه دارید. پس از هر بار استفاده درب قوطی را کامل
                        ببندید تا محصول از رطوبت و هوا در امان بماند.
                      </p>
                      <p
                        style={{
                          margin: "0",
                          fontSize: "14px",
                          color: "#6B7656",
                        }}
                      >
                        [تاریخ تولید و انقضا روی بسته‌بندی درج می‌شود]
                      </p>
                    </div>
                  </>
                ) : null}
              </div>
            </div>
            <div
              className="rv zc timg"
              style={{
                position: "relative",
                borderRadius: "36px",
                overflow: "hidden",
                aspectRatio: "4 / 5",
                background: "#141410",
              }}
            >
              <SiteImg
                className="zi"
                name="pistachio-pour"
                alt="ریختن پسته‌ی تازه روی تل محصول"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: "auto 20px 20px 20px",
                  padding: "22px 24px",
                  borderRadius: "24px",
                  background: "rgba(31,36,24,.45)",
                  backdropFilter: "blur(18px)",
                  WebkitBackdropFilter: "blur(18px)",
                  border: "1px solid rgba(255,255,255,.2)",
                  color: "#F8F7F1",
                }}
              >
                <div
                  dir="ltr"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontStyle: "italic",
                    fontSize: "24px",
                    lineHeight: "1.3",
                    color: "#F1DDA8",
                    textAlign: "right",
                  }}
                >
                  Rooted in Heritage,
                  <br />
                  Nurtured by Nature.
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-label="از باغ تا انتخاب شما"
          style={{
            position: "relative",
            overflow: "hidden",
            background: "#2B3122",
            color: "#F8F7F1",
          }}
        >
          <SiteImg
            className="kb"
            name="orchard-rows"
            alt=""
            style={{
              position: "absolute",
              inset: "0",
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: "0",
              background:
                "linear-gradient(0deg, rgba(31,36,24,.92), rgba(31,36,24,.6))",
            }}
          />
          <div
            style={{
              position: "relative",
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "110px 32px",
            }}
          >
            <h2
              className="rv"
              style={{
                margin: "0",
                fontSize: "clamp(32px, 4vw, 52px)",
                fontWeight: "900",
              }}
            >
              از باغ <span style={{ color: "#D9BD80" }}>تا انتخاب شما</span>
            </h2>
            <div
              className="g4"
              style={{ marginTop: "48px", display: "grid", gap: "16px" }}
            >
              <div
                className="lift rv"
                style={{
                  padding: "26px",
                  borderRadius: "24px",
                  background: "rgba(255,255,255,.08)",
                  backdropFilter: "blur(20px)",
                  WebkitBackdropFilter: "blur(20px)",
                  border: "1px solid rgba(255,255,255,.2)",
                }}
              >
                <div
                  dir="ltr"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "22px",
                    color: "#D9BD80",
                    textAlign: "right",
                  }}
                >
                  I
                </div>
                <div
                  style={{
                    marginTop: "8px",
                    fontSize: "19px",
                    fontWeight: "800",
                  }}
                >
                  زمین
                </div>
                <div
                  style={{
                    marginTop: "6px",
                    fontSize: "14px",
                    lineHeight: "1.9",
                    color: "#D3D8C6",
                  }}
                >
                  نزدیک به نیم قرن در خانواده امیری
                </div>
              </div>
              <div
                className="lift rv"
                style={{
                  padding: "26px",
                  borderRadius: "24px",
                  background: "rgba(255,255,255,.08)",
                  backdropFilter: "blur(20px)",
                  WebkitBackdropFilter: "blur(20px)",
                  border: "1px solid rgba(255,255,255,.2)",
                }}
              >
                <div
                  dir="ltr"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "22px",
                    color: "#D9BD80",
                    textAlign: "right",
                  }}
                >
                  II
                </div>
                <div
                  style={{
                    marginTop: "8px",
                    fontSize: "19px",
                    fontWeight: "800",
                  }}
                >
                  پرورش
                </div>
                <div
                  style={{
                    marginTop: "6px",
                    fontSize: "14px",
                    lineHeight: "1.9",
                    color: "#D3D8C6",
                  }}
                >
                  حدود ۱۰۰ هکتار باغ پسته
                </div>
              </div>
              <div
                className="lift rv"
                style={{
                  padding: "26px",
                  borderRadius: "24px",
                  background: "rgba(255,255,255,.08)",
                  backdropFilter: "blur(20px)",
                  WebkitBackdropFilter: "blur(20px)",
                  border: "1px solid rgba(255,255,255,.2)",
                }}
              >
                <div
                  dir="ltr"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "22px",
                    color: "#D9BD80",
                    textAlign: "right",
                  }}
                >
                  III
                </div>
                <div
                  style={{
                    marginTop: "8px",
                    fontSize: "19px",
                    fontWeight: "800",
                  }}
                >
                  برداشت و تفکیک
                </div>
                <div
                  style={{
                    marginTop: "6px",
                    fontSize: "14px",
                    lineHeight: "1.9",
                    color: "#D3D8C6",
                  }}
                >
                  هر رقم جداگانه، هنگام برداشت
                </div>
              </div>
              <div
                className="lift rv"
                style={{
                  padding: "26px",
                  borderRadius: "24px",
                  background: "rgba(255,255,255,.08)",
                  backdropFilter: "blur(20px)",
                  WebkitBackdropFilter: "blur(20px)",
                  border: "1px solid rgba(255,255,255,.2)",
                }}
              >
                <div
                  dir="ltr"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "22px",
                    color: "#D9BD80",
                    textAlign: "right",
                  }}
                >
                  IV
                </div>
                <div
                  style={{
                    marginTop: "8px",
                    fontSize: "19px",
                    fontWeight: "800",
                  }}
                >
                  فرآوری
                </div>
                <div
                  style={{
                    marginTop: "6px",
                    fontSize: "14px",
                    lineHeight: "1.9",
                    color: "#D3D8C6",
                  }}
                >
                  شست‌وشو و جداسازی در مجموعه همکار
                </div>
              </div>
            </div>
          </div>
        </section>

        <section aria-label="ارقام دیگر" style={{ background: "#F8F7F1" }}>
          <div
            style={{
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "110px 32px",
            }}
          >
            <div
              className="rv"
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
                gap: "20px",
                flexWrap: "wrap",
              }}
            >
              <h2
                style={{
                  margin: "0",
                  fontSize: "clamp(30px, 3.6vw, 46px)",
                  fontWeight: "900",
                }}
              >
                ارقام دیگر{" "}
                <span
                  dir="ltr"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontStyle: "italic",
                    fontWeight: "600",
                    color: "#6B7656",
                  }}
                >
                  Original
                </span>
              </h2>
              <Link
                href="/products"
                style={{
                  fontWeight: "700",
                  fontSize: "15px",
                  borderBottom: "1px solid #B99756",
                  paddingBottom: "4px",
                }}
              >
                بازگشت به فروشگاه
              </Link>
            </div>
            <div
              style={{
                marginTop: "40px",
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
                gap: "20px",
              }}
            >
              {(v.others ?? []).map((o: any) => (
                <Link
                  key={o.href}
                  className="pcard rv"
                  href={o.href}
                  style={{
                    position: "relative",
                    display: "block",
                    borderRadius: "30px",
                    overflow: "hidden",
                    minHeight: "340px",
                    background: "#141410",
                    color: "#F8F7F1",
                  }}
                >
                  <img
                    className="kb"
                    src={o.img}
                    alt={o.alt}
                    style={{
                      position: "absolute",
                      inset: "0",
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                  <div
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      inset: "0",
                      background:
                        "linear-gradient(0deg, rgba(20,20,16,.85), rgba(20,20,16,.1) 65%)",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: "auto 0 0 0",
                      padding: "28px",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-end",
                      gap: "16px",
                    }}
                  >
                    <div>
                      <div
                        dir="ltr"
                        style={{
                          fontFamily: "'Cormorant Garamond', serif",
                          fontStyle: "italic",
                          fontSize: "34px",
                          color: "#F1DDA8",
                          textAlign: "right",
                        }}
                      >
                        {o.en}
                      </div>
                      <div style={{ fontSize: "22px", fontWeight: "800" }}>
                        {o.name}
                      </div>
                      <div style={{ fontSize: "13px", color: "#D3D8C6" }}>
                        پسته با پوست · ۲۵۰، ۵۰۰ و ۱۰۰۰ گرم
                      </div>
                    </div>
                    <span
                      style={{
                        width: "52px",
                        height: "52px",
                        flex: "0 0 auto",
                        borderRadius: "50%",
                        background: "rgba(255,255,255,.18)",
                        backdropFilter: "blur(14px)",
                        WebkitBackdropFilter: "blur(14px)",
                        border: "1px solid rgba(255,255,255,.4)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#F1DDA8"
                        strokeWidth="1.8"
                        aria-hidden="true"
                      >
                        <path d="M19 12H5m6-6-6 6 6 6" />
                      </svg>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <SiteFooter />
      </div>
    </>
  );
}
