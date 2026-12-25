/* eslint-disable */
// Generated from the PESTIRO design file Account.dc.html by tools/dc2tsx.py — edit the design and regenerate, or edit by hand.
import { Fragment } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/shell/SiteHeader";
import { SiteFooter } from "@/components/shell/SiteFooter";
import { css, slot } from "@/lib/css";

export function AccountView({ v }: { v: any }) {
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
              padding: "36px 32px 110px",
              display: "flex",
              flexDirection: "column",
              gap: "26px",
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
                حساب کاربری
              </span>
            </nav>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "24px",
                alignItems: "flex-start",
              }}
            >
              <nav
                aria-label="بخش‌های حساب"
                className="glass up"
                style={{
                  animationDelay: ".15s",
                  flex: "1 1 250px",
                  maxWidth: "100%",
                  borderRadius: "30px",
                  padding: "12px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "4px",
                  alignSelf: "flex-start",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                    padding: "14px 14px 18px",
                    borderBottom: "1px solid rgba(185,151,86,.3)",
                    marginBottom: "6px",
                  }}
                >
                  <span
                    style={{
                      width: "52px",
                      height: "52px",
                      borderRadius: "50%",
                      background: "#2B3122",
                      color: "#D9BD80",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: "800",
                      fontSize: "18px",
                    }}
                  >
                    {v.initial}
                  </span>
                  <div>
                    <div style={{ fontWeight: "800" }}>
                      {slot(v.slots, "نام کاربر")}
                    </div>
                    <div
                      dir="ltr"
                      style={{
                        font: "500 13px Montserrat, sans-serif",
                        color: "#6B7656",
                        textAlign: "right",
                      }}
                    >
                      {v.mobile}
                    </div>
                  </div>
                </div>
                {(v.tabs ?? []).map((t: any, i: number) => (
                  <Fragment key={t?.key ?? i}>
                    <button
                      className="sbtn"
                      aria-current={t.cur}
                      onClick={t.pick}
                      style={css(t.style)}
                    >
                      <span>{t.fa}</span>
                      <span style={css(t.badge)}>{t.n}</span>
                    </button>
                  </Fragment>
                ))}
                <button
                  className="sbtn"
                  type="button"
                  onClick={v.logout}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    minHeight: "48px",
                    padding: "0 16px",
                    borderRadius: "16px",
                    fontWeight: "700",
                    fontSize: "15px",
                    color: "#8A4B2E",
                    border: "0",
                    background: "transparent",
                    cursor: "pointer",
                    fontFamily: "inherit",
                    width: "100%",
                    textAlign: "right",
                  }}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#8A4B2E"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M14 4h5v16h-5M10 8l-4 4 4 4M6 12h10" />
                  </svg>
                  خروج از حساب
                </button>
              </nav>
              <div
                className="up"
                style={{
                  animationDelay: ".25s",
                  flex: "999 1 560px",
                  minWidth: "0",
                }}
              >
                {v.t0 ? (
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
                        className="glass"
                        style={{
                          position: "relative",
                          overflow: "hidden",
                          borderRadius: "32px",
                          padding: "32px",
                          background: "#2B3122",
                          color: "#F8F7F1",
                        }}
                      >
                        <div
                          aria-hidden="true"
                          className="orb"
                          style={{
                            position: "absolute",
                            width: "360px",
                            aspectRatio: "1",
                            left: "-100px",
                            top: "-140px",
                            borderRadius: "50%",
                            background:
                              "radial-gradient(circle, rgba(217,189,128,.35), rgba(217,189,128,0) 68%)",
                          }}
                        />
                        <div style={{ position: "relative" }}>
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
                              WELCOME BACK
                            </span>
                          </div>
                          <h2
                            style={{
                              margin: "14px 0 6px",
                              fontSize: "32px",
                              fontWeight: "900",
                            }}
                          >
                            سلام، {slot(v.slots, "نام کاربر")}
                          </h2>
                          <p
                            style={{
                              margin: "0",
                              color: "#D3D8C6",
                              lineHeight: "2",
                            }}
                          >
                            {v.lead}
                          </p>
                        </div>
                      </div>
                      <div className="c3" style={{ gap: "16px" }}>
                        <div
                          className="glass"
                          style={{
                            borderRadius: "26px",
                            padding: "22px",
                            display: "flex",
                            flexDirection: "column",
                            gap: "10px",
                          }}
                        >
                          <span
                            style={{
                              width: "42px",
                              height: "42px",
                              borderRadius: "50%",
                              background: "rgba(168,185,138,.3)",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <svg
                              width="19"
                              height="19"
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
                          <div style={{ fontSize: "13px", color: "#4F5840" }}>
                            سفارش‌های جاری
                          </div>
                          <div style={{ fontSize: "30px", fontWeight: "900" }}>
                            {v.cntActive}
                          </div>
                        </div>
                        <div
                          className="glass"
                          style={{
                            borderRadius: "26px",
                            padding: "22px",
                            display: "flex",
                            flexDirection: "column",
                            gap: "10px",
                          }}
                        >
                          <span
                            style={{
                              width: "42px",
                              height: "42px",
                              borderRadius: "50%",
                              background: "rgba(168,185,138,.3)",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <svg
                              width="19"
                              height="19"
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
                          <div style={{ fontSize: "13px", color: "#4F5840" }}>
                            همه‌ی سفارش‌ها
                          </div>
                          <div style={{ fontSize: "30px", fontWeight: "900" }}>
                            {v.cntAll}
                          </div>
                        </div>
                        <div
                          className="glass"
                          style={{
                            borderRadius: "26px",
                            padding: "22px",
                            display: "flex",
                            flexDirection: "column",
                            gap: "10px",
                          }}
                        >
                          <span
                            style={{
                              width: "42px",
                              height: "42px",
                              borderRadius: "50%",
                              background: "rgba(168,185,138,.3)",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <svg
                              width="19"
                              height="19"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="#6B7656"
                              strokeWidth="1.6"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <path d="M12 21s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z" />
                              <circle cx="12" cy="9" r="2.5" />
                            </svg>
                          </span>
                          <div style={{ fontSize: "13px", color: "#4F5840" }}>
                            نشانی‌های ذخیره‌شده
                          </div>
                          <div style={{ fontSize: "30px", fontWeight: "900" }}>
                            {v.cntAddr}
                          </div>
                        </div>
                      </div>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                        }}
                      >
                        <h3
                          style={{
                            margin: "0",
                            fontSize: "20px",
                            fontWeight: "900",
                          }}
                        >
                          سفارش‌های اخیر
                        </h3>
                        <button
                          onClick={v.goOrders}
                          style={{
                            border: "0",
                            background: "transparent",
                            cursor: "pointer",
                            font: "700 14px Vazirmatn, sans-serif",
                            color: "#2B3122",
                            borderBottom: "1px solid #B99756",
                            padding: "0 0 2px",
                          }}
                        >
                          همه‌ی سفارش‌ها
                        </button>
                      </div>
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "10px",
                          overflowX: "auto",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "10px",
                            minWidth: "0",
                          }}
                        >
                          {v.ordersEmpty}
                          {(v.recent ?? []).map((o: any, i: number) => (
                            <Fragment key={o?.key ?? i}>
                              <Link
                                className="row orow"
                                href={o.href}
                                style={{
                                  display: "grid",
                                  gap: "16px",
                                  alignItems: "center",
                                  padding: "18px 20px",
                                  borderRadius: "22px",
                                  border: "1px solid rgba(185,151,86,.25)",
                                  background: "rgba(255,255,255,.45)",
                                }}
                              >
                                <div style={{ minWidth: "0" }}>
                                  <div
                                    dir="ltr"
                                    style={{
                                      font: "700 15px Montserrat, sans-serif",
                                      textAlign: "right",
                                    }}
                                  >
                                    {o.no}
                                  </div>
                                  <div
                                    style={{
                                      fontSize: "13px",
                                      color: "#6B7656",
                                    }}
                                  >
                                    {o.date}
                                  </div>
                                </div>
                                <div
                                  style={{ fontSize: "14px", color: "#4F5840" }}
                                >
                                  {o.items}
                                </div>
                                <span style={css(o.chip)}>{o.st}</span>
                                <span
                                  className="odet"
                                  style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "6px",
                                    fontSize: "13px",
                                    fontWeight: "700",
                                    whiteSpace: "nowrap",
                                  }}
                                >
                                  جزئیات
                                  <svg
                                    width="15"
                                    height="15"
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
                                </span>
                              </Link>
                            </Fragment>
                          ))}
                        </div>
                      </div>
                    </div>
                  </>
                ) : null}
                {v.t1 ? (
                  <>
                    <div
                      className="vfade"
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "18px",
                      }}
                    >
                      <h2
                        style={{
                          margin: "0",
                          fontSize: "26px",
                          fontWeight: "900",
                        }}
                      >
                        سفارش‌های من
                      </h2>
                      <div
                        style={{
                          display: "flex",
                          gap: "8px",
                          flexWrap: "wrap",
                        }}
                      >
                        {(v.filters ?? []).map((f: any) => (
                          <button
                            key={f.key}
                            type="button"
                            aria-pressed={f.sel}
                            onClick={f.pick}
                            style={
                              f.sel
                                ? {
                                    padding: "9px 16px",
                                    borderRadius: "999px",
                                    fontSize: "13px",
                                    fontWeight: "700",
                                    background: "#2B3122",
                                    color: "#F8F7F1",
                                    border: "0",
                                    cursor: "pointer",
                                    fontFamily: "inherit",
                                  }
                                : {
                                    padding: "9px 16px",
                                    borderRadius: "999px",
                                    fontSize: "13px",
                                    fontWeight: "700",
                                    background: "rgba(255,255,255,.6)",
                                    border: "1px solid rgba(185,151,86,.4)",
                                    cursor: "pointer",
                                    fontFamily: "inherit",
                                  }
                            }
                          >
                            {f.fa}
                          </button>
                        ))}
                      </div>
                      <div style={{ overflowX: "auto" }}>
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "10px",
                            minWidth: "0",
                          }}
                        >
                          {v.shownEmpty}
                          {(v.shown ?? []).map((o: any, i: number) => (
                            <Fragment key={o?.key ?? i}>
                              <Link
                                className="row orow"
                                href={o.href}
                                style={{
                                  display: "grid",
                                  gap: "16px",
                                  alignItems: "center",
                                  padding: "18px 20px",
                                  borderRadius: "22px",
                                  border: "1px solid rgba(185,151,86,.25)",
                                  background: "rgba(255,255,255,.45)",
                                }}
                              >
                                <div style={{ minWidth: "0" }}>
                                  <div
                                    dir="ltr"
                                    style={{
                                      font: "700 15px Montserrat, sans-serif",
                                      textAlign: "right",
                                    }}
                                  >
                                    {o.no}
                                  </div>
                                  <div
                                    style={{
                                      fontSize: "13px",
                                      color: "#6B7656",
                                    }}
                                  >
                                    {o.date}
                                  </div>
                                </div>
                                <div
                                  style={{ fontSize: "14px", color: "#4F5840" }}
                                >
                                  {o.items}
                                </div>
                                <span style={css(o.chip)}>{o.st}</span>
                                <span
                                  className="odet"
                                  style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "6px",
                                    fontSize: "13px",
                                    fontWeight: "700",
                                    whiteSpace: "nowrap",
                                  }}
                                >
                                  جزئیات
                                  <svg
                                    width="15"
                                    height="15"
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
                                </span>
                              </Link>
                            </Fragment>
                          ))}
                        </div>
                      </div>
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
                      }}
                    >
                      <h2
                        style={{
                          margin: "0",
                          fontSize: "26px",
                          fontWeight: "900",
                        }}
                      >
                        نشانی‌ها
                      </h2>
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns:
                            "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
                          gap: "14px",
                        }}
                      >
                        {(v.addresses ?? []).map((a: any) => (
                          <div
                            key={a.id}
                            className="glass"
                            style={{
                              borderRadius: "26px",
                              padding: "24px",
                              display: "flex",
                              flexDirection: "column",
                              gap: "10px",
                            }}
                          >
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                              }}
                            >
                              <span
                                style={{
                                  display: "flex",
                                  gap: "10px",
                                  alignItems: "center",
                                  fontWeight: "800",
                                  fontSize: "17px",
                                }}
                              >
                                <svg
                                  width="19"
                                  height="19"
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
                                {a.label}
                              </span>
                              <button
                                className="icb"
                                type="button"
                                aria-label={`حذف نشانی ${a.label}`}
                                onClick={a.remove}
                                style={{
                                  width: "44px",
                                  height: "44px",
                                  border: "0",
                                  borderRadius: "50%",
                                  background: "transparent",
                                  cursor: "pointer",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                }}
                              >
                                <svg
                                  width="18"
                                  height="18"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="#8A4B2E"
                                  strokeWidth="1.6"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  aria-hidden="true"
                                >
                                  <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />
                                </svg>
                              </button>
                            </div>
                            <div
                              style={{
                                fontSize: "14px",
                                lineHeight: "2",
                                color: "#4F5840",
                              }}
                            >
                              {a.city}، {a.line}
                              <br />
                              کد پستی: <span dir="ltr">{a.postal}</span> ·
                              گیرنده: {a.name}
                            </div>
                          </div>
                        ))}
                        <button
                          className="opt"
                          type="button"
                          onClick={v.addNew}
                          style={{
                            minHeight: "150px",
                            borderRadius: "26px",
                            border: "1.5px dashed rgba(185,151,86,.7)",
                            background: "transparent",
                            cursor: "pointer",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: "10px",
                            font: "700 15px Vazirmatn, sans-serif",
                            color: "#2B3122",
                          }}
                        >
                          <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#8A6E35"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M12 5v14M5 12h14" />
                          </svg>
                          افزودن نشانی جدید
                        </button>
                      </div>
                      {v.addForm}
                    </div>
                  </>
                ) : null}
                {v.t3 ? (
                  <>
                    <div
                      className="vfade glass"
                      style={{
                        borderRadius: "32px",
                        padding: "clamp(22px, 3vw, 34px)",
                        display: "flex",
                        flexDirection: "column",
                        gap: "20px",
                      }}
                    >
                      <h2
                        style={{
                          margin: "0",
                          fontSize: "26px",
                          fontWeight: "900",
                        }}
                      >
                        اطلاعات حساب
                      </h2>
                      <div className="f2">
                        <label className="lbl">
                          نام
                          <input
                            className="inp"
                            autoComplete="given-name"
                            data-field="نام"
                            defaultValue={v.firstName}
                          />
                        </label>
                        <label className="lbl">
                          نام خانوادگی
                          <input
                            className="inp"
                            autoComplete="family-name"
                            data-field="نام خانوادگی"
                            defaultValue={v.lastName}
                          />
                        </label>
                        <label className="lbl">
                          شماره موبایل
                          <input
                            className="inp"
                            dir="ltr"
                            value={v.mobile}
                            readOnly
                            disabled
                            style={{ textAlign: "right", opacity: ".7" }}
                            data-field="شماره موبایل"
                          />
                        </label>
                      </div>
                      {v.profileMsg ? (
                        <p
                          role="status"
                          style={{
                            margin: "0",
                            fontSize: "14px",
                            color: "#4F5840",
                          }}
                        >
                          {v.profileMsg}
                        </p>
                      ) : null}
                      <button
                        className="gbtn"
                        type="button"
                        disabled={v.saving}
                        onClick={v.saveProfile}
                        style={{
                          alignSelf: "flex-start",
                          minHeight: "56px",
                          padding: "0 34px",
                          border: "0",
                          borderRadius: "999px",
                          background: "#2B3122",
                          color: "#F8F7F1",
                          font: "800 15px Vazirmatn, sans-serif",
                          cursor: "pointer",
                        }}
                      >
                        ذخیره‌ی تغییرات
                      </button>
                    </div>
                  </>
                ) : null}
              </div>
            </div>
          </div>
        </section>
        <SiteFooter />
      </div>
    </>
  );
}
