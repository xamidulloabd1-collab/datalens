"use client";
import type { ReactNode, InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function FormRow({ label, error, children, required }: {
  label: string; error?: string; children: ReactNode; required?: boolean;
}) {
  return (
    <div className="mb-4">
      <label className="block text-xs font-medium text-ink-300 mb-1">
        {label}{required && <span className="text-coral-400 ml-0.5">*</span>}
      </label>
      {children}
      {error && <p className="text-xs text-coral-400 mt-1">{error}</p>}
    </div>
  );
}

export function Input({ className, ...rest }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "w-full h-9 px-3 rounded-lg bg-midnight-800 border border-white/10 text-sm text-ink-100 placeholder:text-ink-500 outline-none focus:border-cyan-500/50 focus:ring-2 focus:ring-cyan-500/20",
        className
      )}
      {...rest}
    />
  );
}

export function Select({ className, ...rest }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        "w-full h-9 px-3 rounded-lg bg-midnight-800 border border-white/10 text-sm text-ink-100 outline-none focus:border-cyan-500/50 focus:ring-2 focus:ring-cyan-500/20",
        className
      )}
      {...rest}
    />
  );
}

export function Textarea({ className, ...rest }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "w-full px-3 py-2 rounded-lg bg-midnight-800 border border-white/10 text-sm text-ink-100 placeholder:text-ink-500 outline-none focus:border-cyan-500/50 focus:ring-2 focus:ring-cyan-500/20 min-h-[80px]",
        className
      )}
      {...rest}
    />
  );
}
