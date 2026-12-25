from django.core.cache import cache
from rest_framework.test import APITestCase

from apps.wholesale.models import WholesaleRequest


class WholesaleRequestTests(APITestCase):
    def setUp(self):
        cache.clear()

    def test_valid_request_is_stored(self):
        res = self.client.post(
            "/api/v1/wholesale/requests",
            {"fullName": "آزمایش", "businessName": "فروشگاه نمونه", "phone": "09121112233", "city": "قم", "volumeRange": "بازه‌ی ۲"},
            format="json",
        )
        self.assertEqual(res.status_code, 201, res.content)
        req = WholesaleRequest.objects.get()
        self.assertEqual(req.business_name, "فروشگاه نمونه")
        self.assertEqual(req.status, "NEW")

    def test_missing_fields_return_field_errors(self):
        res = self.client.post("/api/v1/wholesale/requests", {}, format="json")
        self.assertEqual(res.status_code, 400)
        self.assertIn("businessName", res.json()["fieldErrors"])
        self.assertEqual(WholesaleRequest.objects.count(), 0)
