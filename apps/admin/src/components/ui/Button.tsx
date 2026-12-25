import { forwardRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-xl text-sm font-bold transition-all duration-300 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100",
  {
    variants: {
      variant: {
        primary:
          "rounded-full bg-olive-900 text-ivory shadow-glow hover:bg-olive-700 hover:shadow-glow-lg",
        secondary:
          "rounded-full border border-brand-500/50 bg-ink-850/60 font-semibold text-slate-200 hover:border-brand-500 hover:text-brand-300",
        danger: "bg-danger/15 text-danger hover:bg-danger/25",
        ghost: "font-semibold text-slate-400 hover:text-white",
      },
      size: {
        md: "px-5 py-2.5",
        sm: "px-3.5 py-2 text-xs",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface ButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button({ className, variant, size, ...props }, ref) {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  },
);
