"use client";

import React, { forwardRef, type ButtonHTMLAttributes } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  asChild?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant = "primary", size = "md", asChild = false, children, ...props },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";

    const baseStyles =
      "inline-flex items-center justify-center font-medium transition-all duration-150 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98] select-none cursor-pointer";

    const variants = {
      primary:
        "bg-[#38BDF8] text-zinc-950 font-semibold hover:bg-[#7dd3fc] border border-[#38BDF8]",
      secondary:
        "bg-zinc-900 text-zinc-100 hover:bg-zinc-800 border border-zinc-700 hover:border-zinc-500",
      outline:
        "bg-transparent border border-zinc-700 text-zinc-200 hover:text-white hover:border-zinc-500 hover:bg-zinc-900",
      ghost:
        "bg-transparent text-zinc-300 hover:text-white hover:bg-zinc-900 border border-transparent",
      danger:
        "bg-[#F43F5E] text-white font-semibold hover:bg-[#e11d48] border border-[#F43F5E]",
    };

    // R-03: All button sizes guarantee at least 44px (min-h-11) touch target height
    const sizes = {
      sm: "min-h-11 px-3.5 text-xs gap-1.5",
      md: "min-h-11 px-5 text-sm gap-2",
      lg: "min-h-12 px-6 text-base gap-2.5",
    };

    return (
      <Comp
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {children}
      </Comp>
    );
  }
);

Button.displayName = "Button";
