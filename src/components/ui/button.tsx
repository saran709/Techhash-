import * as React from "react";
import { cn } from "@/lib/utils";
import { Slot } from "@radix-ui/react-slot";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost" | "link" | "secondary";
  size?: "default" | "sm" | "lg" | "icon";
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref as any}
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0B0E] disabled:pointer-events-none disabled:opacity-50",
          {
            "bg-[#3B82F6] text-black hover:bg-[#2563EB] shadow-[0_4px_14px_0_rgba(59,130,246,0.39)] hover:shadow-[0_6px_20px_rgba(59,130,246,0.23)] hover:-translate-y-0.5": variant === "default",
            "bg-white text-black hover:bg-neutral-200 shadow-[0_4px_14px_0_rgba(255,255,255,0.1)]": variant === "secondary",
            "border border-[#22252D] bg-[#12141A]/50 backdrop-blur-sm text-white hover:bg-[#22252D] hover:border-white/20": variant === "outline",
            "hover:bg-[#12141A] text-[#888] hover:text-white": variant === "ghost",
            "text-[#3B82F6] underline-offset-4 hover:underline": variant === "link",
            "h-10 px-5 py-2": size === "default",
            "h-8 px-4 text-xs rounded-lg": size === "sm",
            "h-12 px-8 text-base": size === "lg",
            "h-10 w-10": size === "icon",
          },
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
export { Button };
