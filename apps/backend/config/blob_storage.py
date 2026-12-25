"""ذخیره‌ی فایل‌های عمومی (عکس محصول، آپلودهای پنل) روی Vercel Blob.

فقط وقتی BLOB_READ_WRITE_TOKEN ست باشد فعال می‌شود (settings.STORAGES)؛
روی سرور معمولی همان FileSystemStorage و /media می‌ماند. رسیدهای خصوصی
هرگز اینجا نمی‌آیند (PRIVATE_MEDIA_ROOT جداست).

نام فایل ثابت است (x-add-random-suffix: 0) تا URL عمومی از روی نام
ساخته شود: https://<store>.public.blob.vercel-storage.com/<name>
"""

from urllib.parse import quote

import requests
from django.core.files.base import ContentFile
from django.core.files.storage import Storage
from django.utils.deconstruct import deconstructible

API = "https://blob.vercel-storage.com"
API_VERSION = "7"
TIMEOUT = 30


@deconstructible
class VercelBlobStorage(Storage):
    def __init__(self, token: str | None = None, base_url: str | None = None):
        from django.conf import settings

        self.token = token or settings.BLOB_READ_WRITE_TOKEN
        # vercel_blob_rw_<storeId>_<secret>
        store_id = self.token.split("_")[3].lower()
        self.base_url = (base_url or f"https://{store_id}.public.blob.vercel-storage.com").rstrip("/")

    def _headers(self, **extra) -> dict:
        return {"authorization": f"Bearer {self.token}", "x-api-version": API_VERSION, **extra}

    def _save(self, name, content):
        name = name.replace("\\", "/").lstrip("/")
        content.seek(0)
        res = requests.put(
            f"{API}/{quote(name)}",
            data=content.read(),
            headers=self._headers(
                **{
                    "x-add-random-suffix": "0",
                    "x-allow-overwrite": "1",
                    "x-content-type": getattr(content, "content_type", None) or "application/octet-stream",
                    "x-cache-control-max-age": "2678400",
                }
            ),
            timeout=TIMEOUT,
        )
        res.raise_for_status()
        return name

    def _open(self, name, mode="rb"):
        res = requests.get(self.url(name), timeout=TIMEOUT)
        res.raise_for_status()
        return ContentFile(res.content, name=name)

    def exists(self, name):
        return requests.head(self.url(name), timeout=TIMEOUT).status_code == 200

    def delete(self, name):
        requests.post(
            f"{API}/delete", json={"urls": [self.url(name)]}, headers=self._headers(), timeout=TIMEOUT
        ).raise_for_status()

    def size(self, name):
        res = requests.head(self.url(name), timeout=TIMEOUT)
        return int(res.headers.get("content-length", 0))

    def url(self, name):
        return f"{self.base_url}/{quote(name.lstrip('/'))}"

    def get_available_name(self, name, max_length=None):
        # نام‌ها hash محتوا یا ثابت‌اند؛ بازنویسی مجاز است.
        return name
