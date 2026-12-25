/* eslint-disable */
// Generated from the PESTIRO design file Login.dc.html by tools/dc2tsx.py — edit the design and regenerate, or edit by hand.
import { Fragment } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/shell/SiteHeader";
import { SiteFooter } from "@/components/shell/SiteFooter";
import { SiteImg } from "@/components/shell/SiteImg";
import { css, slot } from "@/lib/css";

export function LoginView({ v }: { v: any }) {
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
            className="half"
            style={{
              position: "relative",
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "40px 32px 110px",
              alignItems: "stretch",
              gap: "28px",
            }}
          >
            <div
              className="glass up"
              style={{
                animationDelay: ".15s",
                borderRadius: "40px",
                padding: "clamp(28px, 4vw, 52px)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: "24px",
                minHeight: "520px",
              }}
            >
              <div
                data-picture-slot="contain"
                style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "18px",
                  background: "rgba(168,185,138,.25)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "10px",
                  color: "#4F5840",
                }}
              >
                نماد
              </div>
              {v.s0 ? (
                <>
                  <div
                    className="vfade"
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "22px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "10px",
                      }}
                    >
                      <h1
                        style={{
                          margin: "0",
                          fontSize: "clamp(32px, 3.4vw, 44px)",
                          fontWeight: "900",
                        }}
                      >
                        ورود یا ثبت‌نام
                      </h1>
                      <p
                        style={{
                          margin: "0",
                          fontSize: "15px",
                          lineHeight: "2",
                          color: "#4F5840",
                        }}
                      >
                        شماره موبایل خود را وارد کنید تا کد تأیید ۴ رقمی برایتان
                        پیامک شود. اگر حساب نداشته باشید، همین‌جا ساخته می‌شود.
                      </p>
                    </div>
                    <label className="lbl">
                      شماره موبایل
                      <span style={{ position: "relative", display: "block" }}>
                        <input
                          className="inp"
                          dir="ltr"
                          inputMode="tel"
                          autoComplete="tel"
                          placeholder="9xx xxx xxxx"
                          value={v.phone}
                          onChange={v.setPhone}
                          onKeyDown={v.phoneKey}
                          maxLength={13}
                          aria-invalid={Boolean(v.phoneError)}
                          autoFocus
                          style={{
                            paddingLeft: "78px",
                            paddingRight: "18px",
                            fontFamily: "Montserrat, sans-serif",
                            fontSize: "18px",
                            letterSpacing: ".08em",
                            minHeight: "62px",
                            textAlign: "left",
                          }}
                          data-field="شماره موبایل"
                        />
                        <span
                          aria-hidden="true"
                          dir="ltr"
                          style={{
                            position: "absolute",
                            left: "0",
                            top: "0",
                            bottom: "0",
                            width: "64px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            borderRight: "1px solid rgba(185,151,86,.45)",
                            font: "600 15px Montserrat, sans-serif",
                            color: "#6B7656",
                          }}
                        >
                          +98
                        </span>
                      </span>
                    </label>
                    {v.phoneError ? (
                      <p role="alert" className="ferr" style={{ margin: 0 }}>
                        {v.phoneError}
                      </p>
                    ) : null}
                    <button
                      className="gbtn"
                      onClick={v.send}
                      disabled={v.sendDisabled}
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
                        gap: "10px",
                      }}
                    >
                      {v.sendLabel}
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
                    </button>
                    <p
                      style={{
                        margin: "0",
                        fontSize: "13px",
                        lineHeight: "1.9",
                        color: "#6B7656",
                      }}
                    >
                      ورود شما به معنای پذیرش{" "}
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
                        href="/legal?tab=privacy"
                        style={{
                          borderBottom: "1px solid #B99756",
                          color: "#2B3122",
                        }}
                      >
                        حریم خصوصی
                      </Link>{" "}
                      PESTIRO است.
                    </p>
                  </div>
                </>
              ) : null}
              {v.s1 ? (
                <>
                  <div
                    className="vfade"
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "22px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "10px",
                      }}
                    >
                      <h1
                        style={{
                          margin: "0",
                          fontSize: "clamp(32px, 3.4vw, 44px)",
                          fontWeight: "900",
                        }}
                      >
                        کد تأیید
                      </h1>
                      <p
                        style={{
                          margin: "0",
                          fontSize: "15px",
                          lineHeight: "2",
                          color: "#4F5840",
                        }}
                      >
                        کد ۴ رقمی پیامک‌شده به{" "}
                        <b
                          dir="ltr"
                          style={{ fontFamily: "Montserrat, sans-serif" }}
                        >
                          {v.phoneShow}
                        </b>{" "}
                        را وارد کنید.
                      </p>
                      <button
                        onClick={v.edit}
                        style={{
                          alignSelf: "flex-start",
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                          minHeight: "36px",
                          padding: "0",
                          border: "0",
                          background: "transparent",
                          cursor: "pointer",
                          font: "700 14px Vazirmatn, sans-serif",
                          color: "#2B3122",
                          borderBottom: "1px solid #B99756",
                        }}
                      >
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
                          <path d="m4 20 4-1 11-11-3-3L5 16z" />
                          <path d="m14 6 3 3" />
                        </svg>
                        ویرایش شماره
                      </button>
                    </div>
                    <div
                      role="group"
                      aria-label="کد تأیید"
                      dir="ltr"
                      style={{
                        display: "flex",
                        gap: "12px",
                        justifyContent: "center",
                      }}
                    >
                      {v.otp.map((o: any) => (
                        <input
                          key={o.i}
                          ref={o.ref}
                          className="otp"
                          dir="ltr"
                          inputMode="numeric"
                          maxLength={4}
                          aria-label={o.label}
                          autoComplete={o.i === 0 ? "one-time-code" : "off"}
                          value={o.value}
                          onChange={o.onChange}
                          onKeyDown={o.onKeyDown}
                          onPaste={o.onPaste}
                          aria-invalid={v.otpError ? true : undefined}
                          style={
                            v.otpError ? { borderColor: "#8A4B2E" } : undefined
                          }
                        />
                      ))}
                    </div>
                    {v.otpError ? (
                      <p
                        role="alert"
                        className="ferr"
                        style={{ margin: 0, textAlign: "center" }}
                      >
                        {v.otpError}
                      </p>
                    ) : null}
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        gap: "8px",
                        fontSize: "14px",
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
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 7v5l3 2" />
                      </svg>
                      {v.canResend ? (
                        <button
                          type="button"
                          onClick={v.resend}
                          style={{
                            border: 0,
                            background: "transparent",
                            color: "#2B3122",
                            fontWeight: 700,
                            cursor: "pointer",
                            textDecoration: "underline",
                            textUnderlineOffset: 6,
                            font: "inherit",
                          }}
                        >
                          ارسال دوباره‌ی کد
                        </button>
                      ) : (
                        <span>
                          ارسال دوباره‌ی کد تا{" "}
                          <b
                            dir="ltr"
                            style={{ fontFamily: "Montserrat, sans-serif" }}
                          >
                            {v.timer}
                          </b>
                        </span>
                      )}
                    </div>
                    <button
                      className="gbtn"
                      onClick={v.verify}
                      disabled={v.verifyDisabled}
                      style={{
                        minHeight: "60px",
                        border: "0",
                        borderRadius: "999px",
                        background: "#2B3122",
                        color: "#F8F7F1",
                        font: "800 16px Vazirmatn, sans-serif",
                        cursor: "pointer",
                      }}
                    >
                      {v.verifyLabel}
                    </button>
                  </div>
                </>
              ) : null}
              {v.s2 ? (
                <>
                  <div
                    className="vfade"
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: "20px",
                      textAlign: "center",
                      padding: "20px 0",
                    }}
                  >
                    <div
                      className="pulse"
                      style={{
                        width: "110px",
                        height: "110px",
                        borderRadius: "50%",
                        background: "#2B3122",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <svg
                        width="110"
                        height="110"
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
                    <h1
                      style={{
                        margin: "0",
                        fontSize: "36px",
                        fontWeight: "900",
                      }}
                    >
                      خوش آمدید
                    </h1>
                    <p
                      style={{
                        margin: "0",
                        fontSize: "15px",
                        lineHeight: "2",
                        color: "#4F5840",
                      }}
                    >
                      با موفقیت وارد حساب کاربری خود شدید.
                    </p>
                    <div
                      style={{
                        display: "flex",
                        gap: "10px",
                        flexWrap: "wrap",
                        justifyContent: "center",
                      }}
                    >
                      <Link
                        className="gbtn"
                        href="/account"
                        style={{
                          padding: "16px 30px",
                          borderRadius: "999px",
                          background: "#2B3122",
                          color: "#F8F7F1",
                          fontWeight: "800",
                        }}
                      >
                        رفتن به حساب کاربری
                      </Link>
                      <Link
                        href={v.continueHref}
                        style={{
                          padding: "16px 30px",
                          borderRadius: "999px",
                          border: "1px solid #B99756",
                          fontWeight: "700",
                        }}
                      >
                        {v.continueLabel}
                      </Link>
                    </div>
                  </div>
                </>
              ) : null}
            </div>
            <div
              className="up zc"
              style={{
                position: "relative",
                borderRadius: "40px",
                overflow: "hidden",
                minHeight: "620px",
                background: "#141410",
                color: "#F8F7F1",
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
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
                    "linear-gradient(0deg, rgba(20,24,16,.92), rgba(20,24,16,.25) 70%)",
                }}
              />
              <div
                style={{
                  position: "relative",
                  padding: "clamp(28px, 4vw, 48px)",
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
                    PESTIRO ORIGINAL
                  </span>
                </div>
                <div
                  dir="ltr"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontStyle: "italic",
                    fontSize: "clamp(34px, 3.6vw, 52px)",
                    lineHeight: "1.1",
                    color: "#F8F7F1",
                    textAlign: "right",
                  }}
                >
                  Rooted in Heritage,
                  <br />
                  <span style={{ color: "#D9BD80" }}>Nurtured by Nature.</span>
                </div>
                <div
                  className="gdark"
                  style={{
                    borderRadius: "24px",
                    padding: "18px 22px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                    fontSize: "14px",
                    color: "#E3E7D8",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      gap: "10px",
                      alignItems: "center",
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
                      <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7" />
                      <circle cx="7" cy="17.5" r="1.8" />
                      <circle cx="17" cy="17.5" r="1.8" />
                    </svg>
                    پیگیری لحظه‌ای سفارش‌ها
                  </div>
                  <div
                    style={{
                      display: "flex",
                      gap: "10px",
                      alignItems: "center",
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
                      <path d="M12 21s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z" />
                      <circle cx="12" cy="9" r="2.5" />
                    </svg>
                    نشانی‌های ذخیره‌شده برای خرید سریع‌تر
                  </div>
                  <div
                    style={{
                      display: "flex",
                      gap: "10px",
                      alignItems: "center",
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
                      <path d="M7 3h7l5 5v13H7z" />
                      <path d="M14 3v5h5M10 13h6M10 17h6" />
                    </svg>
                    دسترسی به فاکتور همه‌ی سفارش‌ها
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
