from django.test import TestCase, override_settings

from apps.public_api.errors import ApiError
from apps.public_api.otp import request_otp, verify_otp
from apps.users.models import User


@override_settings(OTP_DEV_MODE=True, OTP_DEV_FIXED_CODE="1234")
class DemoOtpStaffTests(TestCase):
    def test_fixed_code_never_logs_in_staff(self):
        User.objects.create_user(phone="09120000001", password="x", is_staff=True)
        request_otp("09120000001")
        with self.assertRaises(ApiError):
            verify_otp("09120000001", "1234")

    def test_fixed_code_logs_in_customer(self):
        request_otp("09120000002")
        self.assertEqual(verify_otp("09120000002", "1234").phone, "09120000002")
