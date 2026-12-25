"""AUDIT-5 §۱۲.۴ / §۱۲.۱۰ — مشخصات کلیدی صریح و صفحه‌بندی در دیتابیس."""

from datetime import timedelta

from django.utils import timezone

from apps.catalog.models import Product, ProductVariant
from apps.catalog.pricing import live_price, live_price_expression, reset_campaign_cache
from apps.content.models import Campaign, CampaignProduct

from .search import normalize_search_text, normalized_search_text
from .tests import PublicApiSeededTestCase


def _active_products():
    return Product.objects.filter(status="ACTIVE", deleted_at__isnull=True, is_visible_on_site=True)


class LivePriceExpressionParityTests(PublicApiSeededTestCase):
    def tearDown(self):
        reset_campaign_cache()

    def _campaign(self, priority, rules, **target):
        now = timezone.now()
        campaign = Campaign.objects.create(
            name=f"c{priority}", start_at=now - timedelta(days=1), end_at=now + timedelta(days=1), priority=priority, rules=rules
        )
        CampaignProduct.objects.create(campaign=campaign, **target)
        return campaign

    def _assert_parity(self):
        reset_campaign_cache()
        rows = ProductVariant.objects.select_related("product__category").annotate(live=live_price_expression())
        for variant in rows:
            self.assertEqual(variant.live, live_price(variant)[0], variant.sku)

    def test_no_campaign(self):
        self._assert_parity()

    def test_percent_amount_and_priority_between_product_category_parent(self):
        product = _active_products().filter(category__parent__isnull=False).first() or _active_products().first()
        category = product.category
        self._campaign(1, {"discountType": "PERCENT", "value": 13}, category=category)
        self._campaign(5, {"discountType": "AMOUNT", "value": 2_500_000}, product=product)
        if category.parent_id:
            self._campaign(3, {"discountType": "PERCENT", "value": 40}, category_id=category.parent_id)
        self._campaign(2, {"discountType": "AMOUNT", "value": 10**12}, product=_active_products().exclude(pk=product.pk).first())
        self._assert_parity()


class DatabasePaginationTests(PublicApiSeededTestCase):
    def setUp(self):
        super().setUp()
        # The PESTIRO fixture has no prices yet (0); give every variant a distinct one.
        for i, pk in enumerate(ProductVariant.objects.order_by("sku").values_list("pk", flat=True)):
            ProductVariant.objects.filter(pk=pk).update(final_price=500_000 * (i + 1))

    def _list(self, query=""):
        response = self.client.get(f"/api/v1/catalog/products?{query}")
        self.assertEqual(response.status_code, 200, response.data)
        return response.data

    def test_pages_are_disjoint_and_total_is_exact(self):
        full = self._list("perPage=48")
        total = full["meta"]["pagination"]["total"]
        seen = []
        for page in range(1, total // 2 + 2):
            seen += [card["slug"] for card in self._list(f"perPage=2&page={page}")["data"]]
        self.assertEqual(seen, [card["slug"] for card in full["data"]])
        self.assertEqual(self._list(f"perPage=2&page={total + 5}")["meta"]["pagination"]["total"], total)

    def test_price_sort_and_bounds_use_card_price(self):
        asc = [c["defaultVariant"]["price"] for c in self._list("perPage=48&sort=price_asc")["data"]]
        self.assertEqual(asc, sorted(asc))
        desc = [c["defaultVariant"]["price"] for c in self._list("perPage=48&sort=price_desc")["data"]]
        self.assertEqual(desc, sorted(desc, reverse=True))
        middle = sorted(asc)[len(asc) // 2]
        bounded = self._list(f"perPage=48&minPrice={middle}")
        self.assertTrue(0 < bounded["meta"]["pagination"]["total"] <= len(asc))

    def test_query_count_does_not_grow_with_catalog(self):
        from django.db import connection
        from django.test.utils import CaptureQueriesContext

        with CaptureQueriesContext(connection) as ctx:
            self._list("perPage=2")
        self.assertLessEqual(len(ctx), 5)


class SqlSearchNormalizationTests(PublicApiSeededTestCase):
    def test_sql_matches_python_normalization(self):
        samples = ["Ali ي ك ۱۲٣ ـ‌ x", "  ASUS\tROG Zephyrus ", "مَک‌بوک پرو"]
        for text in samples:
            product = _active_products().first()
            Product.objects.filter(pk=product.pk).update(name=text)
            value = Product.objects.annotate(n=normalized_search_text("name")).get(pk=product.pk).n
            self.assertEqual(value, normalize_search_text(text), text)

    def test_search_paginates_in_db(self):
        response = self.client.get("/api/v1/catalog/search?q=a&perPage=1")
        self.assertEqual(response.status_code, 200)
        self.assertLessEqual(len(response.data["data"]), 1)
        everything = self.client.get("/api/v1/catalog/search?q=a&perPage=48").data
        self.assertEqual(response.data["meta"]["pagination"]["total"], everything["meta"]["pagination"]["total"])


class HomepageDataTests(PublicApiSeededTestCase):
    def test_check_homepage_data_command_is_read_only(self):
        from io import StringIO

        from django.core.management import call_command

        from apps.content.models import HomepageBlock

        before = list(HomepageBlock.objects.values())
        out = StringIO()
        call_command("check_homepage_data", stdout=out)
        self.assertIn("PRODUCT_RAIL", out.getvalue())
        self.assertEqual(before, list(HomepageBlock.objects.values()))
