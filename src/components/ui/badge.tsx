import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "border-transparent bg-navy text-white",
        gold: "border-gold-200 bg-gold-50 text-gold-700",
        goldSolid: "border-transparent bg-gold text-white",
        live: "border-navy-200 bg-navy-50 text-navy-700",
        testing: "border-gold-200 bg-gold-50 text-gold-700",
        dark: "border-transparent bg-navy-900 text-white",
        secondary: "border-slate-200 bg-slate-100 text-navy-900",
        outline: "border-slate-300 bg-white text-navy-900",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
