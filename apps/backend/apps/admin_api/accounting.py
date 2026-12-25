from rest_framework.response import Response
from rest_framework.views import APIView

from apps.accounting import services as accounting_services

from .permissions import require_section


class AdminMonthlyProfitReportView(APIView):
    """گزارش ماهانه‌ی سود تومانی، سینک با سفارش‌های واقعی و بهای تمام‌شده‌ی
    ثبت‌شده روی اقلام. PESTIRO بخش دلاری (کیف دلاری، تسویه‌ی دلاری) ندارد."""

    permission_classes = [require_section("orders")]

    def get(self, request):
        rows = accounting_services.monthly_profit_report()
        return Response(
            {
                "months": [
                    {
                        "year": row["year"],
                        "month": row["month"],
                        "monthLabel": row["month_label"],
                        "revenueToman": row["revenue_toman"],
                        "costToman": row["cost_toman"],
                        "profitToman": row["profit_toman"],
                        "marginPercent": row["margin_percent"],
                        "orderCount": row["order_count"],
                    }
                    for row in rows
                ]
            }
        )
