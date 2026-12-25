from django.apps import apps as global_apps
from django.contrib.auth.management import create_permissions
from django.db import migrations

from apps.admin_api.sections import codename

# PESTIRO — بخش «همکاری عمده» جای «لیبل دستگاه» پستیرو را گرفت.
_GRANTS = {
    "مدیر کل": ["wholesale.view", "wholesale.edit"],
    "مدیر سفارشات": ["wholesale.view", "wholesale.edit"],
}


def grant(apps, schema_editor):
    create_permissions(global_apps.get_app_config("admin_api"), verbosity=0)
    Group = apps.get_model("auth", "Group")
    Permission = apps.get_model("auth", "Permission")
    for group_name, entries in _GRANTS.items():
        group = Group.objects.filter(name=group_name).first()
        if not group:
            continue
        codenames = [codename(*entry.split(".")) for entry in entries]
        group.permissions.add(*Permission.objects.filter(content_type__app_label="admin_api", codename__in=codenames))


class Migration(migrations.Migration):
    dependencies = [("admin_api", "0005_alter_adminrole_options")]
    operations = [migrations.RunPython(grant, migrations.RunPython.noop)]
