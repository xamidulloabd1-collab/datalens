"use client";
import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";

type Toast = { id: string; kind: "success" | "error"; message: string };

const ToastCtx = createContext<{ push: (kind: "success" | "error", message: string) => void }>({ push: () => {} });

export function useToast() { return useContext(ToastCtx); }

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const push = useCallback((kind: "success" | "error", message: string) => {
    const id = Math.random().toString(36).slice(2);
    setToasts((t) => [...t, { id, kind, message }]);
    setTimeout(() => setToasts((t) => t.filter(x => x.id !== id)), 3000);
  }, []);
  return (
    <ToastCtx.Provider value={{ push }}>
      {children}
      <div className="fixed bottom-4 right-4 z-[60] space-y-2">
        {toasts.map(t => (
          <div
            key={t.id}
            className={`panel flex items-center gap-2 px-4 py-2 text-sm ${
              t.kind === "success" ? "border-emerald-500/30" : "border-coral-500/30"
            }`}
          >
            {t.kind === "success"
              ? <CheckCircle2 size={16} className="text-emerald-400" />
              : <AlertCircle size={16} className="text-coral-400" />}
            <span className="text-ink-100">{t.message}</span>
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}
