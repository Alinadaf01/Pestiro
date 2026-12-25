/* eslint-disable */
// Generated from the PESTIRO design file Wholesale.dc.html by tools/dc2tsx.py — edit the design and regenerate, or edit by hand.
import { Fragment } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/shell/SiteHeader";
import { SiteFooter } from "@/components/shell/SiteFooter";
import { SiteImg } from "@/components/shell/SiteImg";
import { css, slot } from "@/lib/css";

export function WholesaleView({ v }: { v: any }) {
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
            background: "#1F2418",
            color: "#F8F7F1",
          }}
        >
          <SiteImg
            className="kb"
            name="pistachio-pour"
            alt=""
            style={{
              position: "absolute",
              inset: "0",
              width: "100%",
              height: "100%",
              objectFit: "cover",
              opacity: ".35",
            }}
          />
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: "0",
              background:
                "linear-gradient(90deg, rgba(31,36,24,.3), rgba(31,36,24,.95) 70%)",
            }}
          />
          <div aria-hidden="true" style={{ height: "88px" }} />
          <SiteHeader />
          <div
            style={{
              position: "relative",
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "36px 32px 120px",
              display: "flex",
              flexDirection: "column",
              gap: "20px",
            }}
          >
            <nav
              aria-label="مسیر صفحه"
              className="up"
              style={{
                display: "flex",
                gap: "10px",
                flexWrap: "wrap",
                fontSize: "13px",
                color: "#C9CFBA",
              }}
            >
              <Link href="/">خانه</Link>
              <span aria-hidden="true">/</span>
              <span
                aria-current="page"
                style={{ color: "#F8F7F1", fontWeight: "700" }}
              >
                همکاری عمده
              </span>
            </nav>
            <div className="up" style={{ marginTop: "20px" }}>
              <div
                style={{ display: "flex", alignItems: "center", gap: "12px" }}
              >
                <span
                  style={{
                    width: "36px",
                    height: "1px",
                    background: "#D9BD80",
                  }}
                />
                <span
                  dir="ltr"
                  style={{
                    fontFamily: "Montserrat, sans-serif",
                    fontSize: "11px",
                    fontWeight: "600",
                    letterSpacing: ".3em",
                    color: "#D9BD80",
                  }}
                >
                  WHOLESALE · B2B
                </span>
              </div>
            </div>
            <h1
              className="up"
              style={{
                margin: "0",
                maxWidth: "820px",
                fontSize: "clamp(40px, 5.6vw, 78px)",
                lineHeight: "1.25",
                fontWeight: "900",
                animationDelay: ".1s",
              }}
            >
              همراهی برای{" "}
              <span style={{ color: "#D9BD80" }}>همکاری‌های ماندگار</span>
            </h1>
            <p
              className="up"
              style={{
                margin: "0",
                maxWidth: "640px",
                fontSize: "17px",
                lineHeight: "2.1",
                color: "#D3D8C6",
                animationDelay: ".2s",
              }}
            >
              PESTIRO آماده‌ی بررسی همکاری با فروشگاه‌ها، مجموعه‌های پخش،
              خرده‌فروشان و کسب‌وکارهای فعال در حوزه‌ی مواد غذایی است. اگر برای
              تأمین پسته‌ی با پوست در حجم عمده به دنبال همکاری هستید، درخواست
              خود را برای ما ارسال کنید تا شرایط همکاری بررسی شود.
            </p>
            <div
              className="up"
              style={{
                animationDelay: ".3s",
                display: "flex",
                gap: "12px",
                flexWrap: "wrap",
                marginTop: "10px",
              }}
            >
              <a
                className="gbtn"
                href="#form"
                style={{
                  padding: "16px 34px",
                  borderRadius: "999px",
                  background: "#D9BD80",
                  color: "#1F2418",
                  fontWeight: "800",
                }}
              >
                ارسال درخواست همکاری
              </a>
              <Link
                href="/contact"
                style={{
                  padding: "16px 34px",
                  borderRadius: "999px",
                  border: "1px solid rgba(217,189,128,.6)",
                  color: "#F1DDA8",
                  fontWeight: "700",
                }}
              >
                تماس با تیم فروش
              </Link>
            </div>
          </div>
        </section>
        <section style={{ position: "relative", background: "#F1F0E6" }}>
          <div
            style={{
              position: "relative",
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "100px 32px 80px",
            }}
          >
            <div
              className="rv"
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "14px",
                marginBottom: "36px",
              }}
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
                  WHO WE WORK WITH
                </span>
              </div>
              <h2
                style={{
                  margin: "0",
                  fontSize: "clamp(28px, 3.4vw, 44px)",
                  fontWeight: "900",
                }}
              >
                برای چه کسب‌وکارهایی؟
              </h2>
            </div>
            <div className="g4" style={{ display: "grid", gap: "16px" }}>
              <div
                className="rv opt glass"
                style={{
                  borderRadius: "26px",
                  padding: "26px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                }}
              >
                <span
                  style={{
                    width: "52px",
                    height: "52px",
                    borderRadius: "50%",
                    background: "rgba(168,185,138,.3)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    width="23"
                    height="23"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#6B7656"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M4 9 5.5 4h13L20 9M4 9h16v11H4zM4 9a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0M10 20v-5h4v5" />
                  </svg>
                </span>
                <div style={{ fontSize: "18px", fontWeight: "800" }}>
                  فروشگاه‌ها
                </div>
              </div>
              <div
                className="rv opt glass"
                style={{
                  borderRadius: "26px",
                  padding: "26px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                }}
              >
                <span
                  style={{
                    width: "52px",
                    height: "52px",
                    borderRadius: "50%",
                    background: "rgba(168,185,138,.3)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    width="23"
                    height="23"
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
                </span>
                <div style={{ fontSize: "18px", fontWeight: "800" }}>
                  مجموعه‌های پخش
                </div>
              </div>
              <div
                className="rv opt glass"
                style={{
                  borderRadius: "26px",
                  padding: "26px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                }}
              >
                <span
                  style={{
                    width: "52px",
                    height: "52px",
                    borderRadius: "50%",
                    background: "rgba(168,185,138,.3)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    width="23"
                    height="23"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#6B7656"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8z" />
                    <path d="M9 8V6a3 3 0 0 1 6 0v2" />
                  </svg>
                </span>
                <div style={{ fontSize: "18px", fontWeight: "800" }}>
                  خرده‌فروشان
                </div>
              </div>
              <div
                className="rv opt glass"
                style={{
                  borderRadius: "26px",
                  padding: "26px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                }}
              >
                <span
                  style={{
                    width: "52px",
                    height: "52px",
                    borderRadius: "50%",
                    background: "rgba(168,185,138,.3)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    width="23"
                    height="23"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#6B7656"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z" />
                    <path d="m4 7.5 8 4.5 8-4.5M12 12v9" />
                  </svg>
                </span>
                <div style={{ fontSize: "18px", fontWeight: "800" }}>
                  کسب‌وکارهای مواد غذایی
                </div>
              </div>
            </div>
          </div>
        </section>
        <section
          aria-label="مراحل همکاری"
          style={{ background: "#2B3122", color: "#F8F7F1" }}
        >
          <div
            style={{
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "100px 32px",
            }}
          >
            <div
              className="rv"
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "14px",
                marginBottom: "40px",
              }}
            >
              <div
                style={{ display: "flex", alignItems: "center", gap: "12px" }}
              >
                <span
                  style={{
                    width: "36px",
                    height: "1px",
                    background: "#D9BD80",
                  }}
                />
                <span
                  dir="ltr"
                  style={{
                    fontFamily: "Montserrat, sans-serif",
                    fontSize: "11px",
                    fontWeight: "600",
                    letterSpacing: ".3em",
                    color: "#D9BD80",
                  }}
                >
                  HOW IT WORKS
                </span>
              </div>
              <h2
                style={{
                  margin: "0",
                  fontSize: "clamp(28px, 3.4vw, 44px)",
                  fontWeight: "900",
                }}
              >
                مسیر همکاری در چهار قدم
              </h2>
            </div>
            <ol
              className="g4"
              style={{
                margin: "0",
                padding: "0",
                listStyle: "none",
                display: "grid",
                gap: "16px",
              }}
            >
              <li
                className="rv step"
                style={{
                  padding: "26px",
                  borderRadius: "26px",
                  background: "rgba(255,255,255,.06)",
                  border: "1px solid rgba(255,255,255,.16)",
                }}
              >
                <span
                  className="sn"
                  dir="ltr"
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "50%",
                    border: "1px solid #D9BD80",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "20px",
                    color: "#D9BD80",
                  }}
                >
                  I
                </span>
                <div
                  style={{
                    marginTop: "18px",
                    fontSize: "19px",
                    fontWeight: "800",
                  }}
                >
                  ارسال درخواست
                </div>
                <div
                  style={{
                    marginTop: "8px",
                    fontSize: "14px",
                    lineHeight: "1.9",
                    color: "#D3D8C6",
                  }}
                >
                  فرم همکاری را با اطلاعات کسب‌وکار و حجم تقریبی سفارش پر کنید.
                </div>
              </li>
              <li
                className="rv step"
                style={{
                  padding: "26px",
                  borderRadius: "26px",
                  background: "rgba(255,255,255,.06)",
                  border: "1px solid rgba(255,255,255,.16)",
                }}
              >
                <span
                  className="sn"
                  dir="ltr"
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "50%",
                    border: "1px solid #D9BD80",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "20px",
                    color: "#D9BD80",
                  }}
                >
                  II
                </span>
                <div
                  style={{
                    marginTop: "18px",
                    fontSize: "19px",
                    fontWeight: "800",
                  }}
                >
                  بررسی
                </div>
                <div
                  style={{
                    marginTop: "8px",
                    fontSize: "14px",
                    lineHeight: "1.9",
                    color: "#D3D8C6",
                  }}
                >
                  تیم فروش درخواست شما را بررسی می‌کند.
                </div>
              </li>
              <li
                className="rv step"
                style={{
                  padding: "26px",
                  borderRadius: "26px",
                  background: "rgba(255,255,255,.06)",
                  border: "1px solid rgba(255,255,255,.16)",
                }}
              >
                <span
                  className="sn"
                  dir="ltr"
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "50%",
                    border: "1px solid #D9BD80",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "20px",
                    color: "#D9BD80",
                  }}
                >
                  III
                </span>
                <div
                  style={{
                    marginTop: "18px",
                    fontSize: "19px",
                    fontWeight: "800",
                  }}
                >
                  تماس و اعلام شرایط
                </div>
                <div
                  style={{
                    marginTop: "8px",
                    fontSize: "14px",
                    lineHeight: "1.9",
                    color: "#D3D8C6",
                  }}
                >
                  شرایط همکاری و قیمت عمده به‌صورت اختصاصی اعلام می‌شود.
                </div>
              </li>
              <li
                className="rv step"
                style={{
                  padding: "26px",
                  borderRadius: "26px",
                  background: "rgba(255,255,255,.06)",
                  border: "1px solid rgba(255,255,255,.16)",
                }}
              >
                <span
                  className="sn"
                  dir="ltr"
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "50%",
                    border: "1px solid #D9BD80",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "20px",
                    color: "#D9BD80",
                  }}
                >
                  IV
                </span>
                <div
                  style={{
                    marginTop: "18px",
                    fontSize: "19px",
                    fontWeight: "800",
                  }}
                >
                  آغاز همکاری
                </div>
                <div
                  style={{
                    marginTop: "8px",
                    fontSize: "14px",
                    lineHeight: "1.9",
                    color: "#D3D8C6",
                  }}
                >
                  تأمین پسته‌ی با پوست PESTIRO برای کسب‌وکار شما، در سه رقم.
                </div>
              </li>
            </ol>
          </div>
        </section>
        <section
          id="form"
          aria-label="فرم درخواست همکاری"
          style={{
            position: "relative",
            overflow: "hidden",
            background: "#F1F0E6",
            scrollMarginTop: "110px",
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
          <div
            className="splitB"
            style={{
              position: "relative",
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "110px 32px",
            }}
          >
            <div
              className="rv"
              style={{ display: "flex", flexDirection: "column", gap: "18px" }}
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
                  REQUEST FORM
                </span>
              </div>
              <h2
                style={{
                  margin: "0",
                  fontSize: "clamp(30px, 3.6vw, 46px)",
                  lineHeight: "1.4",
                  fontWeight: "900",
                }}
              >
                درخواست همکاری
              </h2>
              <p
                style={{
                  margin: "0",
                  fontSize: "16px",
                  lineHeight: "2.1",
                  color: "#4F5840",
                }}
              >
                اطلاعات کسب‌وکار و حجم تقریبی سفارش خود را بفرستید. تیم فروش
                درخواست را بررسی و پیگیری می‌کند.
              </p>
              <div
                className="zc"
                style={{
                  marginTop: "10px",
                  borderRadius: "30px",
                  overflow: "hidden",
                  aspectRatio: "4 / 3",
                  background: "#141410",
                }}
              >
                <SiteImg
                  className="zi"
                  name="pistachio-cluster"
                  alt="خوشه‌های پسته‌ی رسیده روی درخت"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </div>
            </div>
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
              {v.open ? (
                <>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "20px",
                    }}
                  >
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
                        نام کسب‌وکار
                        <input
                          className="inp"
                          autoComplete="organization"
                          data-field="نام کسب‌وکار"
                        />
                      </label>
                      <label className="lbl">
                        شماره تماس
                        <input
                          className="inp"
                          dir="ltr"
                          inputMode="tel"
                          placeholder="09xx xxx xxxx"
                          style={{ textAlign: "right" }}
                          data-field="شماره تماس"
                        />
                      </label>
                      <label className="lbl">
                        شهر محل فعالیت
                        <input className="inp" data-field="شهر محل فعالیت" />
                      </label>
                    </div>
                    <div className="lbl">
                      حجم تقریبی سفارش (ماهانه)
                      <div
                        role="radiogroup"
                        aria-label="حجم تقریبی سفارش"
                        style={{
                          display: "flex",
                          gap: "8px",
                          flexWrap: "wrap",
                        }}
                      >
                        {(v.vols ?? []).map((v: any, i: number) => (
                          <Fragment key={v?.key ?? i}>
                            <button
                              role="radio"
                              aria-checked={v.sel}
                              onClick={v.pick}
                              style={css(v.style)}
                            >
                              {v.fa}
                            </button>
                          </Fragment>
                        ))}
                      </div>
                    </div>
                    <label className="lbl">
                      توضیحات تکمیلی
                      <textarea
                        className="inp"
                        placeholder="رقم‌ها و وزن‌های موردنظر، نوع فعالیت، زمان‌بندی…"
                        data-field="توضیحات تکمیلی"
                      />
                    </label>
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
                          display: "flex",
                          gap: "8px",
                          alignItems: "center",
                          fontSize: "13px",
                          color: "#4F5840",
                        }}
                      >
                        <svg
                          width="17"
                          height="17"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#6B7656"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6z" />
                          <path d="m9 12 2 2 4-4" />
                        </svg>
                        قیمت عمده به‌صورت عمومی نمایش داده نمی‌شود.
                      </span>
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
                        {v.busy ? "در حال ارسال…" : "ارسال درخواست"}
                      </button>
                    </div>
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
                      gap: "16px",
                      textAlign: "center",
                      padding: "40px 0",
                    }}
                  >
                    <div
                      className="pulse"
                      style={{
                        width: "104px",
                        height: "104px",
                        borderRadius: "50%",
                        background: "#2B3122",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <svg
                        width="104"
                        height="104"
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
                        fontSize: "30px",
                        fontWeight: "900",
                      }}
                    >
                      درخواست شما ثبت شد
                    </h3>
                    <p
                      style={{
                        margin: "0",
                        maxWidth: "460px",
                        lineHeight: "2",
                        color: "#4F5840",
                      }}
                    >
                      تیم فروش PESTIRO درخواست را بررسی می‌کند و برای اعلام
                      شرایط همکاری با شما تماس می‌گیرد.
                    </p>
                    <button
                      onClick={v.reset}
                      style={{
                        minHeight: "48px",
                        padding: "0 24px",
                        borderRadius: "999px",
                        border: "1px solid #B99756",
                        background: "transparent",
                        cursor: "pointer",
                        font: "700 14px Vazirmatn, sans-serif",
                        color: "#2B3122",
                      }}
                    >
                      ارسال درخواست دیگر
                    </button>
                  </div>
                </>
              ) : null}
            </div>
          </div>
        </section>
        <SiteFooter />
      </div>
    </>
  );
}
