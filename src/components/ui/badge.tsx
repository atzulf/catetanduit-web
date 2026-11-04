import React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "brand" | "income" | "expense" | "warning" | "neutral" | "outline";
  size?: "sm" | "md";
}

export function Badge({
  className,
  variant = "neutral",
  size = "md",
  children,
  ...props
}: BadgeProps) {
  // R-09 & R-11: Crisp rectangular ledger tag (rounded-md) instead of AI capsule pill
  const base =
    "inline-flex items-center font-medium font-mono rounded-md transition-colors";

  const variants = {
    brand: "bg-[#38BDF8]/15 text-[#38BDF8] border border-[#38BDF8]/40",
    income: "bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/40",
    expense: "bg-[#F43F5E]/15 text-[#F43F5E] border border-[#F43F5E]/40",
    warning: "bg-[#F59E0B]/15 text-[#F59E0B] border border-[#F59E0B]/40",
    neutral: "bg-zinc-900 text-zinc-200 border border-zinc-700",
    outline: "border border-zinc-700 text-zinc-300",
  };

  const sizes = {
    sm: "px-2 py-0.5 text-[11px]",
    md: "px-2.5 py-1 text-xs",
  };

  return (
    <span
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </span>
  );
}
