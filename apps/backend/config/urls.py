from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path
from drf_spectacular.views import SpectacularAPIView, SpectacularSwaggerView

from apps.orders.balepay import views as balepay_views

urlpatterns = [
    # D-03 — public catalog/content/health endpoints against the PESTIRO
    # contract (packages/contracts). Auth/cart/orders are D-04/D-05.
    path("api/v1/", include("apps.public_api.urls")),
    # AUDIT-2 — وب‌هوک ربات بله (مسیر مخفی؛ apps/orders/balepay/views.py).
    path("api/bale/webhook/<str:secret>", balepay_views.webhook, name="bale-webhook"),
    path("api/", include("apps.admin_api.urls")),
]

# G-03 — schema/Swagger فقط در توسعه؛ Django admin فقط با DJANGO_ADMIN_URL.
if settings.DEBUG:
    urlpatterns += [
        path("api/schema/", SpectacularAPIView.as_view(), name="schema"),
        path("api/docs/", SpectacularSwaggerView.as_view(url_name="schema"), name="docs"),
    ]
if settings.DJANGO_ADMIN_URL:
    urlpatterns.insert(0, path(settings.DJANGO_ADMIN_URL, admin.site.urls))

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
