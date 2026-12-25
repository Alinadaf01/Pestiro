import { getProductBySlug, getProducts } from "@/lib/catalog";
import { toVariety, type Variety } from "@/lib/pestiro";

/** هر سه رقم با همه‌ی وزن‌ها — صفحه‌ی اصلی، محصولات و صفحه‌ی محصول. */
export async function getVarieties(): Promise<Variety[]> {
  const { items } = await getProducts({ perPage: 24 });
  const details = await Promise.all(
    items.map((p) => getProductBySlug(p.slug).catch(() => null)),
  );
  return details
    .filter((d): d is NonNullable<typeof d> => d !== null)
    .map(toVariety);
}
