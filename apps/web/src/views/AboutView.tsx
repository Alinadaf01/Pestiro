/* eslint-disable */
// Generated from the PESTIRO design file About.dc.html by tools/dc2tsx.py — edit the design and regenerate, or edit by hand.
import { Fragment } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/shell/SiteHeader";
import { SiteFooter } from "@/components/shell/SiteFooter";
import { SiteImg } from "@/components/shell/SiteImg";
import { css, slot } from "@/lib/css";

export function AboutView({ v }: { v: any }) {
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
              padding: "36px 32px 0",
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
                داستان ما
              </span>
            </nav>
            <div className="up" style={{ marginTop: "14px" }}>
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
                  OUR STORY · AN AMIRI FAMILY BRAND
                </span>
              </div>
            </div>
            <h1
              className="up"
              style={{
                margin: "0",
                maxWidth: "980px",
                fontSize: "clamp(40px, 6vw, 84px)",
                lineHeight: "1.2",
                fontWeight: "900",
                animationDelay: ".1s",
              }}
            >
              {v.heroTitle ?? (
                <>
                  داستان PESTIRO؛{" "}
                  <span className="shine">ریشه‌دار در اصالت</span>
                </>
              )}
            </h1>
            <div
              className="up"
              dir="ltr"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontStyle: "italic",
                fontSize: "clamp(22px, 2.4vw, 30px)",
                color: "#6B7656",
                textAlign: "right",
                animationDelay: ".2s",
              }}
            >
              Rooted in Heritage, Nurtured by Nature.
            </div>
            <div
              className="up zc"
              style={{
                animationDelay: ".3s",
                marginTop: "30px",
                position: "relative",
                borderRadius: "40px 40px 0 0",
                overflow: "hidden",
                aspectRatio: "21 / 9",
                minHeight: "300px",
                background: "#141410",
              }}
            >
              <SiteImg
                className="kb"
                name="orchard-hill"
                alt="باغ پسته در دامنه‌ی تپه‌های سنگی"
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
                    "linear-gradient(0deg, rgba(20,24,16,.55), rgba(20,24,16,0) 55%)",
                }}
              />
              <div
                className="gdark"
                style={{
                  position: "absolute",
                  right: "24px",
                  bottom: "24px",
                  padding: "14px 20px",
                  borderRadius: "999px",
                  color: "#F8F7F1",
                  fontSize: "14px",
                  display: "flex",
                  gap: "10px",
                  alignItems: "center",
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
                  <path d="M12 21s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
                {v.heroBody ?? "باغ‌های خانواده امیری · منطقه قم"}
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
              padding: "110px 32px 90px",
            }}
          >
            <div className="half" style={{ alignItems: "start" }}>
              <h2
                className="rv"
                style={{
                  margin: "0",
                  fontSize: "clamp(30px, 3.6vw, 46px)",
                  lineHeight: "1.45",
                  fontWeight: "900",
                }}
              >
                {v.storyTitle ?? (
                  <>
                    از زمین‌هایی که نزدیک به{" "}
                    <span style={{ color: "#8A6E35" }}>نیم قرن</span> در خانواده
                    بوده‌اند
                  </>
                )}
              </h2>
              <div
                className="rv"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "20px",
                  fontSize: "17px",
                  lineHeight: "2.2",
                  color: "#4F5840",
                }}
              >
                {(v.story ?? []).map((t: string, i: number, all: string[]) => (
                  <p
                    key={i}
                    style={
                      i === all.length - 1 && all.length > 1
                        ? { margin: "0", color: "#2B3122", fontWeight: "700" }
                        : { margin: "0" }
                    }
                  >
                    {t}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section
          aria-label="پسته در اعداد"
          style={{ background: "#2B3122", color: "#F8F7F1" }}
        >
          <div
            className="g4"
            style={{
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "90px 32px",
              display: "grid",
              gap: "24px",
            }}
          >
            <div
              className="rv"
              style={{
                padding: "26px 8px",
                borderTop: "1px solid rgba(217,189,128,.35)",
              }}
            >
              <div
                style={{ display: "flex", alignItems: "baseline", gap: "8px" }}
              >
                <span
                  style={{
                    fontSize: "clamp(48px, 5vw, 72px)",
                    fontWeight: "900",
                    color: "#F1DDA8",
                    lineHeight: "1",
                  }}
                >
                  ۵۰
                </span>
                <span
                  style={{
                    fontSize: "18px",
                    fontWeight: "700",
                    color: "#D9BD80",
                  }}
                >
                  سال
                </span>
              </div>
              <div
                style={{
                  marginTop: "10px",
                  color: "#D3D8C6",
                  fontSize: "15px",
                }}
              >
                پیوند خانواده با زمین
              </div>
            </div>
            <div
              className="rv"
              style={{
                padding: "26px 8px",
                borderTop: "1px solid rgba(217,189,128,.35)",
              }}
            >
              <div
                style={{ display: "flex", alignItems: "baseline", gap: "8px" }}
              >
                <span
                  style={{
                    fontSize: "clamp(48px, 5vw, 72px)",
                    fontWeight: "900",
                    color: "#F1DDA8",
                    lineHeight: "1",
                  }}
                >
                  ۱۵
                </span>
                <span
                  style={{
                    fontSize: "18px",
                    fontWeight: "700",
                    color: "#D9BD80",
                  }}
                >
                  سال
                </span>
              </div>
              <div
                style={{
                  marginTop: "10px",
                  color: "#D3D8C6",
                  fontSize: "15px",
                }}
              >
                باغداری پسته
              </div>
            </div>
            <div
              className="rv"
              style={{
                padding: "26px 8px",
                borderTop: "1px solid rgba(217,189,128,.35)",
              }}
            >
              <div
                style={{ display: "flex", alignItems: "baseline", gap: "8px" }}
              >
                <span
                  style={{
                    fontSize: "clamp(48px, 5vw, 72px)",
                    fontWeight: "900",
                    color: "#F1DDA8",
                    lineHeight: "1",
                  }}
                >
                  ۱۰۰
                </span>
                <span
                  style={{
                    fontSize: "18px",
                    fontWeight: "700",
                    color: "#D9BD80",
                  }}
                >
                  هکتار
                </span>
              </div>
              <div
                style={{
                  marginTop: "10px",
                  color: "#D3D8C6",
                  fontSize: "15px",
                }}
              >
                باغ زیر کشت پسته
              </div>
            </div>
            <div
              className="rv"
              style={{
                padding: "26px 8px",
                borderTop: "1px solid rgba(217,189,128,.35)",
              }}
            >
              <div
                style={{ display: "flex", alignItems: "baseline", gap: "8px" }}
              >
                <span
                  style={{
                    fontSize: "clamp(48px, 5vw, 72px)",
                    fontWeight: "900",
                    color: "#F1DDA8",
                    lineHeight: "1",
                  }}
                >
                  ۳
                </span>
                <span
                  style={{
                    fontSize: "18px",
                    fontWeight: "700",
                    color: "#D9BD80",
                  }}
                >
                  رقم
                </span>
              </div>
              <div
                style={{
                  marginTop: "10px",
                  color: "#D3D8C6",
                  fontSize: "15px",
                }}
              >
                تفکیک‌شده هنگام برداشت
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
              padding: "110px 32px",
            }}
          >
            <div
              className="rv"
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "14px",
                marginBottom: "48px",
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
                  THE JOURNEY
                </span>
              </div>
              <h2
                style={{
                  margin: "0",
                  fontSize: "clamp(30px, 3.6vw, 46px)",
                  fontWeight: "900",
                }}
              >
                {v.timelineTitle ?? (
                  <>
                    مسیر ما،{" "}
                    <span style={{ color: "#8A6E35" }}>قدم به قدم</span>
                  </>
                )}
              </h2>
            </div>
            <ol
              style={{
                position: "relative",
                margin: "0",
                padding: "0",
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: "22px",
              }}
            >
              <span
                aria-hidden="true"
                className="tlline"
                style={{
                  position: "absolute",
                  right: "59px",
                  top: "28px",
                  bottom: "28px",
                  width: "1px",
                  background: "linear-gradient(#B99756, rgba(185,151,86,.15))",
                }}
              />
              <li
                className="rv tli"
                style={{
                  display: "grid",
                  gridTemplateColumns: "120px minmax(0, 1fr)",
                  gap: "24px",
                  alignItems: "start",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >
                  <span
                    dir="ltr"
                    style={{
                      width: "56px",
                      height: "56px",
                      borderRadius: "50%",
                      border: "1px solid #B99756",
                      background: "#F8F7F1",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "24px",
                      color: "#8A6E35",
                    }}
                  >
                    I
                  </span>
                </div>
                <div
                  className="zc"
                  style={{
                    display: "grid",
                    gridTemplateColumns:
                      "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
                    gap: "24px",
                    alignItems: "center",
                    padding: "22px",
                    borderRadius: "30px",
                    background: "#FFFFFF",
                    border: "1px solid rgba(185,151,86,.25)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "8px",
                      padding: "6px",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "13px",
                        fontWeight: "700",
                        color: "#8A6E35",
                      }}
                    >
                      {v.tl?.[0]?.year ?? "حدود ۵۰ سال پیش"}
                    </span>
                    <h3
                      style={{
                        margin: "0",
                        fontSize: "26px",
                        fontWeight: "900",
                      }}
                    >
                      {v.tl?.[0]?.title ?? "زمین"}
                    </h3>
                    <p
                      style={{
                        margin: "0",
                        fontSize: "15px",
                        lineHeight: "2",
                        color: "#4F5840",
                      }}
                    >
                      {v.tl?.[0]?.body ??
                        "زمین‌هایی که پیوند خانواده امیری با طبیعت و سرزمین را شکل دادند."}
                    </p>
                  </div>
                  <div
                    style={{
                      borderRadius: "22px",
                      overflow: "hidden",
                      aspectRatio: "16 / 10",
                      background: "#141410",
                    }}
                  >
                    <SiteImg
                      className="zi"
                      name="orchard-hill"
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
              </li>
              <li
                className="rv tli"
                style={{
                  display: "grid",
                  gridTemplateColumns: "120px minmax(0, 1fr)",
                  gap: "24px",
                  alignItems: "start",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >
                  <span
                    dir="ltr"
                    style={{
                      width: "56px",
                      height: "56px",
                      borderRadius: "50%",
                      border: "1px solid #B99756",
                      background: "#F8F7F1",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "24px",
                      color: "#8A6E35",
                    }}
                  >
                    II
                  </span>
                </div>
                <div
                  className="zc"
                  style={{
                    display: "grid",
                    gridTemplateColumns:
                      "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
                    gap: "24px",
                    alignItems: "center",
                    padding: "22px",
                    borderRadius: "30px",
                    background: "#FFFFFF",
                    border: "1px solid rgba(185,151,86,.25)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "8px",
                      padding: "6px",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "13px",
                        fontWeight: "700",
                        color: "#8A6E35",
                      }}
                    >
                      {v.tl?.[1]?.year ?? "حدود ۱۵ سال پیش"}
                    </span>
                    <h3
                      style={{
                        margin: "0",
                        fontSize: "26px",
                        fontWeight: "900",
                      }}
                    >
                      {v.tl?.[1]?.title ?? "آغاز باغ پسته"}
                    </h3>
                    <p
                      style={{
                        margin: "0",
                        fontSize: "15px",
                        lineHeight: "2",
                        color: "#4F5840",
                      }}
                    >
                      {v.tl?.[1]?.body ??
                        "آغاز فعالیت تولیدی باغ پسته و اختصاص تدریجی بخش بزرگی از اراضی خانوادگی به کشت پسته."}
                    </p>
                  </div>
                  <div
                    style={{
                      borderRadius: "22px",
                      overflow: "hidden",
                      aspectRatio: "16 / 10",
                      background: "#141410",
                    }}
                  >
                    <SiteImg
                      className="zi"
                      name="pistachio-cluster"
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
              </li>
              <li
                className="rv tli"
                style={{
                  display: "grid",
                  gridTemplateColumns: "120px minmax(0, 1fr)",
                  gap: "24px",
                  alignItems: "start",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >
                  <span
                    dir="ltr"
                    style={{
                      width: "56px",
                      height: "56px",
                      borderRadius: "50%",
                      border: "1px solid #B99756",
                      background: "#F8F7F1",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "24px",
                      color: "#8A6E35",
                    }}
                  >
                    III
                  </span>
                </div>
                <div
                  className="zc"
                  style={{
                    display: "grid",
                    gridTemplateColumns:
                      "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
                    gap: "24px",
                    alignItems: "center",
                    padding: "22px",
                    borderRadius: "30px",
                    background: "#FFFFFF",
                    border: "1px solid rgba(185,151,86,.25)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "8px",
                      padding: "6px",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "13px",
                        fontWeight: "700",
                        color: "#8A6E35",
                      }}
                    >
                      {v.tl?.[2]?.year ?? "امروز"}
                    </span>
                    <h3
                      style={{
                        margin: "0",
                        fontSize: "26px",
                        fontWeight: "900",
                      }}
                    >
                      {v.tl?.[2]?.title ?? "۱۰۰ هکتار و سه رقم"}
                    </h3>
                    <p
                      style={{
                        margin: "0",
                        fontSize: "15px",
                        lineHeight: "2",
                        color: "#4F5840",
                      }}
                    >
                      {v.tl?.[2]?.body ??
                        "پرورش اکبری، احمدآقایی و کله‌قوچی؛ هر رقم هنگام برداشت جداگانه تفکیک می‌شود."}
                    </p>
                  </div>
                  <div
                    style={{
                      borderRadius: "22px",
                      overflow: "hidden",
                      aspectRatio: "16 / 10",
                      background: "#141410",
                    }}
                  >
                    <SiteImg
                      className="zi"
                      name="orchard-rows"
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
              </li>
              <li
                className="rv tli"
                style={{
                  display: "grid",
                  gridTemplateColumns: "120px minmax(0, 1fr)",
                  gap: "24px",
                  alignItems: "start",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >
                  <span
                    dir="ltr"
                    style={{
                      width: "56px",
                      height: "56px",
                      borderRadius: "50%",
                      border: "1px solid #B99756",
                      background: "#F8F7F1",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "24px",
                      color: "#8A6E35",
                    }}
                  >
                    IV
                  </span>
                </div>
                <div
                  className="zc"
                  style={{
                    display: "grid",
                    gridTemplateColumns:
                      "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
                    gap: "24px",
                    alignItems: "center",
                    padding: "22px",
                    borderRadius: "30px",
                    background: "#FFFFFF",
                    border: "1px solid rgba(185,151,86,.25)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "8px",
                      padding: "6px",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "13px",
                        fontWeight: "700",
                        color: "#8A6E35",
                      }}
                    >
                      {v.tl?.[3]?.year ?? "PESTIRO"}
                    </span>
                    <h3
                      style={{
                        margin: "0",
                        fontSize: "26px",
                        fontWeight: "900",
                      }}
                    >
                      {v.tl?.[3]?.title ?? "هویتی مستقل"}
                    </h3>
                    <p
                      style={{
                        margin: "0",
                        fontSize: "15px",
                        lineHeight: "2",
                        color: "#4F5840",
                      }}
                    >
                      {v.tl?.[3]?.body ??
                        "ارائه‌ی حاصل این مسیر خانوادگی با هویتی مستقل و تجربه‌ی خریدی شایسته."}
                    </p>
                  </div>
                  <div
                    style={{
                      borderRadius: "22px",
                      overflow: "hidden",
                      aspectRatio: "16 / 10",
                      background: "#141410",
                    }}
                  >
                    <SiteImg
                      className="zi"
                      name="pistachio-pour"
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
              </li>
            </ol>
          </div>
        </section>
        <section
          aria-label="ارزش‌های برند"
          style={{
            position: "relative",
            overflow: "hidden",
            background: "#1F2418",
            color: "#F8F7F1",
          }}
        >
          <SiteImg
            className="kb"
            name="pistachio-cluster"
            alt=""
            style={{
              position: "absolute",
              inset: "0",
              width: "100%",
              height: "100%",
              objectFit: "cover",
              opacity: ".22",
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
              className="rv"
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "14px",
                marginBottom: "44px",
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
                  OUR VALUES
                </span>
              </div>
              <h2
                style={{
                  margin: "0",
                  fontSize: "clamp(30px, 3.6vw, 46px)",
                  fontWeight: "900",
                }}
              >
                {v.principlesTitle ?? "آنچه به آن پایبندیم"}
              </h2>
            </div>
            <div className="c3">
              <div
                className="rv lift"
                style={{
                  padding: "34px",
                  borderRadius: "30px",
                  background: "rgba(255,255,255,.06)",
                  border: "1px solid rgba(255,255,255,.16)",
                  backdropFilter: "blur(20px)",
                  WebkitBackdropFilter: "blur(20px)",
                }}
              >
                <span
                  style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "50%",
                    border: "1px solid rgba(217,189,128,.6)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#D9BD80"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z" />
                  </svg>
                </span>
                <div
                  dir="ltr"
                  style={{
                    marginTop: "22px",
                    fontFamily: "'Cormorant Garamond', serif",
                    fontStyle: "italic",
                    fontSize: "34px",
                    color: "#F1DDA8",
                    textAlign: "right",
                  }}
                >
                  Family Heritage
                </div>
                <div
                  style={{
                    marginTop: "6px",
                    fontSize: "16px",
                    color: "#D3D8C6",
                  }}
                >
                  {v.values?.[0] ?? "اصالت و پیشینه‌ی خانوادگی"}
                </div>
              </div>
              <div
                className="rv lift"
                style={{
                  padding: "34px",
                  borderRadius: "30px",
                  background: "rgba(255,255,255,.06)",
                  border: "1px solid rgba(255,255,255,.16)",
                  backdropFilter: "blur(20px)",
                  WebkitBackdropFilter: "blur(20px)",
                }}
              >
                <span
                  style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "50%",
                    border: "1px solid rgba(217,189,128,.6)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#D9BD80"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15" />
                    <path d="M5 19 13 11" />
                  </svg>
                </span>
                <div
                  dir="ltr"
                  style={{
                    marginTop: "22px",
                    fontFamily: "'Cormorant Garamond', serif",
                    fontStyle: "italic",
                    fontSize: "34px",
                    color: "#F1DDA8",
                    textAlign: "right",
                  }}
                >
                  Nature
                </div>
                <div
                  style={{
                    marginTop: "6px",
                    fontSize: "16px",
                    color: "#D3D8C6",
                  }}
                >
                  {v.values?.[1] ?? "ارتباط با طبیعت و باغ"}
                </div>
              </div>
              <div
                className="rv lift"
                style={{
                  padding: "34px",
                  borderRadius: "30px",
                  background: "rgba(255,255,255,.06)",
                  border: "1px solid rgba(255,255,255,.16)",
                  backdropFilter: "blur(20px)",
                  WebkitBackdropFilter: "blur(20px)",
                }}
              >
                <span
                  style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "50%",
                    border: "1px solid rgba(217,189,128,.6)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#D9BD80"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </span>
                <div
                  dir="ltr"
                  style={{
                    marginTop: "22px",
                    fontFamily: "'Cormorant Garamond', serif",
                    fontStyle: "italic",
                    fontSize: "34px",
                    color: "#F1DDA8",
                    textAlign: "right",
                  }}
                >
                  Quality
                </div>
                <div
                  style={{
                    marginTop: "6px",
                    fontSize: "16px",
                    color: "#D3D8C6",
                  }}
                >
                  {v.values?.[2] ?? "توجه به کیفیت محصول"}
                </div>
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
              padding: "110px 32px",
            }}
          >
            <div className="half">
              <div
                className="rv"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "18px",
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
                    HONEST BY DESIGN
                  </span>
                </div>
                <h2
                  style={{
                    margin: "0",
                    fontSize: "clamp(28px, 3.2vw, 42px)",
                    lineHeight: "1.45",
                    fontWeight: "900",
                  }}
                >
                  آنچه درباره‌ی محصولمان می‌گوییم
                </h2>
                <p
                  style={{
                    margin: "0",
                    fontSize: "16px",
                    lineHeight: "2.1",
                    color: "#4F5840",
                  }}
                >
                  لوکس است، اما متظاهر نیست؛ صمیمی است، اما غیرحرفه‌ای نیست؛
                  طبیعی است، اما درباره‌ی محصول اغراق نمی‌کند.
                </p>
              </div>
              <ul
                className="rv"
                style={{
                  margin: "0",
                  padding: "0",
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <li
                  className="glass"
                  style={{
                    display: "flex",
                    gap: "14px",
                    alignItems: "flex-start",
                    padding: "18px 20px",
                    borderRadius: "22px",
                    fontSize: "15px",
                    lineHeight: "1.9",
                  }}
                >
                  <span
                    style={{
                      width: "30px",
                      height: "30px",
                      flex: "0 0 auto",
                      borderRadius: "50%",
                      background: "#2B3122",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#D9BD80"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="m5 12.5 4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                  طبق روش تولید اعلام‌شده، در باغ از کود و سم شیمیایی استفاده
                  نمی‌شود.
                </li>
                <li
                  className="glass"
                  style={{
                    display: "flex",
                    gap: "14px",
                    alignItems: "flex-start",
                    padding: "18px 20px",
                    borderRadius: "22px",
                    fontSize: "15px",
                    lineHeight: "1.9",
                  }}
                >
                  <span
                    style={{
                      width: "30px",
                      height: "30px",
                      flex: "0 0 auto",
                      borderRadius: "50%",
                      background: "#2B3122",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#D9BD80"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="m5 12.5 4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                  هر رقم هنگام برداشت جداگانه تفکیک می‌شود.
                </li>
                <li
                  className="glass"
                  style={{
                    display: "flex",
                    gap: "14px",
                    alignItems: "flex-start",
                    padding: "18px 20px",
                    borderRadius: "22px",
                    fontSize: "15px",
                    lineHeight: "1.9",
                  }}
                >
                  <span
                    style={{
                      width: "30px",
                      height: "30px",
                      flex: "0 0 auto",
                      borderRadius: "50%",
                      background: "#2B3122",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#D9BD80"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="m5 12.5 4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                  شست‌وشو، جداسازی و فرآوری محصول در مجموعه همکار انجام می‌شود.
                </li>
                <li
                  className="glass"
                  style={{
                    display: "flex",
                    gap: "14px",
                    alignItems: "flex-start",
                    padding: "18px 20px",
                    borderRadius: "22px",
                    fontSize: "15px",
                    lineHeight: "1.9",
                  }}
                >
                  <span
                    style={{
                      width: "30px",
                      height: "30px",
                      flex: "0 0 auto",
                      borderRadius: "50%",
                      background: "#2B3122",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#D9BD80"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="m5 12.5 4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                  هیچ ادعای گواهی ارگانیک یا آزمایشگاهی بدون مدرک معتبر مطرح
                  نمی‌کنیم.
                </li>
              </ul>
            </div>
          </div>
        </section>
        <section style={{ position: "relative", background: "#F1F0E6" }}>
          <div
            style={{
              position: "relative",
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "110px 32px",
            }}
          >
            <div
              className="rv"
              style={{
                textAlign: "center",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "22px",
              }}
            >
              <div
                style={{
                  fontSize: "clamp(30px, 4vw, 54px)",
                  fontWeight: "900",
                  lineHeight: "1.4",
                }}
              >
                طعم اصالت، <span className="shine">در هر دانه پسته.</span>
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
                <Link
                  href="/wholesale"
                  style={{
                    padding: "16px 34px",
                    borderRadius: "999px",
                    border: "1px solid #B99756",
                    fontWeight: "700",
                  }}
                >
                  همکاری عمده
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
