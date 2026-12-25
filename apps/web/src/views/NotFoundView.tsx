/* eslint-disable */
// Generated from the PESTIRO design file NotFound.dc.html by tools/dc2tsx.py — edit the design and regenerate, or edit by hand.
import { Fragment } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/shell/SiteHeader";
import { SiteFooter } from "@/components/shell/SiteFooter";
import { css, slot } from "@/lib/css";

export function NotFoundView({ v }: { v: any }) {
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
            minHeight: "860px",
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
            className="half"
            style={{
              position: "relative",
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "60px 32px 120px",
            }}
          >
            <div
              style={{ display: "flex", flexDirection: "column", gap: "20px" }}
            >
              <div
                className="up big404 shine"
                dir="ltr"
                style={{ textAlign: "right" }}
              >
                404
              </div>
              <h1
                className="up"
                style={{
                  margin: "0",
                  fontSize: "clamp(30px, 3.6vw, 48px)",
                  fontWeight: "900",
                  animationDelay: ".1s",
                }}
              >
                صفحه‌ای که دنبالش بودید پیدا نشد
              </h1>
              <p
                className="up"
                style={{
                  margin: "0",
                  fontSize: "17px",
                  lineHeight: "2",
                  color: "#4F5840",
                  animationDelay: ".2s",
                }}
              >
                شاید نشانی تغییر کرده یا اشتباه تایپ شده باشد. از این‌جا
                می‌توانید مسیرتان را ادامه دهید.
              </p>
              <div
                className="up"
                style={{
                  animationDelay: ".3s",
                  display: "flex",
                  gap: "12px",
                  flexWrap: "wrap",
                }}
              >
                <Link
                  className="gbtn"
                  href="/"
                  style={{
                    padding: "16px 32px",
                    borderRadius: "999px",
                    background: "#2B3122",
                    color: "#F8F7F1",
                    fontWeight: "800",
                  }}
                >
                  بازگشت به صفحه اصلی
                </Link>
                <Link
                  href="/products"
                  style={{
                    padding: "16px 32px",
                    borderRadius: "999px",
                    border: "1px solid #B99756",
                    fontWeight: "700",
                  }}
                >
                  مشاهده محصولات
                </Link>
              </div>
              <div
                className="up"
                style={{
                  animationDelay: ".4s",
                  display: "flex",
                  gap: "18px",
                  flexWrap: "wrap",
                  fontSize: "14px",
                  color: "#4F5840",
                  marginTop: "8px",
                }}
              >
                <Link
                  href="/about"
                  style={{ borderBottom: "1px solid #DCC9A6" }}
                >
                  داستان ما
                </Link>
                <Link
                  href="/track-order"
                  style={{ borderBottom: "1px solid #DCC9A6" }}
                >
                  پیگیری سفارش
                </Link>
                <Link href="/faq" style={{ borderBottom: "1px solid #DCC9A6" }}>
                  پرسش‌های متداول
                </Link>
                <Link
                  href="/contact"
                  style={{ borderBottom: "1px solid #DCC9A6" }}
                >
                  تماس با ما
                </Link>
              </div>
            </div>
            <div
              className="pop"
              style={{
                position: "relative",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                minHeight: "520px",
              }}
            >
              <div
                aria-hidden="true"
                className="spin"
                style={{
                  position: "absolute",
                  width: "min(460px, 90%)",
                  aspectRatio: "1",
                  borderRadius: "50%",
                  border: "1px dashed rgba(185,151,86,.6)",
                }}
              />
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  width: "min(360px, 72%)",
                  aspectRatio: "1",
                  borderRadius: "50%",
                  background:
                    "radial-gradient(circle, rgba(255,255,255,.9), rgba(255,255,255,0) 70%)",
                }}
              />
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  bottom: "70px",
                  width: "170px",
                  height: "26px",
                  borderRadius: "50%",
                  background: "rgba(47,53,38,.3)",
                  filter: "blur(12px)",
                }}
              />
              <div style={{ transform: "rotate(-12deg)" }}>
                <div className="float" style={{ position: "relative" }}>
                  <div className="tin" style={{ "--tw": "190px" } as any}>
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
                        >
                          PESTIRO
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
                          ORIGINAL · 404
                        </div>
                      </div>
                    </div>
                  </div>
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
