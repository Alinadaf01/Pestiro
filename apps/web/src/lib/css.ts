import {
  createElement,
  Fragment,
  type CSSProperties,
  type ReactNode,
} from "react";

/** Turns a CSS declaration string (as the design files build them in
 * renderVals) into a React style object. */
export function css(
  input: string | CSSProperties | null | undefined,
): CSSProperties {
  if (!input) return {};
  if (typeof input !== "string") return input;
  const out: Record<string, string> = {};
  let depth = 0;
  let cur = "";
  const decls: string[] = [];
  for (const ch of input) {
    if (ch === "(") depth++;
    if (ch === ")") depth--;
    if (ch === ";" && depth === 0) {
      decls.push(cur);
      cur = "";
    } else cur += ch;
  }
  decls.push(cur);
  for (const d of decls) {
    const i = d.indexOf(":");
    if (i < 0) continue;
    const prop = d.slice(0, i).trim();
    const value = d.slice(i + 1).trim();
    if (!prop) continue;
    const key = prop.startsWith("--")
      ? prop
      : prop
          .toLowerCase()
          .replace(/^-webkit-/, "Webkit-")
          .replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());
    out[key] = value;
  }
  return out as CSSProperties;
}

export const fa = (n: number | string) =>
  String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]!);

/** ۱۲٬۳۴۵ — تومان با جداکننده‌ی فارسی. */
export const toman = (n: number) =>
  fa(n.toLocaleString("en-US")).replace(/,/g, "٬");

/** جای خالی طرح (`.phx`): اگر صفحه مقدار واقعی را در `slots[label]` داده باشد
 * همان نمایش داده می‌شود، وگرنه برچسب خط‌چین طلایی (HANDOFF §۶). */
export function slot(
  slots: Record<string, unknown> | null | undefined,
  label: string,
): ReactNode {
  const value = slots?.[label];
  if (value === null || value === undefined || value === "") {
    return createElement("span", { className: "phx" }, label);
  }
  return value as ReactNode;
}

/** Renders design copy where `[...]` marks text the client still has to supply, as gold dashed placeholders. */
export function richPh(text: string): ReactNode {
  const parts = text.split(/(\[[^\]]+\])/g).filter(Boolean);
  if (parts.length === 1 && !parts[0]!.startsWith("[")) return text;
  return parts.map((p, i) =>
    p.startsWith("[")
      ? createElement("span", { key: i, className: "phx" }, p.slice(1, -1))
      : createElement(Fragment, { key: i }, p),
  );
}
