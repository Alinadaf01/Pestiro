import type { CSSProperties, ReactNode } from "react";
import { ORDER_STEPS } from "./OrderSteps";

const li: CSSProperties = {
  position: "relative",
  display: "flex",
  gap: 18,
  paddingBottom: 26,
};
const dot: CSSProperties = {
  position: "relative",
  width: 36,
  height: 36,
  flex: "0 0 auto",
  borderRadius: "50%",
  border: "1px solid #B99756",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};
const check = (
  <svg
    width="15"
    height="15"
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
);

/** The vertical timeline of TrackOrder.dc.html: done steps dark with a check, the current one a pulsing gold dot. */
export function TrackTimeline({
  current,
  notes,
}: {
  current: number;
  notes: (ReactNode | null)[];
}) {
  return (
    <ol style={{ margin: 0, padding: 0, listStyle: "none" }}>
      {ORDER_STEPS.map((label, i) => {
        const done = i < current;
        const cur = i === current;
        return (
          <li key={label} style={li} aria-current={cur ? "step" : undefined}>
            {i < ORDER_STEPS.length - 1 ? (
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  right: 17,
                  top: 38,
                  bottom: -6,
                  width: 2,
                  background: done ? "#B99756" : "rgba(185,151,86,.3)",
                }}
              />
            ) : null}
            <span
              className={cur ? "pulse" : undefined}
              style={{
                ...dot,
                background: done
                  ? "#2B3122"
                  : cur
                    ? "#D9BD80"
                    : "rgba(255,255,255,.8)",
              }}
            >
              {done ? check : null}
            </span>
            <div style={{ paddingTop: 4 }}>
              <div
                style={{
                  fontWeight: done || cur ? 800 : 500,
                  fontSize: 16,
                  color: done || cur ? "#2B3122" : "#6B7656",
                }}
              >
                {label}
              </div>
              <div style={{ fontSize: 13, color: "#6B7656", marginTop: 2 }}>
                {notes[i] ??
                  (done ? "انجام شد" : cur ? "در جریان" : "در انتظار")}
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
