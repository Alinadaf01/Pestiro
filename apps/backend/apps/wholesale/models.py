"""همکاری عمده (HANDOFF §۵.۲) — درخواست فروشگاه‌ها و پخش‌کننده‌ها از صفحه‌ی
/wholesale. قیمت عمده هیچ‌جا عمومی نمی‌شود؛ تیم فروش در پنل پیگیری می‌کند."""

from django.db import models

WHOLESALE_STATUS_CHOICES = [
    ("NEW", "تازه"),
    ("CONTACTED", "تماس گرفته شد"),
    ("NEGOTIATING", "در حال مذاکره"),
    ("CLOSED", "بسته شد"),
    ("REJECTED", "رد شد"),
]


class WholesaleRequest(models.Model):
    full_name = models.CharField(max_length=150)
    business_name = models.CharField(max_length=200)
    phone = models.CharField(max_length=20)
    city = models.CharField(max_length=100)
    volume_range = models.CharField(max_length=100)
    notes = models.TextField(blank=True)
    status = models.CharField(max_length=15, choices=WHOLESALE_STATUS_CHOICES, default="NEW")
    admin_note = models.TextField(blank=True)
    ip_address = models.GenericIPAddressField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "درخواست همکاری عمده"
        verbose_name_plural = "درخواست‌های همکاری عمده"

    def __str__(self):
        return f"{self.business_name} — {self.full_name}"
