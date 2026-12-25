"""POST /internal/deploy/migrate — بعد از هر استقرار سرورلس (بدون شِل روی سرور)
migrate و seed_pestiro را اجرا می‌کند. فقط با هدر X-Deploy-Secret برابر
DEPLOY_HOOK_SECRET؛ اگر آن env خالی باشد مسیر 404 است."""

import hmac
import io

from django.conf import settings
from django.core.management import call_command
from django.http import Http404, JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_POST


@csrf_exempt
@require_POST
def migrate_and_seed(request):
    secret = settings.DEPLOY_HOOK_SECRET
    given = request.headers.get("X-Deploy-Secret", "")
    if not secret or not hmac.compare_digest(secret, given):
        raise Http404
    out = io.StringIO()
    call_command("migrate", interactive=False, stdout=out)
    if request.GET.get("seed") == "1":
        call_command("seed_pestiro", stdout=out)
    return JsonResponse({"ok": True, "log": out.getvalue()[-4000:]})
