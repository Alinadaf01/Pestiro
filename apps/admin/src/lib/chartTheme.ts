import "chart.js/auto";

export const CHART_COLORS = {
  brand: "#B99756",
  brandFill: "rgba(185, 151, 86, 0.18)",
  success: "#6B7656",
  successFill: "rgba(168, 185, 138, 0.55)",
  warning: "#A9791C",
  danger: "#B0472F",
  grid: "rgba(43, 49, 34, 0.08)",
  text: "#6B7656",
};

// Deliberately untyped (not `ChartOptions<T>`) — Chart.js's per-type option
// generics don't structurally unify across "bar" | "line" | "pie" (the
// TooltipModel "this" parameter varies per type), so a shared, explicitly
// typed base can't be spread into any single chart's options prop. A plain
// inferred object type satisfies each call site's specific ChartOptions<T>.
export const baseChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  animation: { duration: 800, easing: "easeOutQuart" },
  plugins: {
    legend: {
      rtl: true,
      labels: { color: CHART_COLORS.text, boxWidth: 10, boxHeight: 10 },
    },
    tooltip: {
      rtl: true,
      backgroundColor: "#2B3122",
      borderColor: "rgba(185,151,86,0.4)",
      borderWidth: 1,
      titleColor: "#F8F7F1",
      bodyColor: "#DCD8C8",
      padding: 10,
    },
  },
} as const;
