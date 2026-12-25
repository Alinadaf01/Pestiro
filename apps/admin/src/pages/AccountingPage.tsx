import { useQuery } from "@tanstack/react-query";
import { Bar } from "react-chartjs-2";
import { PageHeader } from "@/components/ui/PageHeader";
import {
  ReportSection,
  StatGrid,
  ReportLoading,
  ReportError,
} from "@/pages/reports/ReportSection";
import { getMonthlyProfitReport } from "@/lib/api";
import { CHART_COLORS, baseChartOptions } from "@/lib/chartTheme";
import { formatPrice } from "@/lib/formatters";

/** درخواست مدیر (اصلاح حسابداری) — سود تومانی فقط برای کالای همکار/داخلی؛
 * کالای دلاری (دبی) اصلاً اینجا ظاهر نمی‌شود، چون cost آن خالی می‌ماند. */
function MonthlyTomanProfitSection() {
  const { data, isPending, isError, refetch } = useQuery({
    queryKey: ["accounting-monthly-report"],
    queryFn: getMonthlyProfitReport,
  });

  const totalRevenue =
    data?.months.reduce((sum, m) => sum + m.revenueToman, 0) ?? 0;
  const totalProfit =
    data?.months.reduce((sum, m) => sum + m.profitToman, 0) ?? 0;
  const avgMargin =
    data && data.months.length > 0
      ? data.months.reduce((sum, m) => sum + m.marginPercent, 0) /
        data.months.length
      : 0;

  return (
    <ReportSection
      title="سود تومانی ماهانه (کالای همکار داخلی)"
      description="فقط کالاهایی که خرید و فروششان تومانی است — سود دلاری کالای دبی اینجا وارد نمی‌شود، در بخش جدا پایین‌تر است."
    >
      {isPending ? (
        <ReportLoading />
      ) : isError ? (
        <ReportError onRetry={() => refetch()} />
      ) : data!.months.length === 0 ? (
        <p className="m-0 text-sm text-slate-500">
          هنوز برای هیچ قلم تومانی بهای تمام‌شده ثبت نشده — از صفحه‌ی هر سفارش،
          بخش «بهای تمام‌شده» را پر کنید تا این گزارش ساخته شود.
        </p>
      ) : (
        <>
          <StatGrid
            stats={[
              { label: "جمع درآمد", value: formatPrice(totalRevenue) },
              {
                label: "جمع سود تومانی",
                value: formatPrice(totalProfit),
                tone: totalProfit >= 0 ? "success" : "danger",
              },
              { label: "میانگین حاشیه سود", value: `${avgMargin.toFixed(1)}٪` },
            ]}
          />
          <div className="h-64">
            <Bar
              data={{
                labels: [...data!.months].reverse().map((m) => m.monthLabel),
                datasets: [
                  {
                    label: "سود (تومان)",
                    data: [...data!.months].reverse().map((m) => m.profitToman),
                    backgroundColor: CHART_COLORS.brandFill,
                    borderColor: CHART_COLORS.brand,
                    borderWidth: 1.5,
                    borderRadius: 6,
                  },
                ],
              }}
              options={{
                ...baseChartOptions,
                plugins: {
                  ...baseChartOptions.plugins,
                  legend: { display: false },
                },
                scales: {
                  x: {
                    grid: { display: false },
                    ticks: { color: CHART_COLORS.text },
                  },
                  y: {
                    grid: { color: CHART_COLORS.grid },
                    ticks: { color: CHART_COLORS.text },
                  },
                },
              }}
            />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[40rem] text-start text-sm">
              <thead>
                <tr className="border-b border-white/[0.06] text-[11px] text-slate-500">
                  <th className="px-3 py-2 font-medium">ماه</th>
                  <th className="px-3 py-2 font-medium">تعداد سفارش</th>
                  <th className="px-3 py-2 font-medium">درآمد</th>
                  <th className="px-3 py-2 font-medium">بهای تمام‌شده</th>
                  <th className="px-3 py-2 font-medium">سود</th>
                  <th className="px-3 py-2 font-medium">حاشیه سود</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04]">
                {data!.months.map((m) => (
                  <tr key={`${m.year}-${m.month}`}>
                    <td className="px-3 py-2 font-semibold text-white">
                      {m.monthLabel}
                    </td>
                    <td className="px-3 py-2 text-slate-300">
                      {m.orderCount.toLocaleString("fa-IR")}
                    </td>
                    <td className="px-3 py-2 text-slate-300">
                      {formatPrice(m.revenueToman)}
                    </td>
                    <td className="px-3 py-2 text-slate-300">
                      {formatPrice(m.costToman)}
                    </td>
                    <td
                      className={`px-3 py-2 font-bold ${m.profitToman >= 0 ? "text-success" : "text-danger"}`}
                    >
                      {formatPrice(m.profitToman)}
                    </td>
                    <td className="px-3 py-2 text-slate-300">
                      {m.marginPercent}٪
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </ReportSection>
  );
}

/** درخواست مدیر (اصلاح حسابداری) — سود دلاری، کاملاً جدا از سود تومانی
 * بالا؛ به دلار نمایش داده می‌شود، بدون تبدیل به تومان، تا نرخ لحظه‌ی
 * گزارش با نرخ لحظه‌ی فروش قاطی نشود. */
export default function AccountingPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="حسابداری"
        description="سود واقعی هر ماه از روی سفارش‌ها و بهای تمام‌شده‌ای که روی اقلام هر سفارش ثبت می‌کنید."
      />
      <MonthlyTomanProfitSection />
    </div>
  );
}
