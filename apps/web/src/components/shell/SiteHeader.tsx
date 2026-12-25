"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCartStore } from "@/lib/stores/cart-store";
import { fa } from "@/lib/css";
import { useSiteInfo } from "./SiteInfoProvider";
import { LogoSlot } from "./Logo";

const NAV = [
  { href: "/", label: "صفحه اصلی" },
  { href: "/products", label: "محصولات" },
  { href: "/about", label: "داستان ما" },
  { href: "/wholesale", label: "همکاری عمده" },
  { href: "/contact", label: "تماس با ما" },
];

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function SiteHeader() {
  const pathname = usePathname() ?? "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const { totalQty } = useCartStore();
  const { isAuthenticated } = useSiteInfo();
  const accountHref = isAuthenticated
    ? "/account"
    : `/login?next=${encodeURIComponent("/account")}`;
  const cartFa = fa(totalQty);

  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <header
      className="hfix"
      style={{
        position: "fixed",
        top: 0,
        right: 0,
        left: 0,
        zIndex: 40,
        padding: "24px 32px 0",
      }}
    >
      <div
        className="hpill"
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          flexWrap: "nowrap",
          padding: "10px 14px 10px 22px",
          borderRadius: 999,
          background: "rgba(255,255,255,.55)",
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
          border: "1px solid rgba(185,151,86,.35)",
          boxShadow: "0 10px 40px -20px rgba(47,53,38,.35)",
        }}
      >
        <Link
          href="/"
          aria-label="PESTIRO، صفحه اصلی"
          style={{ display: "block", flex: "0 0 auto" }}
        >
          <LogoSlot
            className="hlogo"
            label="لوگوی افقی"
            style={{
              width: 140,
              height: 40,
              borderRadius: 10,
              background: "rgba(168,185,138,.25)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 12,
              color: "#4F5840",
            }}
          />
        </Link>
        <nav
          className="hnav"
          aria-label="منوی اصلی"
          style={{
            display: "flex",
            gap: 30,
            flexWrap: "wrap",
            fontSize: 14,
            fontWeight: 500,
            color: "#4F5840",
          }}
        >
          {NAV.map((n) => {
            const on = isActive(pathname, n.href);
            return (
              <Link
                key={n.href}
                href={n.href}
                aria-current={on ? "page" : undefined}
                style={
                  on
                    ? {
                        color: "#2B3122",
                        fontWeight: 700,
                        borderBottom: "1px solid #B99756",
                      }
                    : undefined
                }
              >
                {n.label}
              </Link>
            );
          })}
        </nav>
        <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
          <button
            className="hmenu"
            aria-label="منو"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
            style={{
              width: 44,
              height: 44,
              border: 0,
              borderRadius: "50%",
              background: "transparent",
              cursor: "pointer",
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
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M4 7h16M4 12h16M10 17h10" />
            </svg>
          </button>
          <Link
            className="hic icb"
            href="/products"
            aria-label="جست‌وجو در محصولات"
            style={{
              width: 44,
              height: 44,
              borderRadius: "50%",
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
              stroke="#4F5840"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-4-4" />
            </svg>
          </Link>
          <Link
            className="hic icb"
            href={accountHref}
            aria-label={isAuthenticated ? "حساب کاربری" : "ورود به حساب"}
            style={{
              width: 44,
              height: 44,
              borderRadius: "50%",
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
              stroke="#4F5840"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
            </svg>
          </Link>
          <Link
            href="/cart"
            aria-label={`سبد خرید، ${cartFa} کالا`}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              whiteSpace: "nowrap",
              height: 44,
              padding: "0 16px",
              borderRadius: 999,
              background: "#2B3122",
              color: "#F8F7F1",
              font: "600 13px Vazirmatn, sans-serif",
            }}
          >
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#D9BD80"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8z" />
              <path d="M9 8V6a3 3 0 0 1 6 0v2" />
            </svg>
            سبد
            {totalQty > 0 ? (
              <span
                aria-hidden="true"
                style={{
                  minWidth: 22,
                  height: 22,
                  padding: "0 6px",
                  borderRadius: 999,
                  background: "#D9BD80",
                  color: "#1F2418",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 12,
                  fontWeight: 800,
                }}
              >
                {cartFa}
              </span>
            ) : null}
          </Link>
        </div>
      </div>
      {menuOpen ? (
        <nav
          className="mpanel"
          aria-label="منوی موبایل"
          style={{
            maxWidth: 1280,
            margin: "10px auto 0",
            padding: 10,
            borderRadius: 26,
            background: "rgba(255,255,255,.8)",
            backdropFilter: "blur(18px)",
            WebkitBackdropFilter: "blur(18px)",
            border: "1px solid rgba(185,151,86,.35)",
            boxShadow: "0 20px 40px -24px rgba(47,53,38,.45)",
            display: "flex",
            flexDirection: "column",
            fontSize: 16,
            fontWeight: 600,
          }}
        >
          {NAV.map((n) => (
            <Link key={n.href} className="mlink" href={n.href}>
              {n.label}
            </Link>
          ))}
          <Link className="mlink" href={accountHref}>
            {isAuthenticated ? "حساب کاربری" : "ورود / ثبت‌نام"}
          </Link>
          <Link className="mlink" href="/track-order">
            پیگیری سفارش
          </Link>
        </nav>
      ) : null}
    </header>
  );
}
