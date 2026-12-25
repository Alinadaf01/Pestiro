"""PESTIRO — سوالات پیش‌فرض فروشگاه قبلی (لپ‌تاپ) را که نسخه‌ی قدیمی 0011
در دیتابیس‌های موجود درج کرده بود پاک می‌کند. سوالی که مدیر خودش نوشته دست نمی‌خورد."""

from django.db import migrations

LEGACY_QUESTIONS = [
    'پرداخت سفارش چه روش\u200cهایی دارد؟',
    'ارسال چقدر طول می\u200cکشد و هزینه\u200cاش چقدر است؟',
    'گارانتی محصولات چطور است؟',
    'شرایط مرجوعی چیست؟',
    'پرداخت آنلاین در «بله» چطور انجام می\u200cشود؟',
    'اگر پرداخت آنلاین انجام نشد چه کنم؟',
    'بعد از واریز به حساب چه کار کنم؟',
    'سفارشم را چطور پیگیری کنم؟',
    'از کجا مطمئن شوم کالا اصل است؟',
    'اگر دستگاه هنگام تحویل ایراد داشت چه کنم؟',
    'فاکتور رسمی صادر می\u200cکنید؟',
    'برای انتخاب دستگاه مناسب مشاوره می\u200cدهید؟',
]


def forwards(apps, schema_editor):
    apps.get_model("content", "FaqItem").objects.filter(question__in=LEGACY_QUESTIONS).delete()


class Migration(migrations.Migration):
    dependencies = [("content", "0012_faq_category")]

    operations = [migrations.RunPython(forwards, migrations.RunPython.noop)]
