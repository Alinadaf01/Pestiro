import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/json-ld";
import { getVarieties } from "@/lib/server/varieties";

export const revalidate = 3600;

const STATIC = [
  "/",
  "/products",
  "/about",
  "/wholesale",
  "/contact",
  "/faq",
  "/legal",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const varieties = await getVarieties().catch(() => []);
  return [
    ...STATIC.map((path) => ({
      url: absoluteUrl(path),
      changeFrequency: "weekly" as const,
      priority: path === "/" ? 1 : 0.6,
    })),
    ...varieties.map((v) => ({
      url: absoluteUrl(`/products/${v.slug}`),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
