import type { PublicProductDetail } from "@pestiro/contracts";
import { fa, toman } from "./css";

/** یک رقم پسته، آماده برای صفحه‌ها (همه از API کاتالوگ). */
export interface Variety {
  slug: string;
  /** «اکبری» */
  fa: string;
  /** «پسته اکبری» */
  name: string;
  /** «Akbari» */
  en: string;
  img: string;
  alt: string;
  /** All product photos after the first, in the admin's order. */
  more: { src: string; alt: string }[];
  href: string;
  description: string;
  specs: { name: string; value: string }[];
  weights: WeightOption[];
  defaultWeight: number;
}

export interface WeightOption {
  variantId: string;
  /** «۵۰۰ گرم» */
  fa: string;
  /** «500g» */
  en: string;
  grams: number;
  /** قیمت تومان؛ null یعنی هنوز از پنل تعیین نشده. */
  price: number | null;
  priceFa: string | null;
  inStock: boolean;
}

const toLatin = (s: string) =>
  s.replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)));

export function toVariety(p: PublicProductDetail): Variety {
  const faShort = p.name.replace(/^پسته\s+/, "");
  const en = (p.shortDescription ?? "").split("·")[0]?.trim() || p.slug;
  const weights: WeightOption[] = p.variants.map((v) => {
    const grams = Number(toLatin(v.label).replace(/\D/g, "")) || 0;
    const price = v.price.final > 0 ? v.price.final : null;
    return {
      variantId: v.id,
      fa: v.label,
      en: `${grams}g`,
      grams,
      price,
      priceFa: price ? toman(price) : null,
      inStock: v.availability.status !== "OUT_OF_STOCK",
    };
  });
  weights.sort((a, b) => a.grams - b.grams);
  const def = weights.findIndex((w) => w.variantId === p.defaultVariantId);
  return {
    slug: p.slug,
    fa: faShort,
    name: p.name,
    en,
    img: p.images[0]?.url ?? "/design/nut-macro.jpg",
    alt: p.images[0]?.alt ?? `پسته با پوست ${faShort}`,
    more: p.images
      .slice(1)
      .map((im) => ({ src: im.url, alt: im.alt ?? p.name })),
    href: `/products/${p.slug}`,
    description: p.description ?? "",
    specs: p.specifications.flatMap((g) => g.items),
    weights,
    defaultWeight: def >= 0 ? def : 0,
  };
}

export { fa, toman };
