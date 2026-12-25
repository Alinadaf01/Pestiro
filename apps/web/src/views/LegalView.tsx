/* eslint-disable */
// Generated from the PESTIRO design file Legal.dc.html by tools/dc2tsx.py — edit the design and regenerate, or edit by hand.
import { Fragment } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/shell/SiteHeader";
import { SiteFooter } from "@/components/shell/SiteFooter";
import { css, slot } from "@/lib/css";

export function LegalView({ v }: { v: any }) {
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
                قوانین و شرایط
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
                  LEGAL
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
              قوانین و شرایط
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
              آخرین به‌روزرسانی: {slot(v.slots, "تاریخ")}
            </p>
            <div
              className="up"
              role="tablist"
              aria-label="صفحه‌های قوانین"
              style={{
                animationDelay: ".3s",
                marginTop: "10px",
                display: "flex",
                gap: "4px",
                flexWrap: "wrap",
                width: "fit-content",
                maxWidth: "100%",
                boxSizing: "border-box",
                padding: "6px",
                borderRadius: "28px",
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
          </div>
        </section>
        <section aria-label="متن قوانین" style={{ background: "#F8F7F1" }}>
          <div
            style={{
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "64px 32px 110px",
              display: "flex",
              flexWrap: "wrap",
              gap: "28px",
            }}
          >
            <nav
              aria-label="فهرست این صفحه"
              className="glass"
              style={{
                flex: "1 1 240px",
                alignSelf: "flex-start",
                borderRadius: "28px",
                padding: "22px",
                display: "flex",
                flexDirection: "column",
                gap: "4px",
              }}
            >
              <div
                dir="ltr"
                style={{
                  font: "600 11px Montserrat, sans-serif",
                  letterSpacing: ".3em",
                  color: "#8A6E35",
                  textAlign: "right",
                  marginBottom: "8px",
                }}
              >
                {v.kick}
              </div>
              {(v.secs ?? []).map((x: any, i: number) => (
                <Fragment key={x?.key ?? i}>
                  <a
                    className="sbtn"
                    href={`#${x.id}`}
                    style={{
                      display: "flex",
                      gap: "10px",
                      alignItems: "center",
                      minHeight: "44px",
                      padding: "0 12px",
                      borderRadius: "14px",
                      fontSize: "14px",
                      fontWeight: "600",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "Montserrat, sans-serif",
                        fontSize: "12px",
                        color: "#8A6E35",
                      }}
                    >
                      {x.n}
                    </span>
                    {x.t}
                  </a>
                </Fragment>
              ))}
            </nav>
            <article
              className="vfade"
              style={{
                flex: "999 1 560px",
                minWidth: "0",
                display: "flex",
                flexDirection: "column",
                gap: "14px",
              }}
            >
              <h2
                style={{
                  margin: "0 0 10px",
                  fontSize: "32px",
                  fontWeight: "900",
                }}
              >
                {v.title}
              </h2>
              {(v.secs ?? []).map((x: any, i: number) => (
                <Fragment key={x?.key ?? i}>
                  <section
                    id={x.id}
                    style={{
                      scrollMarginTop: "110px",
                      padding: "26px 28px",
                      borderRadius: "26px",
                      background: "#FFFFFF",
                      border: "1px solid rgba(185,151,86,.25)",
                    }}
                  >
                    <h3
                      style={{
                        margin: "0 0 10px",
                        display: "flex",
                        gap: "12px",
                        alignItems: "baseline",
                        fontSize: "19px",
                        fontWeight: "800",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "Montserrat, sans-serif",
                          fontSize: "13px",
                          color: "#8A6E35",
                        }}
                      >
                        {x.n}
                      </span>
                      {x.t}
                    </h3>
                    <p
                      style={{
                        margin: "0",
                        fontSize: "15px",
                        lineHeight: "2.1",
                        color: "#4F5840",
                      }}
                    >
                      {x.d}
                    </p>
                  </section>
                </Fragment>
              ))}
              <p
                style={{
                  margin: "10px 0 0",
                  fontSize: "14px",
                  color: "#6B7656",
                }}
              >
                پرسشی درباره‌ی این شرایط دارید؟{" "}
                <Link
                  href="/contact"
                  style={{
                    color: "#2B3122",
                    fontWeight: "700",
                    borderBottom: "1px solid #B99756",
                  }}
                >
                  با ما تماس بگیرید
                </Link>
                .
              </p>
            </article>
          </div>
        </section>
        <SiteFooter />
      </div>
    </>
  );
}
