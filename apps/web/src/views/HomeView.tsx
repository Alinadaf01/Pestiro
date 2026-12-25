/* eslint-disable */
// Generated from the PESTIRO design file Home.dc.html by tools/dc2tsx.py — edit the design and regenerate, or edit by hand.
import { Fragment } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/shell/SiteHeader";
import { SiteFooter } from "@/components/shell/SiteFooter";
import { css, slot } from "@/lib/css";

export function HomeView({ v }: { v: any }) {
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
            minHeight: "900px",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            background: "#F8F7F1",
          }}
        >
          <div aria-hidden="true" style={{ height: "88px" }} />
          <SiteHeader />

          <div
            style={{
              position: "relative",
              flex: "1",
              maxWidth: "1280px",
              width: "100%",
              margin: "0 auto",
              padding: "24px 32px",
              boxSizing: "border-box",
              display: "grid",
              alignItems: "center",
              gap: "24px 48px",
            }}
            className="hgrid"
          >
            <div
              className="up hg-i"
              style={{
                position: "relative",
                zIndex: "2",
                animationDelay: "1s",
                display: "flex",
                flexDirection: "column",
                gap: "18px",
                maxWidth: "320px",
              }}
            >
              <div
                dir="ltr"
                style={{
                  fontFamily: "Montserrat, sans-serif",
                  fontSize: "11px",
                  fontWeight: "600",
                  letterSpacing: ".3em",
                  color: "#8A6E35",
                  textAlign: "right",
                }}
              >
                AN AMIRI FAMILY BRAND
              </div>
              <p
                style={{
                  margin: "0",
                  fontSize: "16px",
                  lineHeight: "2",
                  color: "#4F5840",
                }}
              >
                پسته با پوست از باغ‌های خانوادگی امیری در منطقه قم؛ سه رقم، هر
                کدام جداگانه برداشت و تفکیک‌شده.
              </p>
              <a
                href="#shop"
                style={{
                  alignSelf: "flex-start",
                  fontWeight: "700",
                  fontSize: "15px",
                  borderBottom: "1px solid #B99756",
                  paddingBottom: "4px",
                }}
              >
                مشاهده محصولات
              </a>
            </div>
            <div
              className="hv"
              style={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                className="pop"
                style={{
                  position: "absolute",
                  width: "min(440px, calc(100% - 80px))",
                  aspectRatio: "1",
                  borderRadius: "50%",
                  overflow: "hidden",
                  background: "#141410",
                  boxShadow:
                    "0 50px 90px -30px rgba(31,36,24,.7), 0 0 0 10px rgba(255,255,255,.5), 0 0 0 11px rgba(185,151,86,.6)",
                  animationDelay: ".2s",
                }}
              >
                <img
                  src="/design/nut-macro.jpg"
                  alt="یک دانه پسته خندان روی زمینه تیره"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "50% 55%",
                    transform: "scale(1.02)",
                  }}
                />
              </div>
              <div
                className="spin"
                aria-hidden="true"
                style={{
                  position: "absolute",
                  width: "min(540px, calc(100% + 16px))",
                  aspectRatio: "1",
                  borderRadius: "50%",
                  border: "1px dashed rgba(185,151,86,.7)",
                }}
              />
              <div
                className="spin"
                aria-hidden="true"
                style={{
                  position: "absolute",
                  width: "min(540px, calc(100% + 16px))",
                  aspectRatio: "1",
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    top: "-6px",
                    left: "50%",
                    width: "12px",
                    height: "12px",
                    borderRadius: "50%",
                    background: "#B99756",
                  }}
                />
              </div>
              <div
                className="up"
                style={{
                  position: "absolute",
                  bottom: "70px",
                  left: "50%",
                  transform: "translateX(-50%)",
                  animationDelay: "1.4s",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    padding: "12px 22px",
                    borderRadius: "999px",
                    background: "rgba(255,255,255,.6)",
                    backdropFilter: "blur(18px)",
                    WebkitBackdropFilter: "blur(18px)",
                    border: "1px solid rgba(185,151,86,.45)",
                    boxShadow: "0 20px 40px -20px rgba(31,36,24,.45)",
                    whiteSpace: "nowrap",
                  }}
                >
                  <span
                    dir="ltr"
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "18px",
                      fontStyle: "italic",
                      color: "#8A6E35",
                    }}
                  >
                    Original
                  </span>
                  <span
                    style={{
                      width: "1px",
                      height: "18px",
                      background: "#B99756",
                    }}
                  />
                  <span
                    style={{
                      fontSize: "13px",
                      fontWeight: "700",
                      color: "#2B3122",
                    }}
                  >
                    پسته با پوست · منطقه قم
                  </span>
                </div>
              </div>
              <svg
                className="float"
                aria-hidden="true"
                width="54"
                height="54"
                viewBox="0 0 54 54"
                style={{
                  position: "absolute",
                  top: "12%",
                  right: "10%",
                  animationDelay: "-2s",
                }}
              >
                <ellipse
                  cx="27"
                  cy="27"
                  rx="16"
                  ry="22"
                  transform="rotate(30 27 27)"
                  fill="#E8DDC4"
                  stroke="#B99756"
                />
                <path d="M20 15c6 6 8 16 6 26" stroke="#B99756" fill="none" />
              </svg>
              <svg
                className="float"
                aria-hidden="true"
                width="40"
                height="40"
                viewBox="0 0 54 54"
                style={{
                  position: "absolute",
                  bottom: "14%",
                  left: "8%",
                  animationDelay: "-4s",
                }}
              >
                <ellipse
                  cx="27"
                  cy="27"
                  rx="16"
                  ry="22"
                  transform="rotate(-25 27 27)"
                  fill="#C9D4B3"
                  stroke="#6B7656"
                />
                <path d="M30 12c-5 7-6 17-3 28" stroke="#6B7656" fill="none" />
              </svg>
            </div>
            <div
              className="up hg-t"
              style={{
                position: "relative",
                zIndex: "2",
                animationDelay: "1.2s",
              }}
            >
              <h1
                style={{
                  margin: "0",
                  fontSize: "clamp(38px, 3.9vw, 58px)",
                  lineHeight: "1.22",
                  fontWeight: "900",
                  color: "#2B3122",
                  letterSpacing: "-.01em",
                }}
              >
                طعم اصالت،
                <br />
                <span style={{ color: "#6B7656" }}>در هر دانه پسته.</span>
              </h1>
              <p
                dir="ltr"
                style={{
                  margin: "18px 0 0",
                  fontFamily: "'Cormorant Garamond', serif",
                  fontStyle: "italic",
                  fontSize: "24px",
                  color: "#8A6E35",
                  textAlign: "right",
                }}
              >
                Rooted in Heritage, Nurtured by Nature.
              </p>
            </div>
          </div>

          <div
            className="up"
            style={{
              animationDelay: "1.3s",
              maxWidth: "1280px",
              width: "100%",
              margin: "0 auto",
              padding: "0 32px 32px",
              boxSizing: "border-box",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "16px",
              flexWrap: "wrap",
              fontSize: "13px",
              color: "#4F5840",
            }}
          >
            <div style={{ display: "flex", gap: "8px" }}>
              <a
                href={v.links.instagram}
                aria-label="اینستاگرام"
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "50%",
                  border: "1px solid #DCC9A6",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" />
                </svg>
              </a>
              <a
                href={v.links.telegram}
                aria-label="تلگرام"
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "50%",
                  border: "1px solid #DCC9A6",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  aria-hidden="true"
                >
                  <path d="M21 4 3 11l6 2 2 6 3-4 5 4z" />
                  <path d="m9 13 8-6" />
                </svg>
              </a>
              <a
                href={v.links.phone}
                aria-label="تماس"
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "50%",
                  border: "1px solid #DCC9A6",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  aria-hidden="true"
                >
                  <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                </svg>
              </a>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span
                style={{ width: "36px", height: "1px", background: "#B99756" }}
              />
              منطقه قم، ایران
            </div>
          </div>
        </section>

        <div
          aria-hidden="true"
          style={{
            background: "#2B3122",
            color: "#D9BD80",
            overflow: "hidden",
            padding: "18px 0",
            borderBlock: "1px solid #B99756",
          }}
        >
          <div
            className="mq"
            style={{
              display: "flex",
              width: "max-content",
              gap: "48px",
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "26px",
              fontStyle: "italic",
              whiteSpace: "nowrap",
            }}
          >
            <span>PESTIRO</span>
            <span>✦</span>
            <span
              style={{
                fontFamily: "Vazirmatn",
                fontStyle: "normal",
                fontSize: "18px",
              }}
            >
              اکبری
            </span>
            <span>✦</span>
            <span
              style={{
                fontFamily: "Vazirmatn",
                fontStyle: "normal",
                fontSize: "18px",
              }}
            >
              احمدآقایی
            </span>
            <span>✦</span>
            <span
              style={{
                fontFamily: "Vazirmatn",
                fontStyle: "normal",
                fontSize: "18px",
              }}
            >
              کله‌قوچی
            </span>
            <span>✦</span>
            <span>Rooted in Heritage, Nurtured by Nature.</span>
            <span>✦</span>
            <span>PESTIRO</span>
            <span>✦</span>
            <span
              style={{
                fontFamily: "Vazirmatn",
                fontStyle: "normal",
                fontSize: "18px",
              }}
            >
              اکبری
            </span>
            <span>✦</span>
            <span
              style={{
                fontFamily: "Vazirmatn",
                fontStyle: "normal",
                fontSize: "18px",
              }}
            >
              احمدآقایی
            </span>
            <span>✦</span>
            <span
              style={{
                fontFamily: "Vazirmatn",
                fontStyle: "normal",
                fontSize: "18px",
              }}
            >
              کله‌قوچی
            </span>
            <span>✦</span>
            <span>Rooted in Heritage, Nurtured by Nature.</span>
            <span>✦</span>
          </div>
        </div>

        <section
          style={{
            position: "relative",
            overflow: "hidden",
            background: "#4F5840",
            color: "#F8F7F1",
          }}
        >
          <img
            className="kb"
            src="/design/orchard-rows.jpg"
            alt="ردیف درختان باغ پسته زیر آفتاب"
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
                "linear-gradient(0deg, rgba(31,36,24,.88), rgba(31,36,24,.45) 60%, rgba(31,36,24,.35))",
            }}
          />
          <div
            style={{
              position: "relative",
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "150px 32px 90px",
              display: "flex",
              flexDirection: "column",
              gap: "56px",
            }}
          >
            <p
              className="rv"
              style={{
                margin: "0",
                maxWidth: "760px",
                fontSize: "clamp(24px, 2.8vw, 36px)",
                lineHeight: "1.8",
                fontWeight: "500",
              }}
            >
              PESTIRO حاصل تلاش خانواده امیری در منطقه قم است؛ مسیری که با پیوند
              خانوادگی با زمین آغاز شد و با سال‌ها تجربه در پرورش پسته ادامه
              پیدا کرد.
            </p>
            <div className="g4" style={{ display: "grid", gap: "16px" }}>
              <div
                className="lift rv"
                style={{
                  padding: "28px",
                  borderRadius: "24px",
                  background: "rgba(255,255,255,.08)",
                  backdropFilter: "blur(20px)",
                  WebkitBackdropFilter: "blur(20px)",
                  border: "1px solid rgba(255,255,255,.2)",
                }}
              >
                <div
                  style={{
                    fontSize: "60px",
                    fontWeight: "800",
                    lineHeight: "1",
                    color: "#E9D7A8",
                  }}
                >
                  <span className="mk">
                    <span className="mi">۵۰</span>
                  </span>
                </div>
                <div style={{ marginTop: "10px", fontSize: "15px" }}>
                  سال پیوند خانواده با زمین
                </div>
              </div>
              <div
                className="lift rv"
                style={{
                  padding: "28px",
                  borderRadius: "24px",
                  background: "rgba(255,255,255,.08)",
                  backdropFilter: "blur(20px)",
                  WebkitBackdropFilter: "blur(20px)",
                  border: "1px solid rgba(255,255,255,.2)",
                }}
              >
                <div
                  style={{
                    fontSize: "60px",
                    fontWeight: "800",
                    lineHeight: "1",
                    color: "#E9D7A8",
                  }}
                >
                  <span className="mk">
                    <span className="mi">۱۵</span>
                  </span>
                </div>
                <div style={{ marginTop: "10px", fontSize: "15px" }}>
                  سال باغداری پسته
                </div>
              </div>
              <div
                className="lift rv"
                style={{
                  padding: "28px",
                  borderRadius: "24px",
                  background: "rgba(255,255,255,.08)",
                  backdropFilter: "blur(20px)",
                  WebkitBackdropFilter: "blur(20px)",
                  border: "1px solid rgba(255,255,255,.2)",
                }}
              >
                <div
                  style={{
                    fontSize: "60px",
                    fontWeight: "800",
                    lineHeight: "1",
                    color: "#E9D7A8",
                  }}
                >
                  <span className="mk">
                    <span className="mi">۱۰۰</span>
                  </span>
                </div>
                <div style={{ marginTop: "10px", fontSize: "15px" }}>
                  هکتار زیر کشت پسته
                </div>
              </div>
              <div
                className="lift rv"
                style={{
                  padding: "28px",
                  borderRadius: "24px",
                  background: "rgba(255,255,255,.08)",
                  backdropFilter: "blur(20px)",
                  WebkitBackdropFilter: "blur(20px)",
                  border: "1px solid rgba(255,255,255,.2)",
                }}
              >
                <div
                  style={{
                    fontSize: "60px",
                    fontWeight: "800",
                    lineHeight: "1",
                    color: "#E9D7A8",
                  }}
                >
                  <span className="mk">
                    <span className="mi">۳</span>
                  </span>
                </div>
                <div style={{ marginTop: "10px", fontSize: "15px" }}>
                  رقم، تفکیک‌شده هنگام برداشت
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="collection"
          style={{
            position: "relative",
            overflow: "hidden",
            background: "#1F2418",
            color: "#F8F7F1",
          }}
        >
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              width: "900px",
              aspectRatio: "1",
              borderRadius: "50%",
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
              background:
                "radial-gradient(circle, rgba(168,185,138,.32), rgba(168,185,138,0) 62%)",
            }}
          />
          <div
            style={{
              position: "relative",
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "120px 32px",
            }}
          >
            <div
              className="rv"
              style={{
                textAlign: "center",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "12px",
              }}
            >
              <div
                dir="ltr"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "22px",
                  letterSpacing: ".4em",
                  color: "#D9BD80",
                }}
              >
                PESTIRO ORIGINAL
              </div>
              <h2
                style={{
                  margin: "0",
                  fontSize: "clamp(34px, 4vw, 54px)",
                  fontWeight: "800",
                }}
              >
                پسته با پوست، در سه رقم
              </h2>
            </div>
            <div
              role="tablist"
              aria-label="انتخاب رقم"
              style={{
                margin: "40px auto 0",
                display: "flex",
                justifyContent: "center",
                gap: "4px",
                flexWrap: "nowrap",
                maxWidth: "100%",
                boxSizing: "border-box",
                padding: "6px",
                width: "fit-content",
                borderRadius: "999px",
                background: "rgba(255,255,255,.06)",
                backdropFilter: "blur(16px)",
                border: "1px solid rgba(255,255,255,.14)",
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
            <div
              style={{
                marginTop: "56px",
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
                gap: "40px",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "20px",
                }}
              >
                <div
                  dir="ltr"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontStyle: "italic",
                    fontSize: "64px",
                    lineHeight: "1",
                    color: "#D9BD80",
                    textAlign: "right",
                  }}
                >
                  {v.cur.en}
                </div>
                <h3
                  style={{ margin: "0", fontSize: "34px", fontWeight: "800" }}
                >
                  پسته {v.cur.fa}
                </h3>
                <p
                  style={{
                    margin: "0",
                    fontSize: "16px",
                    lineHeight: "2",
                    color: "#D3D8C6",
                  }}
                >
                  پسته {v.cur.fa} از ارقام تولیدی باغ خانوادگی PESTIRO در منطقه
                  قم است. این محصول پس از برداشت و تفکیک رقم، در مجموعه همکار
                  فرآوری می‌شود و برای بسته‌بندی و عرضه آماده می‌گردد.
                </p>
              </div>
              <div
                style={{
                  position: "relative",
                  height: "520px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    width: "360px",
                    aspectRatio: "1",
                    borderRadius: "50%",
                    overflow: "hidden",
                    border: "1px solid rgba(217,189,128,.6)",
                    boxShadow: "0 0 80px -10px rgba(217,189,128,.35)",
                    background: "#141410",
                  }}
                >
                  <img
                    src="/design/variety-akbari.jpg"
                    alt="پسته با پوست اکبری"
                    style={css(v.vImg0)}
                  />
                  <img
                    src="/design/variety-ahmad-aghaei.jpg"
                    alt="پسته با پوست احمدآقایی"
                    style={css(v.vImg1)}
                  />
                  <img
                    src="/design/variety-kalleh-ghouchi.jpg"
                    alt="پسته با پوست کله‌قوچی"
                    style={css(v.vImg2)}
                  />
                  <div
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      inset: "0",
                      background:
                        "radial-gradient(circle at 50% 55%, rgba(31,36,24,.15), rgba(31,36,24,.7) 75%)",
                    }}
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="spin"
                  style={{
                    position: "absolute",
                    width: "440px",
                    aspectRatio: "1",
                    borderRadius: "50%",
                    border: "1px dashed rgba(217,189,128,.25)",
                  }}
                />
                <div
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    bottom: "50px",
                    width: "260px",
                    height: "34px",
                    borderRadius: "50%",
                    background: "rgba(0,0,0,.45)",
                    filter: "blur(14px)",
                  }}
                />
                <div className="float">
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
                          {v.cur.fa}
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
              <div
                style={{
                  padding: "28px",
                  borderRadius: "28px",
                  background: "rgba(255,255,255,.06)",
                  backdropFilter: "blur(22px)",
                  WebkitBackdropFilter: "blur(22px)",
                  border: "1px solid rgba(255,255,255,.16)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "22px",
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: "13px",
                      color: "#B9C0A9",
                      marginBottom: "10px",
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
                      gap: "8px",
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
                          {w.fa}
                        </button>
                      </Fragment>
                    ))}
                  </div>
                </div>
                <dl
                  style={{
                    margin: "0",
                    display: "grid",
                    gridTemplateColumns: "auto 1fr",
                    gap: "10px 20px",
                    fontSize: "14px",
                  }}
                >
                  <dt style={{ color: "#B9C0A9" }}>رقم</dt>
                  <dd style={{ margin: "0" }}>{v.cur.fa}</dd>
                  <dt style={{ color: "#B9C0A9" }}>نوع محصول</dt>
                  <dd style={{ margin: "0" }}>پسته با پوست</dd>
                  <dt style={{ color: "#B9C0A9" }}>منشأ تولید</dt>
                  <dd style={{ margin: "0" }}>منطقه قم، ایران</dd>
                </dl>
                <div
                  style={{
                    borderTop: "1px solid rgba(255,255,255,.14)",
                    paddingTop: "20px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "12px",
                    flexWrap: "wrap",
                  }}
                >
                  <div>
                    <div style={{ fontSize: "12px", color: "#B9C0A9" }}>
                      قیمت
                    </div>
                    <div
                      style={{
                        fontSize: "24px",
                        fontWeight: "800",
                        color: "#E9D7A8",
                      }}
                    >
                      {slot(v.slots, "قیمت")} تومان
                    </div>
                  </div>
                  <button
                    className="gbtn"
                    onClick={v.add}
                    disabled={v.addDisabled}
                    style={{
                      minHeight: "52px",
                      padding: "0 28px",
                      border: "0",
                      borderRadius: "999px",
                      background: "#B99756",
                      color: "#1F2418",
                      font: "800 15px Vazirmatn, sans-serif",
                      cursor: "pointer",
                    }}
                  >
                    {v.addLabel}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="shop"
          aria-label="فروشگاه"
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
              width: "620px",
              aspectRatio: "1",
              right: "-160px",
              top: "60px",
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(168,185,138,.75), rgba(168,185,138,0) 68%)",
            }}
          />
          <div
            aria-hidden="true"
            className="orb"
            style={{
              position: "absolute",
              width: "520px",
              aspectRatio: "1",
              left: "-120px",
              bottom: "-80px",
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(217,189,128,.55), rgba(217,189,128,0) 68%)",
              animationDelay: "-8s",
            }}
          />
          <div
            style={{
              position: "relative",
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "120px 32px 110px",
            }}
          >
            <div
              className="rv"
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
                gap: "28px",
                flexWrap: "wrap",
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                  maxWidth: "620px",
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
                    THE PESTIRO SHOP
                  </span>
                </div>
                <h2
                  style={{
                    margin: "0",
                    fontSize: "clamp(36px, 4.4vw, 60px)",
                    fontWeight: "900",
                    lineHeight: "1.2",
                    color: "#2B3122",
                  }}
                >
                  فروشگاه{" "}
                  <span
                    className="shine"
                    dir="ltr"
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontStyle: "italic",
                      fontWeight: "600",
                      paddingInline: "6px",
                    }}
                  >
                    Original
                  </span>
                </h2>
                <p
                  style={{
                    margin: "0",
                    fontSize: "16px",
                    lineHeight: "2",
                    color: "#4F5840",
                  }}
                >
                  پسته با پوست در سه رقم و سه وزن. روی هر محصول بزنید تا جزئیات،
                  مشخصات و انتخاب وزن را ببینید.
                </p>
              </div>
              <div style={{ display: "flex", gap: "10px" }}>
                <button
                  aria-label="محصولات قبلی"
                  onClick={v.prev}
                  style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "50%",
                    border: "1px solid rgba(185,151,86,.6)",
                    background: "rgba(255,255,255,.55)",
                    backdropFilter: "blur(14px)",
                    WebkitBackdropFilter: "blur(14px)",
                    cursor: "pointer",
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
                    stroke="#2B3122"
                    strokeWidth="1.6"
                    aria-hidden="true"
                  >
                    <path d="m9 6 6 6-6 6" />
                  </svg>
                </button>
                <button
                  aria-label="محصولات بعدی"
                  onClick={v.next}
                  style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "50%",
                    border: "0",
                    background: "#2B3122",
                    cursor: "pointer",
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
                    stroke="#E9D7A8"
                    strokeWidth="1.6"
                    aria-hidden="true"
                  >
                    <path d="m15 6-6 6 6 6" />
                  </svg>
                </button>
              </div>
            </div>
            <div
              role="group"
              aria-label="فیلتر رقم"
              style={{
                marginTop: "40px",
                display: "flex",
                gap: "8px",
                flexWrap: "wrap",
                alignItems: "center",
              }}
            >
              {(v.chips ?? []).map((c: any, i: number) => (
                <Fragment key={c?.key ?? i}>
                  <button
                    className="chip"
                    aria-pressed={c.sel}
                    onClick={c.pick}
                    style={css(c.style)}
                  >
                    {c.fa}
                    <span style={css(c.cStyle)}>{c.n}</span>
                  </button>
                </Fragment>
              ))}
              <span
                style={{
                  marginInlineStart: "auto",
                  fontSize: "13px",
                  color: "#6B7656",
                }}
              >
                {v.countFa} محصول
              </span>
            </div>
            <div className="rv bleed" style={{ margin: "28px -32px 0" }}>
              <div
                className="rail"
                ref={v.railRef}
                style={{
                  display: "flex",
                  gap: "22px",
                  overflowX: "auto",
                  padding: "18px 32px 40px",
                  scrollPaddingInline: "32px",
                }}
              >
                {(v.prods ?? []).map((p: any, i: number) => (
                  <Fragment key={p?.key ?? i}>
                    <div
                      className="pcard"
                      style={{
                        flex: "0 0 auto",
                        width: "min(320px, 78vw)",
                        scrollSnapAlign: "start",
                        borderRadius: "30px",
                        padding: "10px",
                        background: "rgba(255,255,255,.5)",
                        backdropFilter: "blur(22px)",
                        WebkitBackdropFilter: "blur(22px)",
                        border: "1px solid rgba(185,151,86,.32)",
                        boxShadow: "0 24px 50px -34px rgba(47,53,38,.45)",
                        display: "flex",
                        flexDirection: "column",
                      }}
                    >
                      <Link
                        href={p.href}
                        style={{ display: "block", color: "#2B3122" }}
                      >
                        <div
                          className="zc"
                          style={{
                            position: "relative",
                            aspectRatio: "1",
                            borderRadius: "22px",
                            overflow: "hidden",
                            background: "#141410",
                          }}
                        >
                          <img
                            className="zi"
                            src={p.img}
                            alt={p.alt}
                            style={{
                              display: "block",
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
                                "linear-gradient(0deg, rgba(20,20,16,.62), rgba(20,20,16,0) 55%)",
                            }}
                          />
                          <span
                            style={{
                              position: "absolute",
                              top: "14px",
                              right: "14px",
                              padding: "7px 14px",
                              borderRadius: "999px",
                              background: "rgba(255,255,255,.22)",
                              backdropFilter: "blur(14px)",
                              WebkitBackdropFilter: "blur(14px)",
                              border: "1px solid rgba(255,255,255,.4)",
                              color: "#FFFFFF",
                              fontSize: "12px",
                              fontWeight: "700",
                            }}
                          >
                            {p.wfa}
                          </span>
                          <div
                            aria-hidden="true"
                            style={{
                              position: "absolute",
                              left: "18px",
                              bottom: "16px",
                            }}
                          >
                            <div
                              className="tin"
                              style={css(
                                `--tw: ${p.tw}; filter: drop-shadow(0 16px 18px rgba(0,0,0,.5))`,
                              )}
                            >
                              <div className="lid" />
                              <div className="bd">
                                <div className="lb">
                                  <div
                                    style={{
                                      fontFamily: "'Cormorant Garamond', serif",
                                      fontSize: "8px",
                                      fontWeight: "700",
                                      letterSpacing: ".12em",
                                      color: "#4F5840",
                                    }}
                                  >
                                    PESTIRO
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div
                            dir="ltr"
                            style={{
                              position: "absolute",
                              right: "18px",
                              bottom: "14px",
                              fontFamily: "'Cormorant Garamond', serif",
                              fontStyle: "italic",
                              fontSize: "26px",
                              color: "#F1DDA8",
                            }}
                          >
                            {p.en}
                          </div>
                        </div>
                        <div
                          style={{
                            padding: "18px 12px 4px",
                            display: "flex",
                            flexDirection: "column",
                            gap: "4px",
                          }}
                        >
                          <h3
                            style={{
                              margin: "0",
                              fontSize: "20px",
                              fontWeight: "800",
                            }}
                          >
                            پسته {p.fa}
                          </h3>
                          <div style={{ fontSize: "13px", color: "#6B7656" }}>
                            پسته با پوست · {p.wfa}
                          </div>
                        </div>
                      </Link>
                      <div
                        style={{
                          padding: "14px 12px 6px",
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: "10px",
                        }}
                      >
                        <div
                          style={{
                            fontSize: "17px",
                            fontWeight: "800",
                            color: "#2B3122",
                          }}
                        >
                          {slot(p?.slots ?? v.slots, "قیمت")}{" "}
                          <span
                            style={{
                              fontSize: "12px",
                              fontWeight: "500",
                              color: "#6B7656",
                            }}
                          >
                            تومان
                          </span>
                        </div>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "6px",
                          }}
                        >
                          <Link
                            className="go"
                            href={p.href}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "8px",
                              minHeight: "44px",
                              padding: "0 6px",
                              fontSize: "13px",
                              fontWeight: "700",
                              color: "#6B7656",
                            }}
                          >
                            مشاهده
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.8"
                              aria-hidden="true"
                            >
                              <path d="M19 12H5m6-6-6 6 6 6" />
                            </svg>
                          </Link>
                          <button
                            className="addb"
                            aria-label={p.addAria}
                            onClick={p.add}
                            disabled={p.addDisabled}
                            style={css(p.addStyle)}
                          >
                            {p.added ? (
                              <>
                                <svg
                                  width="18"
                                  height="18"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="#1F2418"
                                  strokeWidth="2"
                                  aria-hidden="true"
                                >
                                  <path d="m5 12 5 5 9-10" />
                                </svg>
                              </>
                            ) : null}
                            {p.notAdded ? (
                              <>
                                <svg
                                  width="18"
                                  height="18"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="#E9D7A8"
                                  strokeWidth="1.8"
                                  aria-hidden="true"
                                >
                                  <path d="M12 5v14M5 12h14" />
                                </svg>
                              </>
                            ) : null}
                          </button>
                        </div>
                      </div>
                    </div>
                  </Fragment>
                ))}
              </div>
            </div>
            <div
              className="rv"
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "22px",
                flexWrap: "wrap",
                fontSize: "13px",
                color: "#4F5840",
              }}
            >
              <span
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <span
                  style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    background: "#B99756",
                  }}
                />
                از باغ خانوادگی امیری، منطقه قم
              </span>
              <span
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <span
                  style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    background: "#B99756",
                  }}
                />
                هر رقم هنگام برداشت جداگانه تفکیک می‌شود
              </span>
              <span
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <span
                  style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    background: "#B99756",
                  }}
                />
                انتخاب وزن در صفحه هر محصول
              </span>
            </div>
          </div>
        </section>

        <section
          aria-label="مسیر خرید"
          style={{
            position: "relative",
            overflow: "hidden",
            background: "#2B3122",
            color: "#F8F7F1",
          }}
        >
          <div
            aria-hidden="true"
            className="orb"
            style={{
              position: "absolute",
              width: "640px",
              aspectRatio: "1",
              left: "50%",
              top: "-260px",
              marginLeft: "-320px",
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(185,151,86,.35), rgba(185,151,86,0) 65%)",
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
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
                gap: "24px",
                flexWrap: "wrap",
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <div
                  dir="ltr"
                  style={{
                    fontFamily: "Montserrat, sans-serif",
                    fontSize: "11px",
                    fontWeight: "600",
                    letterSpacing: ".3em",
                    color: "#D9BD80",
                    textAlign: "right",
                  }}
                >
                  HOW TO ORDER
                </div>
                <h2
                  className="wipe"
                  style={{
                    margin: "0",
                    fontSize: "clamp(32px, 4vw, 52px)",
                    fontWeight: "900",
                    lineHeight: "1.25",
                  }}
                >
                  خرید ساده،{" "}
                  <span style={{ color: "#D9BD80" }}>در چهار گام</span>
                </h2>
              </div>
              <a
                className="gbtn"
                href="#shop"
                style={{
                  padding: "15px 30px",
                  borderRadius: "999px",
                  background: "#D9BD80",
                  color: "#1F2418",
                  fontWeight: "800",
                }}
              >
                شروع خرید
              </a>
            </div>
            <div style={{ position: "relative", marginTop: "56px" }}>
              <svg
                className="sline"
                aria-hidden="true"
                viewBox="0 0 1000 40"
                preserveAspectRatio="none"
                style={{
                  position: "absolute",
                  top: "46px",
                  left: "4%",
                  width: "92%",
                  height: "40px",
                  overflow: "visible",
                }}
              >
                <path
                  className="draw"
                  pathLength="1"
                  d="M1000 20 C 875 -10, 750 50, 625 20 S 375 -10, 250 20 S 60 50, 0 20"
                  fill="none"
                  stroke="#D9BD80"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  opacity=".7"
                />
              </svg>
              <div
                className="g4"
                style={{ position: "relative", display: "grid", gap: "16px" }}
              >
                <div
                  className="step rv"
                  style={{
                    position: "relative",
                    padding: "30px 26px",
                    borderRadius: "26px",
                    background: "rgba(255,255,255,.06)",
                    backdropFilter: "blur(20px)",
                    WebkitBackdropFilter: "blur(20px)",
                    border: "1px solid rgba(217,189,128,.25)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "14px",
                  }}
                >
                  <div
                    className="sn"
                    style={{
                      width: "56px",
                      height: "56px",
                      borderRadius: "50%",
                      border: "1px solid #D9BD80",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "20px",
                      fontWeight: "800",
                      color: "#E9D7A8",
                      background: "#1F2418",
                    }}
                  >
                    ۱
                  </div>
                  <div
                    style={{
                      fontSize: "20px",
                      fontWeight: "800",
                      color: "#F8F7F1",
                    }}
                  >
                    انتخاب رقم و وزن
                  </div>
                  <div
                    style={{
                      fontSize: "14px",
                      lineHeight: "1.9",
                      color: "#C9CFBB",
                    }}
                  >
                    یکی از سه رقم اکبری، احمدآقایی یا کله‌قوچی را در وزن ۲۵۰،
                    ۵۰۰ یا ۱۰۰۰ گرم انتخاب کنید.
                  </div>
                </div>
                <div
                  className="step rv"
                  style={{
                    position: "relative",
                    padding: "30px 26px",
                    borderRadius: "26px",
                    background: "rgba(255,255,255,.06)",
                    backdropFilter: "blur(20px)",
                    WebkitBackdropFilter: "blur(20px)",
                    border: "1px solid rgba(217,189,128,.25)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "14px",
                  }}
                >
                  <div
                    className="sn"
                    style={{
                      width: "56px",
                      height: "56px",
                      borderRadius: "50%",
                      border: "1px solid #D9BD80",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "20px",
                      fontWeight: "800",
                      color: "#E9D7A8",
                      background: "#1F2418",
                    }}
                  >
                    ۲
                  </div>
                  <div
                    style={{
                      fontSize: "20px",
                      fontWeight: "800",
                      color: "#F8F7F1",
                    }}
                  >
                    پرداخت آنلاین
                  </div>
                  <div
                    style={{
                      fontSize: "14px",
                      lineHeight: "1.9",
                      color: "#C9CFBB",
                    }}
                  >
                    سبد خرید را بررسی کنید و هزینه سفارش را به‌صورت آنلاین
                    بپردازید.
                  </div>
                </div>
                <div
                  className="step rv"
                  style={{
                    position: "relative",
                    padding: "30px 26px",
                    borderRadius: "26px",
                    background: "rgba(255,255,255,.06)",
                    backdropFilter: "blur(20px)",
                    WebkitBackdropFilter: "blur(20px)",
                    border: "1px solid rgba(217,189,128,.25)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "14px",
                  }}
                >
                  <div
                    className="sn"
                    style={{
                      width: "56px",
                      height: "56px",
                      borderRadius: "50%",
                      border: "1px solid #D9BD80",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "20px",
                      fontWeight: "800",
                      color: "#E9D7A8",
                      background: "#1F2418",
                    }}
                  >
                    ۳
                  </div>
                  <div
                    style={{
                      fontSize: "20px",
                      fontWeight: "800",
                      color: "#F8F7F1",
                    }}
                  >
                    ارسال سفارش
                  </div>
                  <div
                    style={{
                      fontSize: "14px",
                      lineHeight: "1.9",
                      color: "#C9CFBB",
                    }}
                  >
                    سفارش شما پس از آماده‌سازی و بسته‌بندی، برای ارسال تحویل
                    داده می‌شود.
                  </div>
                </div>
                <div
                  className="step rv"
                  style={{
                    position: "relative",
                    padding: "30px 26px",
                    borderRadius: "26px",
                    background: "rgba(255,255,255,.06)",
                    backdropFilter: "blur(20px)",
                    WebkitBackdropFilter: "blur(20px)",
                    border: "1px solid rgba(217,189,128,.25)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "14px",
                  }}
                >
                  <div
                    className="sn"
                    style={{
                      width: "56px",
                      height: "56px",
                      borderRadius: "50%",
                      border: "1px solid #D9BD80",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "20px",
                      fontWeight: "800",
                      color: "#E9D7A8",
                      background: "#1F2418",
                    }}
                  >
                    ۴
                  </div>
                  <div
                    style={{
                      fontSize: "20px",
                      fontWeight: "800",
                      color: "#F8F7F1",
                    }}
                  >
                    پیگیری سفارش
                  </div>
                  <div
                    style={{
                      fontSize: "14px",
                      lineHeight: "1.9",
                      color: "#C9CFBB",
                    }}
                  >
                    وضعیت سفارش را از بخش پیگیری سفارش در حساب کاربری دنبال
                    کنید.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="story" style={{ background: "#F8F7F1" }}>
          <div
            style={{
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "130px 32px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
                gap: "32px",
                flexWrap: "wrap",
              }}
            >
              <h2
                className="wipe"
                style={{
                  margin: "0",
                  fontSize: "clamp(36px, 4.4vw, 60px)",
                  fontWeight: "900",
                  lineHeight: "1.2",
                }}
              >
                از باغ
                <br />
                <span style={{ color: "#6B7656" }}>تا انتخاب شما</span>
              </h2>
              <p
                className="rv"
                style={{
                  margin: "0",
                  maxWidth: "480px",
                  fontSize: "16px",
                  lineHeight: "2",
                  color: "#4F5840",
                }}
              >
                پس از برداشت، محصول برای شست‌وشو، جداسازی و فرآوری به مجموعه
                همکار منتقل می‌شود تا برای بسته‌بندی و عرضه آماده شود.
              </p>
            </div>
            <div
              className="g4"
              style={{ marginTop: "64px", display: "grid", gap: "16px" }}
            >
              <div
                className="rv zc"
                style={{
                  borderRadius: "24px",
                  overflow: "hidden",
                  background: "#EFEBDF",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div
                  style={{
                    width: "100%",
                    aspectRatio: "3 / 4",
                    overflow: "hidden",
                    background: "#DDE4CC",
                  }}
                >
                  <img
                    className="zi"
                    src="/design/orchard-hill.jpg"
                    alt="باغ پسته در دامنه‌ی تپه‌های سنگی"
                    style={{
                      display: "block",
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </div>
                <div style={{ padding: "20px" }}>
                  <div
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "18px",
                      color: "#8A6E35",
                    }}
                  >
                    I
                  </div>
                  <div style={{ fontWeight: "800", fontSize: "19px" }}>
                    زمین
                  </div>
                  <div
                    style={{
                      fontSize: "14px",
                      color: "#4F5840",
                      lineHeight: "1.8",
                    }}
                  >
                    نزدیک به نیم قرن در خانواده امیری
                  </div>
                </div>
              </div>
              <div
                className="rv zc"
                style={{
                  borderRadius: "24px",
                  overflow: "hidden",
                  background: "#EFEBDF",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div
                  style={{
                    width: "100%",
                    aspectRatio: "3 / 4",
                    overflow: "hidden",
                    background: "#D5DEC2",
                  }}
                >
                  <img
                    className="zi"
                    src="/design/pistachio-cluster.jpg"
                    alt="خوشه‌های پسته‌ی رسیده روی درخت"
                    style={{
                      display: "block",
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </div>
                <div style={{ padding: "20px" }}>
                  <div
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "18px",
                      color: "#8A6E35",
                    }}
                  >
                    II
                  </div>
                  <div style={{ fontWeight: "800", fontSize: "19px" }}>
                    پرورش
                  </div>
                  <div
                    style={{
                      fontSize: "14px",
                      color: "#4F5840",
                      lineHeight: "1.8",
                    }}
                  >
                    حدود ۱۰۰ هکتار باغ پسته
                  </div>
                </div>
              </div>
              <div
                className="rv zc"
                style={{
                  borderRadius: "24px",
                  overflow: "hidden",
                  background: "#EFEBDF",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div
                  style={{
                    width: "100%",
                    aspectRatio: "3 / 4",
                    overflow: "hidden",
                    background: "#E5DCC7",
                  }}
                >
                  <img
                    className="zi"
                    src="/design/pistachio-pour.jpg"
                    alt="ریختن پسته‌ی تازه روی تل محصول"
                    style={{
                      display: "block",
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </div>
                <div style={{ padding: "20px" }}>
                  <div
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "18px",
                      color: "#8A6E35",
                    }}
                  >
                    III
                  </div>
                  <div style={{ fontWeight: "800", fontSize: "19px" }}>
                    برداشت و تفکیک
                  </div>
                  <div
                    style={{
                      fontSize: "14px",
                      color: "#4F5840",
                      lineHeight: "1.8",
                    }}
                  >
                    هر رقم جداگانه، هنگام برداشت
                  </div>
                </div>
              </div>
              <div
                className="rv"
                style={{
                  borderRadius: "24px",
                  overflow: "hidden",
                  background: "#2B3122",
                  color: "#F8F7F1",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div
                  style={{
                    width: "100%",
                    aspectRatio: "3 / 4",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "#39412D",
                  }}
                >
                  <div className="tin" style={{ "--tw": "92px" } as any}>
                    <div className="lid" />
                    <div className="bd">
                      <div className="lb">
                        <div
                          style={{
                            fontSize: "7px",
                            letterSpacing: ".2em",
                            color: "#6B7656",
                          }}
                          dir="ltr"
                        >
                          PESTIRO
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div style={{ padding: "20px" }}>
                  <div
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "18px",
                      color: "#D9BD80",
                    }}
                  >
                    IV
                  </div>
                  <div style={{ fontWeight: "800", fontSize: "19px" }}>
                    فرآوری و بسته‌بندی
                  </div>
                  <div
                    style={{
                      fontSize: "14px",
                      color: "#D3D8C6",
                      lineHeight: "1.8",
                    }}
                  >
                    در مجموعه همکار
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-label="ارزش‌های برند"
          style={{ background: "#EFEBDF", borderBlock: "1px solid #DCC9A6" }}
        >
          <div
            style={{
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "100px 32px",
              display: "grid",
            }}
            className="g3v"
          >
            <div
              className="rv"
              style={{
                padding: "8px 32px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <div
                dir="ltr"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontStyle: "italic",
                  fontSize: "44px",
                  lineHeight: "1",
                  textAlign: "right",
                }}
              >
                Family Heritage
              </div>
              <div
                style={{ width: "48px", height: "1px", background: "#B99756" }}
              />
              <div
                style={{ fontSize: "16px", lineHeight: "2", color: "#4F5840" }}
              >
                اصالت و پیشینه‌ی خانوادگی؛ زمین‌هایی که نسل‌ها با آن زندگی
                کرده‌اند.
              </div>
            </div>
            <div
              className="rv"
              style={{
                padding: "8px 32px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                borderInlineStart: "1px solid #DCC9A6",
              }}
            >
              <div
                dir="ltr"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontStyle: "italic",
                  fontSize: "44px",
                  lineHeight: "1",
                  textAlign: "right",
                }}
              >
                Nature
              </div>
              <div
                style={{ width: "48px", height: "1px", background: "#B99756" }}
              />
              <div
                style={{ fontSize: "16px", lineHeight: "2", color: "#4F5840" }}
              >
                ارتباط با طبیعت و باغ؛ طبق روش تولید اعلام‌شده، بدون کود و سم
                شیمیایی.
              </div>
            </div>
            <div
              className="rv"
              style={{
                padding: "8px 32px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                borderInlineStart: "1px solid #DCC9A6",
              }}
            >
              <div
                dir="ltr"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontStyle: "italic",
                  fontSize: "44px",
                  lineHeight: "1",
                  textAlign: "right",
                }}
              >
                Quality
              </div>
              <div
                style={{ width: "48px", height: "1px", background: "#B99756" }}
              />
              <div
                style={{ fontSize: "16px", lineHeight: "2", color: "#4F5840" }}
              >
                توجه به کیفیت در هر مرحله، از باغ تا بسته‌ای که به دست شما
                می‌رسد.
              </div>
            </div>
          </div>
        </section>

        <section
          id="faq"
          aria-label="پرسش‌های متداول"
          style={{ background: "#F8F7F1" }}
        >
          <div
            style={{
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "120px 32px 0",
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
              gap: "48px",
              alignItems: "start",
            }}
          >
            <div
              style={{ display: "flex", flexDirection: "column", gap: "16px" }}
            >
              <div
                dir="ltr"
                style={{
                  fontFamily: "Montserrat, sans-serif",
                  fontSize: "11px",
                  fontWeight: "600",
                  letterSpacing: ".3em",
                  color: "#8A6E35",
                  textAlign: "right",
                }}
              >
                FAQ
              </div>
              <h2
                className="wipe"
                style={{
                  margin: "0",
                  fontSize: "clamp(34px, 4vw, 54px)",
                  fontWeight: "900",
                  lineHeight: "1.25",
                }}
              >
                پرسش‌های
                <br />
                <span style={{ color: "#6B7656" }}>متداول</span>
              </h2>
              <p
                style={{
                  margin: "0",
                  maxWidth: "380px",
                  fontSize: "16px",
                  lineHeight: "2",
                  color: "#4F5840",
                }}
              >
                پاسخ کوتاه به پرسش‌هایی که پیش از خرید مطرح می‌شود. پاسخ پرسش
                دیگری را می‌خواهید؟ با ما در تماس باشید.
              </p>
              <Link
                href="/faq"
                style={{
                  alignSelf: "flex-start",
                  fontWeight: "700",
                  fontSize: "15px",
                  borderBottom: "1px solid #B99756",
                  paddingBottom: "4px",
                }}
              >
                همه پرسش‌ها
              </Link>
            </div>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "12px" }}
            >
              <details
                className="faq rv"
                open
                style={{
                  borderRadius: "22px",
                  background: "rgba(255,255,255,.4)",
                  border: "1px solid #DCC9A6",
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
                    fontWeight: "700",
                    minHeight: "44px",
                  }}
                >
                  پسته‌های PESTIRO از کجا می‌آیند؟
                  <span
                    className="chev"
                    aria-hidden="true"
                    style={{
                      flex: "0 0 auto",
                      width: "36px",
                      height: "36px",
                      borderRadius: "50%",
                      border: "1px solid #B99756",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#8A6E35"
                      strokeWidth="2"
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
                    lineHeight: "2",
                    color: "#4F5840",
                  }}
                >
                  از باغ‌های خانوادگی امیری در منطقه قم. زمین‌ها حدود ۵۰ سال در
                  خانواده بوده‌اند و امروز حدود ۱۰۰ هکتار از آن‌ها زیر کشت پسته
                  است.
                </div>
              </details>
              <details
                className="faq rv"
                style={{
                  borderRadius: "22px",
                  background: "rgba(255,255,255,.4)",
                  border: "1px solid #DCC9A6",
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
                    fontWeight: "700",
                    minHeight: "44px",
                  }}
                >
                  چه رقم‌ها و وزن‌هایی عرضه می‌شود؟
                  <span
                    className="chev"
                    aria-hidden="true"
                    style={{
                      flex: "0 0 auto",
                      width: "36px",
                      height: "36px",
                      borderRadius: "50%",
                      border: "1px solid #B99756",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#8A6E35"
                      strokeWidth="2"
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
                    lineHeight: "2",
                    color: "#4F5840",
                  }}
                >
                  در حال حاضر پسته با پوست در سه رقم اکبری، احمدآقایی و
                  کله‌قوچی، در وزن‌های ۲۵۰، ۵۰۰ و ۱۰۰۰ گرم عرضه می‌شود.
                </div>
              </details>
              <details
                className="faq rv"
                style={{
                  borderRadius: "22px",
                  background: "rgba(255,255,255,.4)",
                  border: "1px solid #DCC9A6",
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
                    fontWeight: "700",
                    minHeight: "44px",
                  }}
                >
                  فرآوری محصول کجا انجام می‌شود؟
                  <span
                    className="chev"
                    aria-hidden="true"
                    style={{
                      flex: "0 0 auto",
                      width: "36px",
                      height: "36px",
                      borderRadius: "50%",
                      border: "1px solid #B99756",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#8A6E35"
                      strokeWidth="2"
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
                    lineHeight: "2",
                    color: "#4F5840",
                  }}
                >
                  پس از برداشت و تفکیک رقم در باغ، شست‌وشو، جداسازی و فرآوری
                  محصول در مجموعه همکار انجام می‌شود.
                </div>
              </details>
              <details
                className="faq rv"
                style={{
                  borderRadius: "22px",
                  background: "rgba(255,255,255,.4)",
                  border: "1px solid #DCC9A6",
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
                    fontWeight: "700",
                    minHeight: "44px",
                  }}
                >
                  آیا محصول گواهی ارگانیک دارد؟
                  <span
                    className="chev"
                    aria-hidden="true"
                    style={{
                      flex: "0 0 auto",
                      width: "36px",
                      height: "36px",
                      borderRadius: "50%",
                      border: "1px solid #B99756",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#8A6E35"
                      strokeWidth="2"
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
                    lineHeight: "2",
                    color: "#4F5840",
                  }}
                >
                  ادعای گواهی ارگانیک نداریم. طبق روش تولید اعلام‌شده، در باغ از
                  کود و سم شیمیایی استفاده نمی‌شود.
                </div>
              </details>
              <details
                className="faq rv"
                style={{
                  borderRadius: "22px",
                  background: "rgba(255,255,255,.4)",
                  border: "1px solid #DCC9A6",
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
                    fontWeight: "700",
                    minHeight: "44px",
                  }}
                >
                  سفارشم را چطور پیگیری کنم؟
                  <span
                    className="chev"
                    aria-hidden="true"
                    style={{
                      flex: "0 0 auto",
                      width: "36px",
                      height: "36px",
                      borderRadius: "50%",
                      border: "1px solid #B99756",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#8A6E35"
                      strokeWidth="2"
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
                    lineHeight: "2",
                    color: "#4F5840",
                  }}
                >
                  پس از ثبت سفارش، وضعیت آن را از بخش پیگیری سفارش در حساب
                  کاربری خود ببینید.
                </div>
              </details>
              <details
                className="faq rv"
                style={{
                  borderRadius: "22px",
                  background: "rgba(255,255,255,.4)",
                  border: "1px solid #DCC9A6",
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
                    fontWeight: "700",
                    minHeight: "44px",
                  }}
                >
                  برای خرید عمده چه کنم؟
                  <span
                    className="chev"
                    aria-hidden="true"
                    style={{
                      flex: "0 0 auto",
                      width: "36px",
                      height: "36px",
                      borderRadius: "50%",
                      border: "1px solid #B99756",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#8A6E35"
                      strokeWidth="2"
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
                    lineHeight: "2",
                    color: "#4F5840",
                  }}
                >
                  فرم درخواست همکاری را پر کنید تا تیم فروش شرایط را بررسی کند و
                  با شما تماس بگیرد. قیمت عمده در سایت به‌صورت عمومی نمایش داده
                  نمی‌شود.
                </div>
              </details>
            </div>
          </div>
        </section>

        <section
          id="b2b"
          style={{ background: "#F8F7F1", padding: "110px 32px" }}
        >
          <div
            className="rv"
            style={{
              position: "relative",
              overflow: "hidden",
              maxWidth: "1280px",
              margin: "0 auto",
              borderRadius: "36px",
              background: "#A8B98A",
            }}
          >
            <div
              aria-hidden="true"
              className="spin"
              style={{
                position: "absolute",
                width: "520px",
                aspectRatio: "1",
                left: "-120px",
                top: "-160px",
                borderRadius: "50%",
                border: "1px dashed rgba(43,49,34,.3)",
              }}
            />
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                width: "360px",
                aspectRatio: "1",
                left: "-40px",
                bottom: "-200px",
                borderRadius: "50%",
                background: "rgba(248,247,241,.35)",
              }}
            />
            <div
              style={{
                position: "relative",
                padding: "72px clamp(24px, 6vw, 80px)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "40px",
                flexWrap: "wrap",
              }}
            >
              <div
                style={{
                  maxWidth: "620px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                }}
              >
                <div
                  style={{
                    fontSize: "14px",
                    fontWeight: "700",
                    color: "#3F4733",
                  }}
                >
                  همکاری عمده
                </div>
                <h2
                  style={{
                    margin: "0",
                    fontSize: "clamp(32px, 4vw, 52px)",
                    fontWeight: "900",
                    lineHeight: "1.25",
                    color: "#1F2418",
                  }}
                >
                  همراهی برای همکاری‌های ماندگار
                </h2>
                <p
                  style={{
                    margin: "0",
                    fontSize: "16px",
                    lineHeight: "2",
                    color: "#2B3122",
                  }}
                >
                  از فروشگاه‌ها، مجموعه‌های پخش و کسب‌وکارهای فعال در حوزه مواد
                  غذایی دعوت می‌کنیم برای بررسی فرصت همکاری با PESTIRO در ارتباط
                  باشند.
                </p>
              </div>
              <div
                style={{
                  padding: "24px",
                  borderRadius: "28px",
                  background: "rgba(248,247,241,.5)",
                  backdropFilter: "blur(18px)",
                  WebkitBackdropFilter: "blur(18px)",
                  border: "1px solid rgba(255,255,255,.6)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                  minWidth: "min(100%, 280px)",
                }}
              >
                <div
                  style={{
                    fontSize: "14px",
                    color: "#2B3122",
                    lineHeight: "1.9",
                  }}
                >
                  فروشگاه‌ها · مجموعه‌های پخش
                  <br />
                  خرده‌فروشان · کسب‌وکارهای غذایی
                </div>
                <Link
                  className="gbtn"
                  href="/wholesale"
                  style={{
                    textAlign: "center",
                    padding: "16px 32px",
                    borderRadius: "999px",
                    background: "#1F2418",
                    color: "#F8F7F1",
                    fontWeight: "800",
                  }}
                >
                  درخواست همکاری
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-label="از باغ ما"
          style={{
            background: "#F8F7F1",
            padding: "0 0 110px",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "0 32px 40px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: "20px",
              flexWrap: "wrap",
            }}
          >
            <h2
              className="wipe"
              style={{
                margin: "0",
                fontSize: "clamp(30px, 3.6vw, 46px)",
                fontWeight: "900",
              }}
            >
              از باغ ما{" "}
              <span
                dir="ltr"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontStyle: "italic",
                  fontWeight: "600",
                  color: "#6B7656",
                }}
              >
                Journal
              </span>
            </h2>
            <a
              href={v.links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                minHeight: "44px",
                padding: "0 20px",
                borderRadius: "999px",
                border: "1px solid #DCC9A6",
                fontWeight: "700",
                fontSize: "14px",
              }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" />
              </svg>
              <span dir="ltr">{slot(v.slots, "@pestiro")}</span>
            </a>
          </div>
          <div
            className="stripwrap"
            style={{ display: "flex", flexDirection: "column", gap: "16px" }}
          >
            <div
              className="strip"
              style={{ display: "flex", width: "max-content", gap: "16px" }}
            >
              <div
                className="ph"
                style={{
                  flex: "0 0 auto",
                  width: "300px",
                  height: "240px",
                  borderRadius: "26px",
                  overflow: "hidden",
                  background: "#DDE4CC",
                }}
              >
                <img
                  src="/design/orchard-hill.jpg"
                  alt="باغ پسته در دامنه‌ی تپه‌های سنگی"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </div>
              <div
                className="ph"
                style={{
                  flex: "0 0 auto",
                  width: "220px",
                  height: "240px",
                  borderRadius: "26px",
                  overflow: "hidden",
                  background: "#DDE4CC",
                }}
              >
                <img
                  src="/design/variety-akbari.jpg"
                  alt="پسته با پوست اکبری"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </div>
              <div
                className="ph"
                style={{
                  flex: "0 0 auto",
                  width: "340px",
                  height: "240px",
                  borderRadius: "26px",
                  overflow: "hidden",
                  background: "#DDE4CC",
                }}
              >
                <img
                  src="/design/pistachio-cluster.jpg"
                  alt="خوشه‌های پسته‌ی رسیده روی درخت"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </div>
              <div
                className="ph"
                style={{
                  flex: "0 0 auto",
                  width: "260px",
                  height: "240px",
                  borderRadius: "26px",
                  overflow: "hidden",
                  background: "#DDE4CC",
                }}
              >
                <img
                  src="/design/variety-ahmad-aghaei.jpg"
                  alt="پسته با پوست احمدآقایی"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </div>
              <div
                className="ph"
                style={{
                  flex: "0 0 auto",
                  width: "300px",
                  height: "240px",
                  borderRadius: "26px",
                  overflow: "hidden",
                  background: "#DDE4CC",
                }}
              >
                <img
                  src="/design/orchard-rows.jpg"
                  alt="ردیف درختان باغ پسته زیر آفتاب"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </div>
              <div
                className="ph"
                style={{
                  flex: "0 0 auto",
                  width: "220px",
                  height: "240px",
                  borderRadius: "26px",
                  overflow: "hidden",
                  background: "#DDE4CC",
                }}
              >
                <img
                  src="/design/variety-kalleh-ghouchi.jpg"
                  alt="پسته با پوست کله‌قوچی"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </div>
              <div
                className="ph"
                style={{
                  flex: "0 0 auto",
                  width: "340px",
                  height: "240px",
                  borderRadius: "26px",
                  overflow: "hidden",
                  background: "#DDE4CC",
                }}
              >
                <img
                  src="/design/pistachio-pour.jpg"
                  alt="ریختن پسته‌ی تازه روی تل محصول"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </div>
              <div
                className="ph"
                style={{
                  flex: "0 0 auto",
                  width: "260px",
                  height: "240px",
                  borderRadius: "26px",
                  overflow: "hidden",
                  background: "#DDE4CC",
                }}
              >
                <img
                  src="/design/nut-macro.jpg"
                  alt="یک دانه پسته خندان روی زمینه تیره"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </div>
              <div aria-hidden="true" style={{ display: "contents" }}>
                <div
                  className="ph"
                  style={{
                    flex: "0 0 auto",
                    width: "300px",
                    height: "240px",
                    borderRadius: "26px",
                    overflow: "hidden",
                    background: "#DDE4CC",
                  }}
                >
                  <img
                    src="/design/orchard-hill.jpg"
                    alt=""
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                </div>
                <div
                  className="ph"
                  style={{
                    flex: "0 0 auto",
                    width: "220px",
                    height: "240px",
                    borderRadius: "26px",
                    overflow: "hidden",
                    background: "#DDE4CC",
                  }}
                >
                  <img
                    src="/design/variety-akbari.jpg"
                    alt=""
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                </div>
                <div
                  className="ph"
                  style={{
                    flex: "0 0 auto",
                    width: "340px",
                    height: "240px",
                    borderRadius: "26px",
                    overflow: "hidden",
                    background: "#DDE4CC",
                  }}
                >
                  <img
                    src="/design/pistachio-cluster.jpg"
                    alt=""
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                </div>
                <div
                  className="ph"
                  style={{
                    flex: "0 0 auto",
                    width: "260px",
                    height: "240px",
                    borderRadius: "26px",
                    overflow: "hidden",
                    background: "#DDE4CC",
                  }}
                >
                  <img
                    src="/design/variety-ahmad-aghaei.jpg"
                    alt=""
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                </div>
                <div
                  className="ph"
                  style={{
                    flex: "0 0 auto",
                    width: "300px",
                    height: "240px",
                    borderRadius: "26px",
                    overflow: "hidden",
                    background: "#DDE4CC",
                  }}
                >
                  <img
                    src="/design/orchard-rows.jpg"
                    alt=""
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                </div>
                <div
                  className="ph"
                  style={{
                    flex: "0 0 auto",
                    width: "220px",
                    height: "240px",
                    borderRadius: "26px",
                    overflow: "hidden",
                    background: "#DDE4CC",
                  }}
                >
                  <img
                    src="/design/variety-kalleh-ghouchi.jpg"
                    alt=""
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                </div>
                <div
                  className="ph"
                  style={{
                    flex: "0 0 auto",
                    width: "340px",
                    height: "240px",
                    borderRadius: "26px",
                    overflow: "hidden",
                    background: "#DDE4CC",
                  }}
                >
                  <img
                    src="/design/pistachio-pour.jpg"
                    alt=""
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                </div>
                <div
                  className="ph"
                  style={{
                    flex: "0 0 auto",
                    width: "260px",
                    height: "240px",
                    borderRadius: "26px",
                    overflow: "hidden",
                    background: "#DDE4CC",
                  }}
                >
                  <img
                    src="/design/nut-macro.jpg"
                    alt=""
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                </div>
              </div>
            </div>
            <div
              className="strip rev"
              style={{ display: "flex", width: "max-content", gap: "16px" }}
            >
              <div
                className="ph"
                style={{
                  flex: "0 0 auto",
                  width: "300px",
                  height: "240px",
                  borderRadius: "26px",
                  overflow: "hidden",
                  background: "#DDE4CC",
                }}
              >
                <img
                  src="/design/orchard-rows.jpg"
                  alt=""
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </div>
              <div
                className="ph"
                style={{
                  flex: "0 0 auto",
                  width: "220px",
                  height: "240px",
                  borderRadius: "26px",
                  overflow: "hidden",
                  background: "#DDE4CC",
                }}
              >
                <img
                  src="/design/variety-kalleh-ghouchi.jpg"
                  alt=""
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </div>
              <div
                className="ph"
                style={{
                  flex: "0 0 auto",
                  width: "340px",
                  height: "240px",
                  borderRadius: "26px",
                  overflow: "hidden",
                  background: "#DDE4CC",
                }}
              >
                <img
                  src="/design/pistachio-pour.jpg"
                  alt=""
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </div>
              <div
                className="ph"
                style={{
                  flex: "0 0 auto",
                  width: "260px",
                  height: "240px",
                  borderRadius: "26px",
                  overflow: "hidden",
                  background: "#DDE4CC",
                }}
              >
                <img
                  src="/design/nut-macro.jpg"
                  alt=""
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </div>
              <div
                className="ph"
                style={{
                  flex: "0 0 auto",
                  width: "300px",
                  height: "240px",
                  borderRadius: "26px",
                  overflow: "hidden",
                  background: "#DDE4CC",
                }}
              >
                <img
                  src="/design/orchard-hill.jpg"
                  alt=""
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </div>
              <div
                className="ph"
                style={{
                  flex: "0 0 auto",
                  width: "220px",
                  height: "240px",
                  borderRadius: "26px",
                  overflow: "hidden",
                  background: "#DDE4CC",
                }}
              >
                <img
                  src="/design/variety-akbari.jpg"
                  alt=""
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </div>
              <div
                className="ph"
                style={{
                  flex: "0 0 auto",
                  width: "340px",
                  height: "240px",
                  borderRadius: "26px",
                  overflow: "hidden",
                  background: "#DDE4CC",
                }}
              >
                <img
                  src="/design/pistachio-cluster.jpg"
                  alt=""
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </div>
              <div
                className="ph"
                style={{
                  flex: "0 0 auto",
                  width: "260px",
                  height: "240px",
                  borderRadius: "26px",
                  overflow: "hidden",
                  background: "#DDE4CC",
                }}
              >
                <img
                  src="/design/variety-ahmad-aghaei.jpg"
                  alt=""
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </div>
              <div aria-hidden="true" style={{ display: "contents" }}>
                <div
                  className="ph"
                  style={{
                    flex: "0 0 auto",
                    width: "300px",
                    height: "240px",
                    borderRadius: "26px",
                    overflow: "hidden",
                    background: "#DDE4CC",
                  }}
                >
                  <img
                    src="/design/orchard-rows.jpg"
                    alt=""
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                </div>
                <div
                  className="ph"
                  style={{
                    flex: "0 0 auto",
                    width: "220px",
                    height: "240px",
                    borderRadius: "26px",
                    overflow: "hidden",
                    background: "#DDE4CC",
                  }}
                >
                  <img
                    src="/design/variety-kalleh-ghouchi.jpg"
                    alt=""
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                </div>
                <div
                  className="ph"
                  style={{
                    flex: "0 0 auto",
                    width: "340px",
                    height: "240px",
                    borderRadius: "26px",
                    overflow: "hidden",
                    background: "#DDE4CC",
                  }}
                >
                  <img
                    src="/design/pistachio-pour.jpg"
                    alt=""
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                </div>
                <div
                  className="ph"
                  style={{
                    flex: "0 0 auto",
                    width: "260px",
                    height: "240px",
                    borderRadius: "26px",
                    overflow: "hidden",
                    background: "#DDE4CC",
                  }}
                >
                  <img
                    src="/design/nut-macro.jpg"
                    alt=""
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                </div>
                <div
                  className="ph"
                  style={{
                    flex: "0 0 auto",
                    width: "300px",
                    height: "240px",
                    borderRadius: "26px",
                    overflow: "hidden",
                    background: "#DDE4CC",
                  }}
                >
                  <img
                    src="/design/orchard-hill.jpg"
                    alt=""
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                </div>
                <div
                  className="ph"
                  style={{
                    flex: "0 0 auto",
                    width: "220px",
                    height: "240px",
                    borderRadius: "26px",
                    overflow: "hidden",
                    background: "#DDE4CC",
                  }}
                >
                  <img
                    src="/design/variety-akbari.jpg"
                    alt=""
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                </div>
                <div
                  className="ph"
                  style={{
                    flex: "0 0 auto",
                    width: "340px",
                    height: "240px",
                    borderRadius: "26px",
                    overflow: "hidden",
                    background: "#DDE4CC",
                  }}
                >
                  <img
                    src="/design/pistachio-cluster.jpg"
                    alt=""
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                </div>
                <div
                  className="ph"
                  style={{
                    flex: "0 0 auto",
                    width: "260px",
                    height: "240px",
                    borderRadius: "26px",
                    overflow: "hidden",
                    background: "#DDE4CC",
                  }}
                >
                  <img
                    src="/design/variety-ahmad-aghaei.jpg"
                    alt=""
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <SiteFooter />
      </div>
    </>
  );
}
