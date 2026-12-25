import type { CSSProperties } from "react";

/** برندبوک §۵ — لوگو بازطراحی نمی‌شود. تا فایل رسمی لوگو برسد، همان جای
 * خالی طرح (data-picture-slot) نمایش داده می‌شود. فایل‌ها که آمدند، اینجا
 * با <img src="/brand/..."> عوض شوند. */
export function LogoSlot({
  label,
  style,
  className,
}: {
  label: string;
  style?: CSSProperties;
  className?: string;
}) {
  return (
    <div className={className} data-picture-slot="contain" style={style}>
      {label}
    </div>
  );
}
