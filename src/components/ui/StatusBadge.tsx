"use client";
import { cn } from "@/lib/utils";

export function StatusBadge({ label, tone = "neutral" }: { label: string; tone?: "neutral" | "positive" | "warning" | "danger" | "info" }) {
  const tones: Record<string, string> = {
    neutral: "bg-white/5 text-ink-300 border-white/10",
    positive: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
    warning: "bg-amber-500/10 text-amber-400 border-amber-500/30",
    danger: "bg-coral-500/10 text-coral-400 border-coral-500/30",
    info: "bg-cyan-500/10 text-cyan-400 border-cyan-500/30",
  };
  return (
    <span className={cn("inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium border", tones[tone])}>
      {label}
    </span>
  );
}
