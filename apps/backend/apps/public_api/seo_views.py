"""G-02 — سئو و رشد: جدول ریدایرکت برای middleware فروشگاه، داده‌ی sitemap،
ثبت بازدید بدون کوکی، و فید ترب (بند ۱۰.۶۴–۱۰.۶۸ برندبوک: از دیتابیس، با
همان قیمت/موجودی فروشگاه)."""

import hashlib

from django.conf import settings
from django.db.models import F
from django.utils import timezone
from rest_framework.response import Response

from apps.analytics.tasks import is_bot_user_agent, record_page_view
from apps.catalog.models import Category, Product
from apps.content.models import BlogPost, Redirect

from .client_ip import client_ip
from .envelope import PublicAPIView, success_response
from .errors import validation_error
from .services import PUBLIC_CATEGORY_PRODUCT_Q


class RedirectListView(PublicAPIView):
    """کل جدول فعال (کوچک است)؛ middleware فروشگاه ۶۰ ثانیه کش می‌کند."""

    def get(self, request):
        rows = Redirect.objects.filter(is_active=True).values("id", "from_path", "to_path", "status_code")
        data = [
            {"id": str(r["id"]), "from": r["from_path"], "to": r["to_path"], "status": r["status_code"]} for r in rows
        ]
        return Response(success_response(data, request.request_id))


class RedirectHitView(PublicAPIView):
    throttle_scope = "redirect_hit"

    def post(self, request, pk):
        Redirect.objects.filter(pk=pk, is_active=True).update(hits=F("hits") + 1, last_hit_at=timezone.now())
        return Response(status=204)


class SitemapDataView(PublicAPIView):
    """فقط slug و زمان آخرین تغییر؛ فروشگاه sitemap.xml را می‌سازد."""

    def get(self, request):
        products = Product.objects.filter(PUBLIC_CATEGORY_PRODUCT_Q).values_list("slug", "updated_at")
        categories = Category.objects.filter(is_active=True, deleted_at__isnull=True).values_list("slug", "updated_at")
        posts = BlogPost.objects.filter(is_published=True, published_at__isnull=False).values_list(
            "slug", "published_at"
        )
        data = {
            "products": [{"slug": s, "updatedAt": u.isoformat()} for s, u in products],
            "categories": [{"slug": s, "updatedAt": u.isoformat()} for s, u in categories],
            "posts": [{"slug": s, "updatedAt": u.isoformat()} for s, u in posts],
        }
        return Response(success_response(data, request.request_id))


class PageViewView(PublicAPIView):
    """بدون کوکی: بازدیدکننده = hash(نمک روزانه + آی‌پی + UA)؛ آی‌پی خام ذخیره نمی‌شود."""

    throttle_scope = "pageview"

    def post(self, request):
        body = request.data if isinstance(request.data, dict) else {}
        path = str(body.get("path") or "").strip().split("?")[0].split("#")[0]
        if not path.startswith("/") or len(path) > 255:
            raise validation_error({"path": "مسیر نامعتبر است."})
        user_agent = request.META.get("HTTP_USER_AGENT", "")[:500]
        if not is_bot_user_agent(user_agent):
            day_salt = f"{settings.SECRET_KEY}:{timezone.localdate().isoformat()}"
            visitor = hashlib.sha256(f"{day_salt}:{client_ip(request)}:{user_agent}".encode()).hexdigest()
            slug = path.split("/")[2] if path.startswith("/products/") and path.count("/") >= 2 else None
            record_page_view.delay(
                path=path,
                visitor_hash=visitor,
                referrer=str(body.get("referrer") or "")[:500],
                user_agent=user_agent,
                product_slug=slug,
            )
        return Response(status=204)


# --- فید ترب ---------------------------------------------------------------
