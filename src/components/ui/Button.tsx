"use client";
import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes, ReactNode } from "react";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md";
  children: ReactNode;
}

export function Button({ variant = "secondary", size = "md", className, children, ...rest }: Props) {
  const variants: Record<string, string> = {
    primary: "bg-cyan-500 hover:bg-cyan-400 text-midnight-950 font-semibold",
    secondary: "bg-midnight-700 hover:bg-midnight-600 text-ink-100 border border-white/10",
    ghost: "bg-transparent hover:bg-white/5 text-ink-200",
    danger: "bg-coral-500 hover:bg-coral-400 text-white",
  };
  const sizes: Record<string, string> = {
    sm: "h-8 px-3 text-xs",
    md: "h-9 px-4 text-sm",
  };
  return (
    <button
      className={cn(
        "inline-flex items-center gap-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed",
        variants[variant], sizes[size], className
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
