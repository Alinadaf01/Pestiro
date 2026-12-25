from django.db import migrations

# PESTIRO — روش‌های ارسال نمونه‌ی آربایت (ارسال فوری تهران، تحویل حضوری) کنار
# می‌روند. «پست پیشتاز» و «تیپاکس» فقط نمونه‌اند (HANDOFF §۶): هزینه و زمان
# خالی می‌مانند تا مدیر از پنل (تنظیمات › روش‌های ارسال) پر کند؛ فروشگاه تا
# آن موقع برچسب جای خالی نشان می‌دهد.
_OLD = ["ارسال فوری تهران", "تحویل حضوری"]
_NEW = [("پست پیشتاز", 0), ("تیپاکس", 1)]


def forwards(apps, schema_editor):
    ShippingMethod = apps.get_model("settings", "ShippingMethod")
    ShippingMethod.objects.filter(name__in=_OLD).delete()
    for name, order in _NEW:
        ShippingMethod.objects.update_or_create(
            name=name, defaults={"cost": 0, "free_above": None, "estimated_days": "", "is_active": True, "order": order}
        )


class Migration(migrations.Migration):
    dependencies = [("settings", "0010_remove_sitesettings_address_sitesettings_addresses")]
    operations = [migrations.RunPython(forwards, migrations.RunPython.noop)]
