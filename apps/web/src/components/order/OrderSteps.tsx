import type { CSSProperties } from "react";

export const ORDER_STEPS = [
  "ثبت سفارش",
  "پرداخت",
  "آماده‌سازی و بسته‌بندی",
  "تحویل به پست",
  "تحویل به شما",
];

/** مرحله‌ی جاری سفارش (۰ تا ۵)؛ ۵ یعنی همه انجام شده. */
export function stepIndex(status: string): number {
  switch (status) {
    case "AWAITING_PAYMENT":
    case "PAYMENT_REVIEW":
    case "PARTIALLY_PAID":
      return 1;
    case "PAID":
    case "CONFIRMED":
    case "PROCESSING":
    case "READY_TO_SHIP":
      return 2;
    case "SHIPPED":
      return 3;
    case "DELIVERED":
      return 5;
    default:
      return 1;
  }
}

const li: CSSProperties = {
  position: "relative",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: 10,
  textAlign: "center",
  flex: "1 1 0",
  minWidth: 0,
};
const dotBase: CSSProperties = {
  position: "relative",
  zIndex: 1,
  width: 30,
  height: 30,
  borderRadius: "50%",
  border: "1px solid #B99756",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

/** همان تایم‌لاین افقی OrderStatus.dc.html (در موبایل عمودی، با کلاس .otl). */
export function OrderSteps({ current }: { current: number }) {
  return (
    <ol
      className="otl"
      style={{
        position: "relative",
        margin: 0,
        padding: 0,
        listStyle: "none",
        display: "flex",
        gap: 8,
        minWidth: 520,
      }}
    >
      {ORDER_STEPS.map((label, i) => {
        const done = i < current;
        const now = i === current;
        return (
          <li key={label} style={li} aria-current={now ? "step" : undefined}>
            {done ? (
              <span style={{ ...dotBase, background: "#2B3122" }}>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#D9BD80"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m5 12.5 4.5 4.5L19 7.5" />
                </svg>
              </span>
            ) : now ? (
              <span
                className="pulse"
                style={{ ...dotBase, background: "#D9BD80" }}
              />
            ) : (
              <span
                style={{ ...dotBase, background: "rgba(255,255,255,.7)" }}
              />
            )}
            <span
              style={{
                fontSize: 13,
                fontWeight: done || now ? 800 : 500,
                color: done || now ? "#2B3122" : "#6B7656",
                lineHeight: 1.6,
              }}
            >
              {label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
