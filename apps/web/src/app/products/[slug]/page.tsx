import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductPage } from "@/containers/ProductPage";
import { getVarieties } from "@/lib/server/varieties";

export const revalidate = 30;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const v = (await getVarieties()).find((x) => x.slug === slug);
  if (!v) return { title: "محصول پیدا نشد" };
  return {
    title: `${v.name} — PESTIRO ORIGINAL`,
    description: v.description,
    alternates: { canonical: `/products/${v.slug}` },
    openGraph: {
      title: `${v.name} — PESTIRO ORIGINAL`,
      description: v.description,
      images: [{ url: v.img }],
    },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const all = await getVarieties();
  const variety = all.find((x) => x.slug === slug);
  if (!variety) notFound();
  return (
    <ProductPage
      variety={variety}
      others={all.filter((x) => x.slug !== slug)}
    />
  );
}
