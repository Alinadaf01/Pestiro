"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { Address, Order, Profile } from "@pestiro/contracts";
import { AccountView } from "@/views/AccountView";
import {
  deleteAddress,
  fetchAccountOrders,
  fetchProfile,
  updateProfile,
} from "@/lib/account-api";
import { createAddress, fetchAddresses } from "@/lib/checkout-api";
import { field, MOBILE_RE, normalizeMobile, toEnDigits } from "@/lib/forms";
import { PROVINCES } from "@/lib/provinces";
import { fa } from "@/lib/css";
import { formatJalaliLong } from "@/lib/jalali";

const ACTIVE = new Set([
  "AWAITING_PAYMENT",
  "PAYMENT_REVIEW",
  "PARTIALLY_PAID",
  "PAID",
  "CONFIRMED",
  "PROCESSING",
  "READY_TO_SHIP",
  "SHIPPED",
]);
const STATUS_FA: Record<string, string> = {
  AWAITING_PAYMENT: "در انتظار پرداخت",
  PAYMENT_REVIEW: "بررسی پرداخت",
  PARTIALLY_PAID: "پرداخت ناقص",
  PAID: "پرداخت‌شده",
  CONFIRMED: "تأییدشده",
  PROCESSING: "در حال آماده‌سازی",
  READY_TO_SHIP: "آماده‌ی ارسال",
  SHIPPED: "تحویل به پست",
  DELIVERED: "تحویل شده",
  CANCELLED: "لغو شده",
  RETURNED: "مرجوع شده",
};
const FILTERS = ["همه", "جاری", "تحویل‌شده", "لغوشده"];

const tb = (on: boolean) =>
  "display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:48px;padding:0 16px;border:0;border-radius:16px;cursor:pointer;text-align:right;font:700 15px Vazirmatn,sans-serif;" +
  (on
    ? "background:#2B3122;color:#F8F7F1"
    : "background:transparent;color:#2B3122");
const bd = (on: boolean, n: string) =>
  n
    ? "min-width:24px;height:24px;padding:0 6px;box-sizing:border-box;border-radius:999px;font-size:12px;display:flex;align-items:center;justify-content:center;" +
      (on
        ? "background:#D9BD80;color:#1F2418"
        : "background:rgba(168,185,138,.35);color:#2B3122")
    : "display:none";
const chip = (k: number) =>
  "padding:7px 14px;border-radius:999px;font-size:12px;font-weight:700;white-space:nowrap;" +
  (k === 0
    ? "background:rgba(217,189,128,.35);color:#5E4A20"
    : k === 1
      ? "background:rgba(168,185,138,.35);color:#3D4630"
      : "background:#EFEBDF;color:#4F5840");

const maskMobile = (m: string) =>
  m.length === 11 ? `${m.slice(0, 4)} ••• ${m.slice(7)}` : m;
const empty = (text: string) => (
  <p style={{ margin: 0, padding: "18px 6px", color: "#6B7656", fontSize: 14 }}>
    {text}
  </p>
);

export function AccountPage({ initialTab }: { initialTab: number }) {
  const router = useRouter();
  const root = useRef<HTMLDivElement>(null);
  const [t, setT] = useState(initialTab);
  const [filter, setFilter] = useState(0);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [adding, setAdding] = useState(false);
  const [addrError, setAddrError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [profileMsg, setProfileMsg] = useState<string | null>(null);

  const loadAddresses = useCallback(
    () => fetchAddresses().then(setAddresses),
    [],
  );
  useEffect(() => {
    void fetchProfile().then((p) => {
      if (!p) router.replace("/login?next=/account");
      else setProfile(p);
    });
    void fetchAccountOrders().then((r) => setOrders(r.orders));
    void loadAddresses();
  }, [router, loadAddresses]);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" }).catch(() => undefined);
    // A full load, so the server-rendered header and cart forget the session too.
    window.location.assign("/");
  }

  async function saveProfile() {
    setSaving(true);
    setProfileMsg(null);
    const p = await updateProfile({
      firstName: field(root.current, "نام"),
      lastName: field(root.current, "نام خانوادگی"),
    });
    setSaving(false);
    if (p) {
      setProfile(p);
      setProfileMsg("تغییرات ذخیره شد.");
    } else setProfileMsg("ذخیره انجام نشد؛ دوباره تلاش کنید.");
  }

  async function saveAddress() {
    const input = {
      recipientName: field(root.current, "نام و نام خانوادگی گیرنده"),
      mobile: normalizeMobile(field(root.current, "موبایل گیرنده")),
      province: field(root.current, "استان"),
      city: field(root.current, "شهر"),
      addressLine: field(root.current, "نشانی کامل"),
      postalCode: toEnDigits(field(root.current, "کد پستی")) || undefined,
    };
    if (
      !input.recipientName ||
      !input.province ||
      !input.city ||
      !input.addressLine
    )
      return setAddrError("نام گیرنده، استان، شهر و نشانی کامل را وارد کنید.");
    if (!MOBILE_RE.test(input.mobile))
      return setAddrError("موبایل گیرنده را به شکل ۰۹xxxxxxxxx وارد کنید.");
    if (input.postalCode && !/^\d{10}$/.test(input.postalCode))
      return setAddrError("کد پستی ۱۰ رقم است.");
    const created = await createAddress(input);
    if (!created)
      return setAddrError("ثبت نشانی انجام نشد؛ اطلاعات را بررسی کنید.");
    setAdding(false);
    setAddrError(null);
    await loadAddresses();
  }

  const name = [profile?.firstName, profile?.lastName]
    .filter(Boolean)
    .join(" ");
  const activeOrders = orders.filter((o) => ACTIVE.has(o.status));
  const shown = orders.filter((o) =>
    filter === 0
      ? true
      : filter === 1
        ? ACTIVE.has(o.status)
        : filter === 2
          ? o.status === "DELIVERED"
          : o.status === "CANCELLED",
  );
  const row = (o: Order) => ({
    key: o.orderNumber,
    no: o.orderNumber,
    date: formatJalaliLong(o.createdAt),
    items: o.items
      .map(
        (it) =>
          `${it.productName.replace(/^پسته\s*/, "")}${it.variantLabel ? ` ${it.variantLabel}` : ""} × ${fa(it.quantity)}`,
      )
      .join("، "),
    st: STATUS_FA[o.status] ?? o.status,
    chip: chip(ACTIVE.has(o.status) ? 0 : o.status === "DELIVERED" ? 1 : 2),
    href: `/orders/${encodeURIComponent(o.orderNumber)}`,
  });
  const counts = [
    "",
    orders.length ? fa(orders.length) : "",
    addresses.length ? fa(addresses.length) : "",
    "",
  ];
  const lastActive = activeOrders[0];

  const addForm = adding ? (
    <div
      className="vfade glass"
      style={{
        marginTop: 14,
        borderRadius: 26,
        padding: 24,
        display: "flex",
        flexDirection: "column",
        gap: 16,
      }}
    >
      <div className="f2">
        <label className="lbl">
          نام و نام خانوادگی گیرنده
          <input
            className="inp"
            autoComplete="name"
            data-field="نام و نام خانوادگی گیرنده"
            defaultValue={name}
          />
        </label>
        <label className="lbl">
          موبایل گیرنده
          <input
            className="inp"
            dir="ltr"
            inputMode="tel"
            placeholder="09xx xxx xxxx"
            style={{ textAlign: "right" }}
            data-field="موبایل گیرنده"
            defaultValue={profile?.mobile}
          />
        </label>
        <label className="lbl">
          استان
          <select className="inp" data-field="استان" defaultValue="">
            <option value="" disabled>
              انتخاب استان
            </option>
            {PROVINCES.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </label>
        <label className="lbl">
          شهر
          <input className="inp" data-field="شهر" />
        </label>
        <label className="lbl" style={{ gridColumn: "1 / -1" }}>
          نشانی کامل
          <input
            className="inp"
            placeholder="خیابان، کوچه، پلاک، واحد"
            data-field="نشانی کامل"
          />
        </label>
        <label className="lbl">
          کد پستی
          <input
            className="inp"
            dir="ltr"
            inputMode="numeric"
            placeholder="xxxxxxxxxx"
            style={{ textAlign: "right" }}
            data-field="کد پستی"
          />
        </label>
      </div>
      {addrError ? (
        <p role="alert" className="ferr" style={{ margin: 0 }}>
          {addrError}
        </p>
      ) : null}
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <button
          type="button"
          className="gbtn"
          onClick={() => void saveAddress()}
          style={{
            minHeight: 50,
            padding: "0 28px",
            border: 0,
            borderRadius: 999,
            background: "#2B3122",
            color: "#F8F7F1",
            font: "800 15px Vazirmatn, sans-serif",
            cursor: "pointer",
          }}
        >
          ثبت نشانی
        </button>
        <button
          type="button"
          onClick={() => setAdding(false)}
          style={{
            minHeight: 50,
            padding: "0 24px",
            borderRadius: 999,
            border: "1px solid #B99756",
            background: "transparent",
            font: "700 14px Vazirmatn, sans-serif",
            cursor: "pointer",
          }}
        >
          انصراف
        </button>
      </div>
    </div>
  ) : null;

  const v = {
    tabs: ["داشبورد", "سفارش‌ها", "نشانی‌ها", "اطلاعات حساب"].map((x, i) => ({
      key: x,
      fa: x,
      n: counts[i],
      cur: t === i ? "page" : "false",
      style: tb(t === i),
      badge: bd(t === i, counts[i]!),
      pick: () => setT(i),
    })),
    t0: t === 0,
    t1: t === 1,
    t2: t === 2,
    t3: t === 3,
    goOrders: () => setT(1),
    initial: name ? name.trim()[0] : "P",
    mobile: profile ? maskMobile(profile.mobile) : "",
    firstName: profile?.firstName ?? "",
    lastName: profile?.lastName ?? "",
    lead: lastActive
      ? `سفارش ${lastActive.orderNumber}: ${STATUS_FA[lastActive.status] ?? ""}.`
      : orders.length
        ? "همه‌ی سفارش‌های شما تکمیل شده‌اند."
        : "هنوز سفارشی ثبت نکرده‌اید.",
    cntActive: fa(activeOrders.length),
    cntAll: fa(orders.length),
    cntAddr: fa(addresses.length),
    recent: orders.slice(0, 3).map(row),
    ordersEmpty: orders.length ? null : empty("هنوز سفارشی ثبت نشده است."),
    filters: FILTERS.map((x, i) => ({
      key: x,
      fa: x,
      sel: filter === i,
      pick: () => setFilter(i),
    })),
    shown: shown.map(row),
    shownEmpty: shown.length ? null : empty("سفارشی در این دسته نیست."),
    addresses: addresses.map((a) => ({
      id: a.id,
      label: a.isDefault ? "نشانی پیش‌فرض" : "نشانی",
      city: a.city,
      line: a.addressLine,
      postal: a.postalCode ?? "—",
      name: a.recipientName,
      remove: () => void deleteAddress(a.id).then(loadAddresses),
    })),
    addNew: () => {
      setAdding(true);
      setAddrError(null);
    },
    addForm,
    logout: () => void logout(),
    saveProfile: () => void saveProfile(),
    saving,
    profileMsg,
    slots: { "نام کاربر": name || "کاربر PESTIRO" },
  };
  return (
    <div ref={root}>
      <AccountView key={profile ? "p" : "loading"} v={v} />
    </div>
  );
}
