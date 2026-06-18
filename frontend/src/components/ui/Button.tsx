import { forwardRef, type ButtonHTMLAttributes } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "danger";
type Size = "sm" | "md" | "lg" | "xl";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
}

/**
 * Every variant is a thin modifier on top of the shared `.btn-glass`
 * primitive (see src/styles/glass.css) — it only repoints which tint,
 * border, and glow color the material uses. Hover, active, focus, and
 * disabled behavior live in exactly one place and apply to all four.
 */
const variantClasses: Record<Variant, string> = {
  primary: "btn-glass--primary",
  secondary: "btn-glass--secondary",
  ghost: "btn-glass--ghost",
  danger: "btn-glass--danger",
};

const sizeClasses: Record<Size, string> = {
  sm: "h-8 px-4 text-[13px] gap-1.5",
  md: "h-10 px-5 text-sm gap-2",
  lg: "h-11 px-6 text-[15px] gap-2",
  xl: "h-14 px-8 text-[16px] gap-2.5 font-semibold",
};

const iconSize: Record<Size, number> = { sm: 13, md: 14, lg: 15, xl: 17 };

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", loading, disabled, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(
          "btn-glass font-medium tracking-tight",
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        {...props}
      >
        {loading && <Loader2 size={iconSize[size]} className="animate-spin" />}
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";
