"use client";
import type { ReactNode } from "react";

export function EmptyState({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="panel p-10 text-center">
      <div className="text-ink-200 font-medium">{title}</div>
      {description && <p className="text-sm text-ink-400 mt-2">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
