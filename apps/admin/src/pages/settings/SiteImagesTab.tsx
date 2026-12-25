import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/Button";
import { ImageUrlField } from "@/components/ui/ImageUrlField";
import { Skeleton } from "@/components/ui/Skeleton";
import { ErrorState } from "@/components/ui/Stateviews";
import { getSiteSettings, updateSiteSettings } from "@/lib/api";
import { useToast } from "@/lib/ToastContext";

/** The storefront's image slots (apps/web SiteImg). Empty = the design's own photo. */
const SLOTS: { key: string; label: string; hint: string }[] = [
  {
    key: "nut-macro",
    label: "تصویر اصلی بالای صفحه‌ی اصلی",
    hint: "عکس درشت پسته در هیرو؛ افقی، دست‌کم ۱۶۰۰ پیکسل.",
  },
  {
    key: "orchard-rows",
    label: "ردیف درختان باغ",
    hint: "صفحه‌ی اصلی و داستان ما.",
  },
  {
    key: "orchard-hill",
    label: "باغ روی تپه",
    hint: "صفحه‌ی اصلی، داستان ما و گالری محصول.",
  },
  {
    key: "pistachio-cluster",
    label: "خوشه‌های پسته روی درخت",
    hint: "صفحه‌ی اصلی، ورود و گالری محصول.",
  },
  {
    key: "pistachio-pour",
    label: "ریزش پسته",
    hint: "صفحه‌ی اصلی و همکاری عمده.",
  },
  {
    key: "variety-akbari",
    label: "کارت رقم اکبری در صفحه‌ی اصلی",
    hint: "عکس خود محصول از صفحه‌ی محصولات تنظیم می‌شود.",
  },
  {
    key: "variety-ahmad-aghaei",
    label: "کارت رقم احمدآقایی در صفحه‌ی اصلی",
    hint: "",
  },
  {
    key: "variety-kalleh-ghouchi",
    label: "کارت رقم کله‌قوچی در صفحه‌ی اصلی",
    hint: "",
  },
];

export function SiteImagesTab() {
  const toast = useToast();
  const queryClient = useQueryClient();
  const { data, isPending, isError, refetch } = useQuery({
    queryKey: ["site-settings"],
    queryFn: getSiteSettings,
  });
  const [images, setImages] = useState<Record<string, string>>({});

  useEffect(() => {
    if (data) setImages(data.siteImages ?? {});
  }, [data]);

  const save = useMutation({
    mutationFn: () => updateSiteSettings({ siteImages: images }),
    onSuccess: () => {
      toast.showSuccess(
        "تصاویر سایت ذخیره شد. فروشگاه تا یک دقیقه‌ی دیگر به‌روز می‌شود.",
      );
      void queryClient.invalidateQueries({ queryKey: ["site-settings"] });
    },
    onError: (err) =>
      toast.showError(err instanceof Error ? err.message : "ذخیره ناموفق بود."),
  });

  if (isError)
    return (
      <ErrorState
        description="دریافت تنظیمات ناموفق بود."
        onRetry={() => refetch()}
      />
    );
  if (isPending) return <Skeleton className="h-96 w-full" />;

  return (
    <section className="glass-card flex flex-col gap-6 p-6">
      <div>
        <h2 className="m-0 text-sm font-bold text-white">تصاویر سایت</h2>
        <p className="m-0 mt-1 text-xs text-slate-500">
          هر جایگاه را خالی بگذارید تا عکس پیش‌فرض طراحی نمایش داده شود.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {SLOTS.map((slot) => (
          <ImageUrlField
            key={slot.key}
            label={slot.label}
            hint={slot.hint || undefined}
            folder="homepage"
            value={images[slot.key] ?? null}
            onChange={(url) =>
              setImages((prev) => {
                const next = { ...prev };
                if (url) next[slot.key] = url;
                else delete next[slot.key];
                return next;
              })
            }
          />
        ))}
      </div>
      <div className="flex justify-end">
        <Button
          type="button"
          disabled={save.isPending}
          onClick={() => save.mutate()}
        >
          {save.isPending ? "در حال ذخیره…" : "ذخیره‌ی تصاویر"}
        </Button>
      </div>
    </section>
  );
}
