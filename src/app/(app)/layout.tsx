"use client";
import { useEffect, useState } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";
import { CommandPalette } from "@/components/layout/CommandPalette";
import { ToastProvider } from "@/components/ui/Toast";
import { resetDemoWorkspace } from "@/lib/demo/seed";
import { db } from "@/lib/db/schema";
import { useAppStore } from "@/store/app-store";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const locale = useAppStore(s => s.locale);

  useEffect(() => {
    (async () => {
      const count = await db.workspaces.count();
      if (count === 0) await resetDemoWorkspace();
      setReady(true);
    })();
  }, []);

  if (!ready) {
    return (
      <div className="min-h-screen flex items-center justify-center text-ink-400 text-sm">
        {locale === "ru" ? "Загрузка…" : locale === "uz" ? "Yuklanmoqda…" : "Loading…"}
      </div>
    );
  }

  return (
    <ToastProvider>
      <div className="flex min-h-screen">
        <Sidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <Topbar />
          <main className="flex-1 p-6 max-w-[1600px] w-full mx-auto">{children}</main>
        </div>
        <CommandPalette />
      </div>
    </ToastProvider>
  );
}
