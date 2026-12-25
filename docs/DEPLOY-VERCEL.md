# استقرار دموی PESTIRO روی Vercel

| بخش               | پروژه‌ی Vercel                   | دامنه                      |
| ----------------- | -------------------------------- | -------------------------- |
| فروشگاه (Next.js) | pestiro-web (ریشه: apps/web)     | pestiro.ir، www.pestiro.ir |
| پنل مدیریت (Vite) | pestiro-admin (ریشه: apps/admin) | admin.pestiro.ir           |
| API (Django)      | pestiro-api                      | api.pestiro.ir             |

- DNS در Cloudflare (رکوردها DNS-only، بدون پروکسی نارنجی): `A pestiro.ir → 216.198.79.1` و CNAMEهای `www`، `api`، `admin` به `cname.vercel-dns.com`.
- دیتابیس: Neon (از Storage خود Vercel، متصل به pestiro-api؛ `DATABASE_URL` خودکار).
- عکس‌ها: Vercel Blob (`BLOB_READ_WRITE_TOKEN` خودکار؛ `config/blob_storage.py`).
- بدون Redis و Celery worker: `CACHE_LOCMEM=True`، `CELERY_TASK_ALWAYS_EAGER=True`.
- رسیدهای کارت‌به‌کارت در `/tmp` سرورلس می‌مانند و ماندگار نیستند؛ برای فروش واقعی سرور یا فضای خصوصی لازم است.
- ساخت PDF (فاکتور/برچسب) روی Vercel غیرفعال است (Chromium ندارد).

## دموی خصوصی

`DEMO_SITE=True` همراه با `OTP_DEV_MODE=True`، `OTP_DEV_FIXED_CODE=1234` و `PAYMENT_DEMO_MODE=True`:
ورود مشتری با کد ثابت و خرید بدون درگاه. حساب‌های کارمند/مدیر با کد ثابت وارد نمی‌شوند.
**پیش از فروش واقعی هر چهار متغیر را حذف کنید** و Kavenegar و درگاه را از پنل تنظیم کنید.

## استقرار API

Vercel برای Python فقط `requirements.txt` را می‌خواند و اگر `pyproject.toml` باشد آن را ترجیح می‌دهد؛
پس API از یک کپی از `apps/backend` بدون `pyproject.toml` و با `requirements-vercel.txt` به‌جای `requirements.txt` مستقر می‌شود
(Playwright و Google API در سرورلس لازم نیستند).

بعد از هر استقرار که migration تازه دارد:

```
curl -X POST "https://api.pestiro.ir/internal/deploy/migrate?seed=1" -H "X-Deploy-Secret: <DEPLOY_HOOK_SECRET>"
```

`seed=1` کاتالوگ نمونه را idempotent دوباره می‌نویسد (قیمت/موجودی نمونه را برمی‌گرداند)؛ برای فقط migrate آن را حذف کنید.
