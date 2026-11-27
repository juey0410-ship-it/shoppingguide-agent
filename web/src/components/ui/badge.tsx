import type { HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium leading-5",
  {
    variants: {
      variant: {
        default:
          "border-[var(--line)] bg-white/80 text-[var(--muted-foreground)]",
        success:
          "border-[var(--success-line)] bg-[var(--success-bg)] text-[var(--success)]",
        warning:
          "border-[var(--warning-line)] bg-[var(--warning-bg)] text-[var(--warning)]",
        danger:
          "border-[var(--danger-line)] bg-[var(--danger-bg)] text-[var(--danger)]",
        violet:
          "border-[var(--violet-line)] bg-[var(--violet-wash)] text-[var(--violet-strong)]",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
