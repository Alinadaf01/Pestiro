/** Shared helpers for the design-generated forms, whose inputs are found by their `data-field` label. */

export function field(root: HTMLElement | null, label: string): string {
  const el = root?.querySelector<
    HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
  >(`[data-field="${label}"]`);
  return el?.value.trim() ?? "";
}

/** Persian and Arabic digits to ASCII, spaces and dashes removed: what the backend's mobile check expects. */
export function toEnDigits(s: string): string {
  return s
    .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
}

export function normalizeMobile(s: string): string {
  return toEnDigits(s)
    .replace(/[\s-]/g, "")
    .replace(/^\+98/, "0")
    .replace(/^98(?=9\d{9}$)/, "0");
}

export const MOBILE_RE = /^09\d{9}$/;

export type PostResult =
  | { ok: true; data: unknown }
  | { ok: false; message: string; fields: Record<string, string> };

/** POST through the BFF proxy and unpack the API envelope's error, if any. */
export async function postJSON(
  path: string,
  body: unknown,
): Promise<PostResult> {
  try {
    const res = await fetch(`/api/proxy/${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const json = (await res.json().catch(() => ({}))) as {
      data?: unknown;
      message?: string;
      fieldErrors?: Record<string, string | string[]>;
    };
    if (res.ok) return { ok: true, data: json.data };
    const fields: Record<string, string> = {};
    for (const [k, v] of Object.entries(json.fieldErrors ?? {}))
      fields[k] = Array.isArray(v) ? String(v[0]) : String(v);
    const message =
      Object.values(fields)[0] ??
      json.message ??
      (res.status === 429
        ? "تعداد درخواست‌ها زیاد است؛ چند دقیقه بعد دوباره تلاش کنید."
        : "ارسال انجام نشد؛ دوباره تلاش کنید.");
    return { ok: false, message, fields };
  } catch {
    return {
      ok: false,
      message: "ارتباط برقرار نشد؛ اتصال اینترنت را بررسی کنید.",
      fields: {},
    };
  }
}
