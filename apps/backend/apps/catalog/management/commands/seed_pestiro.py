"""PESTIRO — کاتالوگ اولیه را idempotent seed می‌کند: سه رقم پسته با پوست
(اکبری، احمدآقایی، کله‌قوچی) و برای هر کدام سه وزن ۲۵۰/۵۰۰/۱۰۰۰ گرم.

منبع: fixtures/pestiro-catalog.json و fixtures/pestiro-content.json.
قیمت‌ها و موجودی ۱۰۰ «نمونه»ی دمو هستند و مدیر از پنل اصلاحشان می‌کند.
عکس‌ها (fixtures/media) عکس‌های رایگان Unsplash‌اند، نه عکس محصول خود
پستیرو؛ در default_storage کپی می‌شوند تا از /media سرو شوند و مدیر از پنل
عوضشان کند. محتوای قوانین/سوالات/درباره‌ما و تصاویر سایت فقط وقتی خالی‌اند
پر می‌شوند؛ ویرایش مدیر با seed دوباره پاک نمی‌شود.
"""

import json
import os
from pathlib import Path

from django.conf import settings
from django.core.management.base import BaseCommand
from django.db import transaction

from apps.catalog.key_specs import default_key_spec_order
from apps.catalog.models import (
    Brand,
    Category,
    Product,
    ProductImage,
    ProductSpecification,
    ProductVariant,
    SpecificationDefinition,
    SpecificationValue,
)
from apps.content.models import HomepageBlock
from apps.inventory.models import Inventory
from apps.users.models import User

FIXTURE_DIR = Path(settings.BASE_DIR) / "fixtures"
FIXTURE_PATH = FIXTURE_DIR / "pestiro-catalog.json"
CONTENT_PATH = FIXTURE_DIR / "pestiro-content.json"
MEDIA_DIR = FIXTURE_DIR / "media"
MEDIA_PREFIX = "pestiro-seed"
SITE_IMAGE_SLOTS = ["pistachio-cluster", "orchard-hill", "orchard-rows", "nut-macro", "pistachio-pour"]


class Command(BaseCommand):
    help = "کاتالوگ نمونه‌ی پستیرو را از fixtures/pestiro-catalog.json seed می‌کند."

    @transaction.atomic
    def handle(self, *args, **options):
        if not FIXTURE_PATH.exists():
            self.stderr.write(
                self.style.ERROR(
                    f"fixture یافت نشد: {FIXTURE_PATH}\n"
                    "فایل fixtures/pestiro-catalog.json در مخزن نیست."
                )
            )
            return

        data = json.loads(FIXTURE_PATH.read_text(encoding="utf-8"))

        brands_by_slug = self._seed_brands(data["brands"])
        categories_by_slug = self._seed_categories(data["categories"])
        defs_by_key, values_by_key_value = self._seed_specification_definitions(
            data["specificationDefinitions"], categories_by_slug
        )
        products_count, variants_count = self._seed_products(
            data["products"], brands_by_slug, categories_by_slug, defs_by_key, values_by_key_value
        )
        blocks_count = self._seed_homepage_blocks(data["homepageBlocks"], defs_by_key)
        self._seed_superuser()
        self._seed_site_settings_from_env()
        self._seed_site_images()
        if CONTENT_PATH.exists():
            self._seed_content(json.loads(CONTENT_PATH.read_text(encoding="utf-8")))

        self.stdout.write(
            self.style.SUCCESS(
                f"seed_pestiro: {len(brands_by_slug)} برند، {len(categories_by_slug)} دسته، "
                f"{len(defs_by_key)} مشخصه، {products_count} محصول، {variants_count} واریانت، "
                f"{blocks_count} بلوک صفحه اصلی"
            )
        )

    def _seed_brands(self, rows: list[dict]) -> dict[str, Brand]:
        result = {}
        for row in rows:
            brand, _ = Brand.objects.update_or_create(
                slug=row["slug"],
                defaults={
                    "name": row["name"],
                    "logo_url": row["logoUrl"],
                    "description": row["description"],
                    "is_active": row["isActive"],
                },
            )
            result[row["slug"]] = brand
        return result

    def _seed_categories(self, rows: list[dict]) -> dict[str, Category]:
        result = {}
        # First pass without parent (a child might be seeded before its
        # parent exists as a Django row); second pass wires parent up.
        for row in rows:
            cat, _ = Category.objects.update_or_create(
                slug=row["slug"],
                defaults={
                    "name": row["name"],
                    "description": row["description"],
                    "image_main": row["imageMain"],
                    "image_banner": row["imageBanner"],
                    "image_thumbnail": row["imageThumbnail"],
                    "sort_order": row["sortOrder"],
                    "is_active": row["isActive"],
                },
            )
            result[row["slug"]] = cat
        for row in rows:
            if row["parentSlug"]:
                cat = result[row["slug"]]
                cat.parent = result[row["parentSlug"]]
                cat.save(update_fields=["parent"])
        return result

    def _seed_specification_definitions(
        self, rows: list[dict], categories_by_slug: dict[str, Category]
    ) -> tuple[dict[str, SpecificationDefinition], dict[tuple[str, str], SpecificationValue]]:
        defs_by_key = {}
        values_by_key_value = {}
        for row in rows:
            defn, created = SpecificationDefinition.objects.update_or_create(
                key=row["key"],
                defaults={
                    "name_fa": row["nameFa"],
                    "type": row["type"],
                    "unit": row["unit"],
                    "category": categories_by_slug.get(row["categorySlug"]) if row["categorySlug"] else None,
                    "is_required": row["isRequired"],
                    "is_filterable": row["isFilterable"],
                    "is_searchable": row["isSearchable"],
                    "is_variant_axis": row["isVariantAxis"],
                    "sort_order": row["sortOrder"],
                },
            )
            if created:  # AUDIT §۱۲.۴ — ترتیب کلیدی پیش‌فرض؛ انتخاب بعدی ادمین بازنویسی نمی‌شود
                defn.key_spec_order = default_key_spec_order(defn.key, defn.name_fa)
                defn.save(update_fields=["key_spec_order"])
            defs_by_key[row["key"]] = defn
            for v in row["values"]:
                value_obj, _ = SpecificationValue.objects.update_or_create(
                    definition=defn,
                    value=v["value"],
                    defaults={"swatch_hex": v["swatchHex"], "sort_order": v["sortOrder"]},
                )
                values_by_key_value[(row["key"], v["value"])] = value_obj
        return defs_by_key, values_by_key_value

    def _seed_product_specs(
        self,
        spec_rows: list[dict],
        defs_by_key: dict[str, SpecificationDefinition],
        values_by_key_value: dict[tuple[str, str], SpecificationValue],
        *,
        product: Product | None = None,
        variant: ProductVariant | None = None,
    ) -> None:
        for s in spec_rows:
            defn = defs_by_key[s["definitionKey"]]
            value_obj = values_by_key_value.get((s["definitionKey"], s["value"])) if s["value"] else None
            ProductSpecification.objects.update_or_create(
                definition=defn,
                product=product,
                variant=variant,
                defaults={
                    "value": value_obj,
                    "custom_value": s["customValue"],
                    "numeric_value": s["numericValue"],
                },
            )

    def _seed_products(
        self,
        rows: list[dict],
        brands_by_slug: dict[str, Brand],
        categories_by_slug: dict[str, Category],
        defs_by_key: dict[str, SpecificationDefinition],
        values_by_key_value: dict[tuple[str, str], SpecificationValue],
    ) -> tuple[int, int]:
        products_count = 0
        variants_count = 0
        for row in rows:
            product, _ = Product.objects.update_or_create(
                slug=row["slug"],
                defaults={
                    "name": row["name"],
                    "brand": brands_by_slug[row["brandSlug"]],
                    "category": categories_by_slug[row["categorySlug"]],
                    "model_number": row["modelNumber"],
                    "gtin": row["gtin"],
                    "part_number": row["partNumber"],
                    "description": row["description"],
                    "short_description": row["shortDescription"],
                    "condition": row["condition"],
                    "status": row["status"],
                    "is_visible_on_site": row["isVisibleOnSite"],
                    "is_visible_in_search": row["isVisibleInSearch"],
                    "is_visible_in_category": row["isVisibleInCategory"],
                    "return_policy_note": row["returnPolicyNote"],
                    "shipping_note": row["shippingNote"],
                    "priority": row["priority"],
                    # پسته سریال/گارانتی ندارد.
                    "requires_serial": False,
                },
            )
            products_count += 1

            # No natural key on ProductImage — replace-in-full keeps re-runs
            # idempotent at the level that matters (end state), simpler than
            # diffing rows that have no stable identity of their own.
            product.images.all().delete()
            for img in row["images"]:
                ProductImage.objects.create(
                    product=product,
                    url=img.get("url") or self._media_url(img["file"]),
                    alt_text=img["altText"],
                    sort_order=img["sortOrder"],
                    is_primary=img["isPrimary"],
                )

            self._seed_product_specs(row["specifications"], defs_by_key, values_by_key_value, product=product)

            for v in row["variants"]:
                variant, _ = ProductVariant.objects.update_or_create(
                    sku=v["sku"],
                    defaults={
                        "product": product,
                        "name": v["name"],
                        "is_default": v["isDefault"],
                        "price_model": v["priceModel"],
                        "supplier_price": v["supplierPrice"],
                        "profit_type": v["profitType"],
                        "profit_amount_toman": v["profitAmountToman"],
                        "profit_percent_basis_points": v["profitPercentBasisPoints"],
                        "final_price": v["finalPrice"],
                        "compare_at_price": v["compareAtPrice"],
                        "is_preorder": v["isPreorder"],
                    },
                )
                variants_count += 1

                if v["inventory"]:
                    Inventory.objects.update_or_create(
                        variant=variant,
                        defaults={
                            "quantity": v["inventory"]["quantity"],
                            "reserved_quantity": v["inventory"]["reservedQuantity"],
                            "low_stock_threshold": v["inventory"]["lowStockThreshold"],
                        },
                    )

                self._seed_product_specs(v["specifications"], defs_by_key, values_by_key_value, variant=variant)

        return products_count, variants_count

    def _media_url(self, rel: str) -> str:
        """فایل fixtures/media/<rel> را (اگر نبود) در default_storage می‌گذارد و
        URL عمومی‌اش را برمی‌گرداند — روی دیسک /media/...، روی Blob/S3 آدرس همان."""
        from django.core.files.base import ContentFile
        from django.core.files.storage import default_storage

        name = f"{MEDIA_PREFIX}/{rel}"
        if not default_storage.exists(name):
            name = default_storage.save(name, ContentFile((MEDIA_DIR / rel).read_bytes()))
        return default_storage.url(name)

    def _seed_site_images(self) -> None:
        from apps.settings.models import SiteSettings

        site_settings = SiteSettings.load()
        images = dict(site_settings.site_images or {})
        changed = False
        for slot in SITE_IMAGE_SLOTS:
            if not images.get(slot) and (MEDIA_DIR / "site" / f"{slot}.jpg").exists():
                images[slot] = self._media_url(f"site/{slot}.jpg")
                changed = True
        for slug in ("akbari", "ahmad-aghaei", "kalleh-ghouchi"):
            key = f"variety-{slug}"
            if not images.get(key) and (MEDIA_DIR / "products" / f"{slug}-1.jpg").exists():
                images[key] = self._media_url(f"products/{slug}-1.jpg")
                changed = True
        if changed:
            site_settings.site_images = images
            site_settings.save(update_fields=["site_images"])

    def _seed_content(self, data: dict) -> None:
        from apps.content.models import AboutPage, FaqItem, LegalDocument

        for row in data.get("legal", []):
            doc, _ = LegalDocument.objects.get_or_create(key=row["key"])
            if not doc.body.strip():
                doc.title = row["title"]
                doc.body = row["body"]
                doc.save()
        if not FaqItem.objects.exists():
            FaqItem.objects.bulk_create(
                FaqItem(
                    question=r["question"],
                    answer=r["answer"],
                    category=r.get("category", ""),
                    show_on_home=r.get("showOnHome", False),
                    sort_order=i,
                )
                for i, r in enumerate(data.get("faq", []))
            )
        about = AboutPage.load()
        a = data.get("about") or {}
        if a and not about.hero_title:
            about.hero_title = a["heroTitle"]
            about.hero_body = a.get("heroBody", "")
            about.story_title = a["storyTitle"]
            about.story_body = a["storyBody"]
            about.timeline_title = a["timelineTitle"]
            about.timeline = a["timeline"]
            about.principles_title = a["principlesTitle"]
            about.principles = a["principles"]
            about.save()

    def _seed_homepage_blocks(self, rows: list[dict], defs_by_key: dict) -> int:
        # No natural key on HomepageBlock either — same replace-in-full
        # reasoning as ProductImage above.
        HomepageBlock.objects.all().delete()
        for row in rows:
            HomepageBlock.objects.create(
                type=row["type"],
                sort_order=row["sortOrder"],
                is_active=row["isActive"],
                title=row["title"],
                subtitle=row["subtitle"],
                cta_label=row["ctaLabel"],
                cta_url=row["ctaUrl"],
                image_desktop=row["imageDesktop"],
                image_mobile=row["imageMobile"],
                image_alt=row["imageAlt"],
                config=self._resolve_block_config(row["type"], row["config"], defs_by_key),
                starts_at=row["startsAt"],
                ends_at=row["endsAt"],
            )
        return len(rows)

    def _resolve_block_config(self, block_type: str, config: dict | None, defs_by_key: dict) -> dict | None:
        # export-catalog.ts already remaps FLAGSHIP_DUEL's `metrics` from
        # Nest's raw specificationDefinitionId (cuid, meaningless here) to
        # the specification's natural `key` — resolve that key to this
        # database's own integer SpecificationDefinition.id, same natural-key
        # pattern as every other relation in this command.
        if block_type != "FLAGSHIP_DUEL" or not config or "metrics" not in config:
            return config
        return {
            **config,
            "metrics": [str(defs_by_key[key].id) for key in config["metrics"]],
        }

    def _seed_superuser(self) -> None:
        phone = os.environ.get("DJANGO_SUPERUSER_PHONE")
        password = os.environ.get("DJANGO_SUPERUSER_PASSWORD")
        if not phone or not password:
            self.stdout.write(
                "DJANGO_SUPERUSER_PHONE/DJANGO_SUPERUSER_PASSWORD تنظیم نشده — "
                "سوپریوزر ساخته نشد (بعداً با manage.py createsuperuser بسازید)."
            )
            return
        if User.objects.filter(is_superuser=True).exists():
            return
        User.objects.create_superuser(phone=phone, password=password)
        self.stdout.write(self.style.SUCCESS(f"سوپریوزر {phone} ساخته شد."))

    def _seed_site_settings_from_env(self) -> None:
        """E-03 §۱.۳/§۲ — مقدار اولیه‌ی کارت‌به‌کارت/شماره‌های مدیر از env
        (هرگز کامیت نمی‌شوند، فقط .env محلی). فقط وقتی مقدار فعلی خالی
        است override می‌شود -- یک بار تنظیم‌شده‌ی دستی توسط ادمین هرگز با
        seed دوباره پاک نمی‌شود. از decouple.config می‌خواند (نه
        os.environ مستقیم) چون این مقادیر در فایل .env هستند، نه env
        واقعی پوسته — decouple آن‌ها را در os.environ کپی نمی‌کند."""
        from decouple import config as env_config

        from apps.settings.models import SiteSettings

        site_settings = SiteSettings.load()
        updated_fields = []

        env_to_field = {
            "BALEPAY_CARD_NUMBER": "card_to_card_number",
            "STORE_BANK_SHEBA": "card_to_card_sheba",
            "STORE_BANK_OWNER": "card_to_card_holder_name",
            "ADMIN_NOTIFY_PHONES": "owner_notification_phone",
        }
        for env_key, field in env_to_field.items():
            value = env_config(env_key, default="").strip()
            if value and not getattr(site_settings, field):
                setattr(site_settings, field, value)
                updated_fields.append(field)

        if updated_fields:
            site_settings.save(update_fields=updated_fields)
            self.stdout.write(self.style.SUCCESS(f"SiteSettings از env به‌روزرسانی شد: {', '.join(updated_fields)}"))
