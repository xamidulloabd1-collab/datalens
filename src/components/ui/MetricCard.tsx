"use client";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface Props {
  label: string;
  value: string;
  trend?: { value: string; positive?: boolean } | null;
  icon?: ReactNode;
}

export function MetricCard({ label, value, trend, icon }: Props) {
  return (
    <div className="panel p-5 flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="text-xs uppercase tracking-wider text-ink-400">{label}</span>
        {icon && <span className="text-cyan-400">{icon}</span>}
      </div>
      <div className="text-2xl font-semibold text-ink-100 tabular">{value}</div>
      {trend && (
        <div className={cn("text-xs", trend.positive ? "text-emerald-400" : "text-coral-400")}>
          {trend.value}
        </div>
      )}
    </div>
  );
}
