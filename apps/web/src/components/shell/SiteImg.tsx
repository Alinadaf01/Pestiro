"use client";

import type { ImgHTMLAttributes } from "react";
import { useSiteInfo } from "./SiteInfoProvider";

/** Image slots an admin can replace under Settings → Site images. The key is the design file's name. */
export const SITE_IMAGE_KEYS = [
  "pistachio-cluster",
  "orchard-hill",
  "orchard-rows",
  "nut-macro",
  "pistachio-pour",
  "variety-akbari",
  "variety-ahmad-aghaei",
  "variety-kalleh-ghouchi",
] as const;

export function useSiteImage(name: string): string {
  const { info } = useSiteInfo();
  return info?.images?.[name] || `/design/${name}.jpg`;
}

/** An <img> whose source the admin can change; falls back to the design's own photo. */
export function SiteImg({
  name,
  ...props
}: { name: string } & Omit<ImgHTMLAttributes<HTMLImageElement>, "src">) {
  const src = useSiteImage(name);
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  return <img src={src} {...props} />;
}
