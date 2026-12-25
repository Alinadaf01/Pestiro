import type { ReactNode } from "react";

/** HANDOFF §۶ — جای خالی: برچسب خط‌چین طلایی. وقتی مقدار از پنل پر شود،
 * خود مقدار جایش می‌نشیند. هیچ داده‌ی ساختگی‌ای جایگزین نمی‌شود. */
export function Placeholder({ children }: { children: ReactNode }) {
  return <span className="phx">{children}</span>;
}

export function Filled({
  value,
  label,
}: {
  value: ReactNode | null | undefined;
  label: string;
}) {
  if (value === null || value === undefined || value === "")
    return <Placeholder>{label}</Placeholder>;
  return <>{value}</>;
}
