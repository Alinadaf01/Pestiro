"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type ClipboardEvent,
  type KeyboardEvent,
} from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { normalizeDigits } from "@pestiro/contracts";
import { LoginView } from "@/views/LoginView";
import { cartStore } from "@/lib/stores/cart-store";
import { CART_SESSION_STORAGE_KEY } from "@/lib/cart-api";
import { fa } from "@/lib/css";

const OTP_LENGTH = 4;
const RESEND_FALLBACK = 120;
const LABELS = ["رقم اول کد", "رقم دوم کد", "رقم سوم کد", "رقم چهارم کد"];

const digitsOnly = (s: string) => normalizeDigits(s).replace(/\D/g, "");

/** «0912…»، «912…»، «+98912…» همه به ۱۰ رقمِ بعد از ۰ تبدیل می‌شوند. */
function nationalDigits(raw: string): string {
  let d = digitsOnly(raw);
  if (d.startsWith("0098")) d = d.slice(4);
  else if (d.startsWith("98") && d.length > 10) d = d.slice(2);
  if (d.startsWith("0")) d = d.slice(1);
  return d.slice(0, 10);
}

function safeNext(next: string | null): string | null {
  if (!next || !next.startsWith("/") || next.startsWith("//")) return null;
  return next;
}

export function LoginPage() {
  const router = useRouter();
  const params = useSearchParams();
  const next = safeNext(params.get("next"));

  const [step, setStep] = useState<0 | 1 | 2>(0);
  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [code, setCode] = useState<string[]>(["", "", "", ""]);
  const [otpError, setOtpError] = useState<string | null>(null);
  const [verifying, setVerifying] = useState(false);
  const [left, setLeft] = useState(0);
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const d = nationalDigits(phone);
  const valid = /^9\d{9}$/.test(d);
  const mobile = "0" + d;

  const stopTimer = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
  }, []);
  const startTimer = useCallback(
    (seconds: number) => {
      stopTimer();
      setLeft(seconds);
      timer.current = setInterval(() => {
        setLeft((l) => {
          if (l <= 1) {
            stopTimer();
            return 0;
          }
          return l - 1;
        });
      }, 1000);
    },
    [stopTimer],
  );
  useEffect(() => stopTimer, [stopTimer]);

  async function send() {
    if (!valid) {
      setPhoneError("شماره موبایل را کامل وارد کنید؛ مثلاً ۰۹۱۲ ۳۴۵ ۶۷۸۹.");
      return;
    }
    if (sending) return;
    setSending(true);
    setPhoneError(null);
    try {
      const res = await fetch("/api/auth/otp/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobile }),
      });
      const body = (await res.json().catch(() => ({}))) as {
        data?: { expiresInSeconds?: number };
        message?: string;
      };
      if (!res.ok) {
        setPhoneError(
          body.message ??
            "ارسال کد ناموفق بود. چند لحظه بعد دوباره امتحان کنید.",
        );
        return;
      }
      setCode(["", "", "", ""]);
      setOtpError(null);
      setStep(1);
      startTimer(RESEND_FALLBACK);
      setTimeout(() => refs.current[0]?.focus(), 50);
    } catch {
      setPhoneError("ارتباط با سرور برقرار نشد. اتصال اینترنت را بررسی کنید.");
    } finally {
      setSending(false);
    }
  }

  async function verify(codeStr = code.join("")) {
    if (codeStr.length < OTP_LENGTH || verifying) return;
    setVerifying(true);
    setOtpError(null);
    let cartSessionKey: string | undefined;
    try {
      cartSessionKey =
        window.localStorage.getItem(CART_SESSION_STORAGE_KEY) ?? undefined;
    } catch {
      cartSessionKey = undefined;
    }
    try {
      const res = await fetch("/api/auth/otp/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobile, code: codeStr, cartSessionKey }),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as {
          message?: string;
        };
        setOtpError(body.message ?? "کد واردشده درست نیست.");
        setCode(["", "", "", ""]);
        refs.current[0]?.focus();
        return;
      }
      try {
        window.localStorage.removeItem(CART_SESSION_STORAGE_KEY);
      } catch {
        /* بی‌ضرر */
      }
      stopTimer();
      await cartStore.refresh();
      router.refresh();
      if (next) {
        router.replace(next);
        return;
      }
      setStep(2);
    } catch {
      setOtpError("ارتباط با سرور برقرار نشد.");
    } finally {
      setVerifying(false);
    }
  }

  function fill(from: number, raw: string) {
    const ds = digitsOnly(raw).split("");
    if (ds.length === 0) {
      const nextCode = code.slice();
      nextCode[from] = "";
      setCode(nextCode);
      return;
    }
    const nextCode = code.slice();
    let i = from;
    for (const ch of ds) {
      if (i >= OTP_LENGTH) break;
      nextCode[i++] = ch;
    }
    setCode(nextCode);
    setOtpError(null);
    const joined = nextCode.join("");
    if (joined.length === OTP_LENGTH && !nextCode.includes(""))
      void verify(joined);
    else refs.current[Math.min(i, OTP_LENGTH - 1)]?.focus();
  }

  const mm = `${String(Math.floor(left / 60)).padStart(2, "0")}:${String(left % 60).padStart(2, "0")}`;
  const show =
    d.length >= 10
      ? `0${d.slice(0, 3)} ${d.slice(3, 6)} ${d.slice(6, 10)}`
      : "09xx xxx xxxx";

  const v = {
    s0: step === 0,
    s1: step === 1,
    s2: step === 2,
    phone,
    setPhone: (e: ChangeEvent<HTMLInputElement>) => {
      setPhone(e.target.value);
      setPhoneError(null);
    },
    phoneKey: (e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter") void send();
    },
    phoneError,
    sendDisabled: sending,
    sendLabel: sending ? "در حال ارسال کد…" : "دریافت کد تأیید",
    send: () => void send(),
    edit: () => {
      stopTimer();
      setStep(0);
      setOtpError(null);
    },
    otp: code.map((value, i) => ({
      i,
      label: LABELS[i],
      value,
      ref: (el: HTMLInputElement | null) => {
        refs.current[i] = el;
      },
      onChange: (e: ChangeEvent<HTMLInputElement>) => fill(i, e.target.value),
      onPaste: (e: ClipboardEvent<HTMLInputElement>) => {
        e.preventDefault();
        fill(0, e.clipboardData.getData("text"));
      },
      onKeyDown: (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Backspace" && !code[i] && i > 0) {
          refs.current[i - 1]?.focus();
        }
        if (e.key === "ArrowLeft" && i < OTP_LENGTH - 1)
          refs.current[i + 1]?.focus();
        if (e.key === "ArrowRight" && i > 0) refs.current[i - 1]?.focus();
        if (e.key === "Enter") void verify();
      },
    })),
    otpError,
    verify: () => void verify(),
    verifyDisabled: verifying || code.includes(""),
    verifyLabel: verifying ? "در حال بررسی…" : "ورود به حساب",
    canResend: step === 1 && left === 0,
    resend: () => void send(),
    phoneShow: show,
    timer: fa(mm),
    continueHref: next ?? "/products",
    continueLabel: next === "/checkout" ? "ادامه‌ی خرید" : "مشاهده محصولات",
  };
  return <LoginView v={v} />;
}
