import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost" | "link" | "secondary";
  size?: "default" | "sm" | "lg" | "icon";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
          {
            "bg-[#F27D26] text-black hover:bg-[#e06c1c] font-bold uppercase tracking-wider text-xs": variant === "default",
            "bg-[#111] text-white border border-[#222] hover:bg-[#161616] font-bold uppercase tracking-wider text-xs": variant === "secondary",
            "border border-[#333] bg-[#111] text-white hover:bg-[#161616] font-bold uppercase tracking-wider text-xs": variant === "outline",
            "hover:bg-[#111] text-[#888] hover:text-white font-bold uppercase tracking-wider text-xs": variant === "ghost",
            "text-[#F27D26] underline-offset-4 hover:underline font-bold uppercase tracking-wider text-xs": variant === "link",
            "h-10 px-4 py-2": size === "default",
            "h-9 rounded-md px-3": size === "sm",
            "h-11 rounded-md px-8": size === "lg",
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
