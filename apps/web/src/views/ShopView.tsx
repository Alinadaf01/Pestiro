/* eslint-disable */
// Generated from the PESTIRO design file Shop.dc.html by tools/dc2tsx.py — edit the design and regenerate, or edit by hand.
import { Fragment } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/shell/SiteHeader";
import { SiteFooter } from "@/components/shell/SiteFooter";
import { css, slot } from "@/lib/css";

export function ShopView({ v }: { v: any }) {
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
              padding: "36px 32px 72px",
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
                محصولات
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
                  PESTIRO ORIGINAL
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
              پسته با پوست، <span className="shine">در سه رقم</span>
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
              اکبری، احمدآقایی و کله‌قوچی؛ هر رقم هنگام برداشت جداگانه تفکیک
              می‌شود و در وزن‌های ۲۵۰، ۵۰۰ و ۱۰۰۰ گرم عرضه می‌شود.
            </p>
            <div
              className="up"
              style={{
                animationDelay: ".3s",
                marginTop: "14px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "16px",
                flexWrap: "wrap",
              }}
            >
              <div
                role="group"
                aria-label="فیلتر رقم"
                style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}
              >
                {(v.filters ?? []).map((f: any, i: number) => (
                  <Fragment key={f?.key ?? i}>
                    <button
                      className="chip"
                      aria-pressed={f.sel}
                      onClick={f.pick}
                      style={css(f.style)}
                    >
                      {f.fa}
                    </button>
                  </Fragment>
                ))}
              </div>
              <div style={{ fontSize: "14px", color: "#4F5840" }}>
                {v.countFa} محصول
              </div>
            </div>
          </div>
        </section>
        <section style={{ position: "relative", background: "#F8F7F1" }}>
          <div
            style={{
              position: "relative",
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "64px 32px 110px",
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fill, minmax(min(100%, 340px), 1fr))",
                gap: "24px",
              }}
            >
              {(v.items ?? []).map((p: any, i: number) => (
                <Fragment key={p?.key ?? i}>
                  <article
                    className="pcard rv"
                    style={{
                      position: "relative",
                      display: "flex",
                      flexDirection: "column",
                      borderRadius: "32px",
                      overflow: "hidden",
                      background: "#FFFFFF",
                      border: "1px solid rgba(185,151,86,.3)",
                    }}
                  >
                    <Link
                      className="zc"
                      href={p.href}
                      style={{
                        position: "relative",
                        display: "block",
                        aspectRatio: "4 / 4.2",
                        overflow: "hidden",
                        background: "#141410",
                      }}
                    >
                      <img
                        className="zi"
                        src={p.img}
                        alt={p.alt}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          display: "block",
                        }}
                      />
                      <span
                        aria-hidden="true"
                        style={{
                          position: "absolute",
                          inset: "0",
                          background:
                            "linear-gradient(0deg, rgba(20,20,16,.55), rgba(20,20,16,0) 55%)",
                        }}
                      />
                      <span
                        style={{
                          position: "absolute",
                          top: "16px",
                          right: "16px",
                          display: "flex",
                          alignItems: "center",
                          gap: "10px",
                          padding: "8px 14px",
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
                            fontSize: "15px",
                            color: "#8A6E35",
                          }}
                        >
                          Original
                        </span>
                        <span
                          style={{
                            width: "1px",
                            height: "12px",
                            background: "#B99756",
                          }}
                        />
                        <span
                          style={{
                            fontSize: "12px",
                            fontWeight: "700",
                            color: "#2B3122",
                          }}
                        >
                          پسته با پوست
                        </span>
                      </span>
                      <span
                        dir="ltr"
                        style={{
                          position: "absolute",
                          bottom: "16px",
                          right: "20px",
                          fontFamily: "'Cormorant Garamond', serif",
                          fontStyle: "italic",
                          fontSize: "34px",
                          color: "#F1DDA8",
                        }}
                      >
                        {p.en}
                      </span>
                    </Link>
                    <div
                      style={{
                        padding: "24px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "18px",
                        flex: "1",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "baseline",
                          gap: "12px",
                          flexWrap: "wrap",
                        }}
                      >
                        <h2
                          style={{
                            margin: "0",
                            fontSize: "24px",
                            fontWeight: "900",
                          }}
                        >
                          <Link href={p.href}>{p.fa}</Link>
                        </h2>
                        <span style={{ fontSize: "13px", color: "#6B7656" }}>
                          باغ خانوادگی امیری، قم
                        </span>
                      </div>
                      <div
                        role="radiogroup"
                        aria-label={`وزن ${p.fa}`}
                        style={{
                          display: "grid",
                          gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                          gap: "8px",
                        }}
                      >
                        {(p.ws ?? []).map((w: any, i: number) => (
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
                      <div
                        style={{
                          marginTop: "auto",
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: "12px",
                          paddingTop: "16px",
                          borderTop: "1px solid rgba(185,151,86,.3)",
                        }}
                      >
                        <div>
                          <div style={{ fontSize: "12px", color: "#6B7656" }}>
                            قیمت {p.wFa}
                          </div>
                          <div style={{ fontSize: "22px", fontWeight: "900" }}>
                            {slot(p?.slots ?? v.slots, "قیمت")}{" "}
                            <span
                              style={{
                                fontSize: "13px",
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
                            gap: "8px",
                            alignItems: "center",
                          }}
                        >
                          <Link
                            className="go"
                            href={p.href}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "8px",
                              minHeight: "48px",
                              padding: "0 18px",
                              borderRadius: "999px",
                              border: "1px solid rgba(185,151,86,.5)",
                              fontSize: "14px",
                              fontWeight: "700",
                            }}
                          >
                            جزئیات
                            <svg
                              width="16"
                              height="16"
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
                          <button
                            className="addb"
                            aria-label={p.addLabel}
                            onClick={p.add}
                            disabled={p.addDisabled}
                            style={{
                              width: "48px",
                              height: "48px",
                              border: "0",
                              borderRadius: "50%",
                              background: "#2B3122",
                              cursor: "pointer",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            {p.notAdded ? (
                              <>
                                <svg
                                  width="20"
                                  height="20"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="#D9BD80"
                                  strokeWidth="1.8"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  aria-hidden="true"
                                >
                                  <path d="M12 5v14M5 12h14" />
                                </svg>
                              </>
                            ) : null}
                            {p.isAdded ? (
                              <>
                                <svg
                                  width="20"
                                  height="20"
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
                              </>
                            ) : null}
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                </Fragment>
              ))}
            </div>
          </div>
        </section>
        <section
          aria-label="بسته‌بندی"
          style={{
            position: "relative",
            overflow: "hidden",
            background: "#1F2418",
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
              left: "10%",
              top: "-200px",
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(185,151,86,.28), rgba(185,151,86,0) 68%)",
            }}
          />
          <div
            className="half"
            style={{
              position: "relative",
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "110px 32px",
            }}
          >
            <div
              className="rv"
              style={{ display: "flex", flexDirection: "column", gap: "20px" }}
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
                  THE TIN
                </span>
              </div>
              <h2
                style={{
                  margin: "0",
                  fontSize: "clamp(32px, 4vw, 52px)",
                  lineHeight: "1.3",
                  fontWeight: "900",
                }}
              >
                یک قوطی، <span style={{ color: "#D9BD80" }}>سه اندازه</span>
              </h2>
              <p
                style={{
                  margin: "0",
                  fontSize: "17px",
                  lineHeight: "2.1",
                  color: "#D3D8C6",
                  maxWidth: "520px",
                }}
              >
                قوطی فلزی استوانه‌ای با بدنه‌ی سبز پسته‌ای مات، درب طلایی و لیبل
                عاجی. بسته‌بندی داخلی برای تماس غذایی و محافظت از محصول در برابر
                رطوبت و اکسیژن در نظر گرفته شده است.
              </p>
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                <span
                  className="gdark"
                  style={{
                    padding: "10px 16px",
                    borderRadius: "999px",
                    fontSize: "13px",
                  }}
                >
                  درب طلایی
                </span>
                <span
                  className="gdark"
                  style={{
                    padding: "10px 16px",
                    borderRadius: "999px",
                    fontSize: "13px",
                  }}
                >
                  لیبل عاجی
                </span>
                <span
                  className="gdark"
                  style={{
                    padding: "10px 16px",
                    borderRadius: "999px",
                    fontSize: "13px",
                  }}
                >
                  نگهداری دربسته
                </span>
              </div>
            </div>
            <div
              className="rv"
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "flex-end",
                gap: "clamp(20px, 4vw, 56px)",
                padding: "40px 0 10px",
                flexWrap: "wrap",
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "22px",
                }}
              >
                <div className="float" style={{ position: "relative" }}>
                  <div className="tin" style={{ "--tw": "120px" } as any}>
                    <div className="lid" />
                    <div className="bd">
                      <div className="lb">
                        <div
                          data-picture-slot="contain"
                          style={{
                            width: "60%",
                            height: "32%",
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
                        />
                        <div
                          dir="ltr"
                          style={{
                            fontFamily: "Montserrat, sans-serif",
                            fontSize: "9px",
                            letterSpacing: ".25em",
                            color: "#6B7656",
                          }}
                        >
                          ORIGINAL · 250g
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <div
                    style={{
                      fontSize: "18px",
                      fontWeight: "800",
                      color: "#F8F7F1",
                    }}
                  >
                    ۲۵۰ گرم
                  </div>
                  <div
                    dir="ltr"
                    style={{
                      fontFamily: "Montserrat, sans-serif",
                      fontSize: "11px",
                      letterSpacing: ".25em",
                      color: "#D9BD80",
                    }}
                  >
                    250G
                  </div>
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "22px",
                }}
              >
                <div className="float" style={{ position: "relative" }}>
                  <div className="tin" style={{ "--tw": "150px" } as any}>
                    <div className="lid" />
                    <div className="bd">
                      <div className="lb">
                        <div
                          data-picture-slot="contain"
                          style={{
                            width: "60%",
                            height: "32%",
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
                        />
                        <div
                          dir="ltr"
                          style={{
                            fontFamily: "Montserrat, sans-serif",
                            fontSize: "9px",
                            letterSpacing: ".25em",
                            color: "#6B7656",
                          }}
                        >
                          ORIGINAL · 500g
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <div
                    style={{
                      fontSize: "18px",
                      fontWeight: "800",
                      color: "#F8F7F1",
                    }}
                  >
                    ۵۰۰ گرم
                  </div>
                  <div
                    dir="ltr"
                    style={{
                      fontFamily: "Montserrat, sans-serif",
                      fontSize: "11px",
                      letterSpacing: ".25em",
                      color: "#D9BD80",
                    }}
                  >
                    500G
                  </div>
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "22px",
                }}
              >
                <div className="float" style={{ position: "relative" }}>
                  <div className="tin" style={{ "--tw": "180px" } as any}>
                    <div className="lid" />
                    <div className="bd">
                      <div className="lb">
                        <div
                          data-picture-slot="contain"
                          style={{
                            width: "60%",
                            height: "32%",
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
                        />
                        <div
                          dir="ltr"
                          style={{
                            fontFamily: "Montserrat, sans-serif",
                            fontSize: "9px",
                            letterSpacing: ".25em",
                            color: "#6B7656",
                          }}
                        >
                          ORIGINAL · 1000g
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <div
                    style={{
                      fontSize: "18px",
                      fontWeight: "800",
                      color: "#F8F7F1",
                    }}
                  >
                    ۱۰۰۰ گرم
                  </div>
                  <div
                    dir="ltr"
                    style={{
                      fontFamily: "Montserrat, sans-serif",
                      fontSize: "11px",
                      letterSpacing: ".25em",
                      color: "#D9BD80",
                    }}
                  >
                    1000G
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section style={{ position: "relative", background: "#F1F0E6" }}>
          <div
            style={{
              position: "relative",
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "72px 32px",
            }}
          >
            <div className="g4" style={{ display: "grid", gap: "16px" }}>
              <div
                className="rv"
                style={{
                  display: "flex",
                  gap: "14px",
                  alignItems: "flex-start",
                  padding: "22px",
                  borderRadius: "24px",
                  background: "#FFFFFF",
                  border: "1px solid rgba(185,151,86,.25)",
                }}
              >
                <span
                  style={{
                    width: "46px",
                    height: "46px",
                    flex: "0 0 auto",
                    borderRadius: "50%",
                    background: "rgba(168,185,138,.25)",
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
                    stroke="#6B7656"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15" />
                    <path d="M5 19 13 11" />
                  </svg>
                </span>
                <div>
                  <div style={{ fontWeight: "800", fontSize: "16px" }}>
                    باغ خانوادگی
                  </div>
                  <div
                    style={{
                      marginTop: "4px",
                      fontSize: "13px",
                      lineHeight: "1.8",
                      color: "#4F5840",
                    }}
                  >
                    زمین‌های خانواده امیری در منطقه قم
                  </div>
                </div>
              </div>
              <div
                className="rv"
                style={{
                  display: "flex",
                  gap: "14px",
                  alignItems: "flex-start",
                  padding: "22px",
                  borderRadius: "24px",
                  background: "#FFFFFF",
                  border: "1px solid rgba(185,151,86,.25)",
                }}
              >
                <span
                  style={{
                    width: "46px",
                    height: "46px",
                    flex: "0 0 auto",
                    borderRadius: "50%",
                    background: "rgba(168,185,138,.25)",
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
                    stroke="#6B7656"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M4 7h10M4 12h16M4 17h7" />
                    <circle cx="18" cy="7" r="2" />
                    <circle cx="15" cy="17" r="2" />
                  </svg>
                </span>
                <div>
                  <div style={{ fontWeight: "800", fontSize: "16px" }}>
                    تفکیک رقم
                  </div>
                  <div
                    style={{
                      marginTop: "4px",
                      fontSize: "13px",
                      lineHeight: "1.8",
                      color: "#4F5840",
                    }}
                  >
                    هر رقم جداگانه، هنگام برداشت
                  </div>
                </div>
              </div>
              <div
                className="rv"
                style={{
                  display: "flex",
                  gap: "14px",
                  alignItems: "flex-start",
                  padding: "22px",
                  borderRadius: "24px",
                  background: "#FFFFFF",
                  border: "1px solid rgba(185,151,86,.25)",
                }}
              >
                <span
                  style={{
                    width: "46px",
                    height: "46px",
                    flex: "0 0 auto",
                    borderRadius: "50%",
                    background: "rgba(168,185,138,.25)",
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
                    stroke="#6B7656"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </span>
                <div>
                  <div style={{ fontWeight: "800", fontSize: "16px" }}>
                    پرداخت امن
                  </div>
                  <div
                    style={{
                      marginTop: "4px",
                      fontSize: "13px",
                      lineHeight: "1.8",
                      color: "#4F5840",
                    }}
                  >
                    درگاه پرداخت بانکی معتبر
                  </div>
                </div>
              </div>
              <div
                className="rv"
                style={{
                  display: "flex",
                  gap: "14px",
                  alignItems: "flex-start",
                  padding: "22px",
                  borderRadius: "24px",
                  background: "#FFFFFF",
                  border: "1px solid rgba(185,151,86,.25)",
                }}
              >
                <span
                  style={{
                    width: "46px",
                    height: "46px",
                    flex: "0 0 auto",
                    borderRadius: "50%",
                    background: "rgba(168,185,138,.25)",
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
                <div>
                  <div style={{ fontWeight: "800", fontSize: "16px" }}>
                    پیگیری آنلاین
                  </div>
                  <div
                    style={{
                      marginTop: "4px",
                      fontSize: "13px",
                      lineHeight: "1.8",
                      color: "#4F5840",
                    }}
                  >
                    وضعیت سفارش در حساب کاربری
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section style={{ position: "relative", background: "#F1F0E6" }}>
          <div
            style={{
              position: "relative",
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "0 32px 110px",
            }}
          >
            <div
              className="rv"
              style={{
                position: "relative",
                overflow: "hidden",
                borderRadius: "36px",
                background: "#4F5840",
                color: "#F8F7F1",
                padding: "clamp(32px, 5vw, 64px)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "28px",
                flexWrap: "wrap",
              }}
            >
              <div
                aria-hidden="true"
                className="orb"
                style={{
                  position: "absolute",
                  width: "420px",
                  aspectRatio: "1",
                  left: "-120px",
                  top: "-160px",
                  borderRadius: "50%",
                  background:
                    "radial-gradient(circle, rgba(217,189,128,.35), rgba(217,189,128,0) 68%)",
                }}
              />
              <div style={{ position: "relative", maxWidth: "640px" }}>
                <div
                  style={{
                    fontSize: "clamp(26px, 3vw, 38px)",
                    fontWeight: "900",
                    lineHeight: "1.4",
                  }}
                >
                  خرید در حجم عمده؟
                </div>
                <p
                  style={{
                    margin: "10px 0 0",
                    fontSize: "16px",
                    lineHeight: "2",
                    color: "#E3E7D8",
                  }}
                >
                  برای فروشگاه‌ها، مجموعه‌های پخش و کسب‌وکارهای مواد غذایی؛ قیمت
                  عمده پس از بررسی درخواست اعلام می‌شود.
                </p>
              </div>
              <Link
                className="gbtn"
                href="/wholesale"
                style={{
                  position: "relative",
                  padding: "16px 32px",
                  borderRadius: "999px",
                  background: "#F8F7F1",
                  color: "#2B3122",
                  fontWeight: "800",
                }}
              >
                درخواست همکاری
              </Link>
            </div>
          </div>
        </section>
        <SiteFooter />
      </div>
    </>
  );
}
