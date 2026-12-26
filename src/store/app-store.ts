"use client";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type Locale = "en" | "ru" | "uz";

interface AppState {
  locale: Locale;
  setLocale: (l: Locale) => void;
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;
  commandOpen: boolean;
  setCommandOpen: (v: boolean) => void;
  dateRange: { from: string; to: string };
  setDateRange: (r: { from: string; to: string }) => void;
  currentWorkspaceId: string;
  setCurrentWorkspaceId: (id: string) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      locale: "en",
      setLocale: (l) => set({ locale: l }),
      sidebarCollapsed: false,
      toggleSidebar: () => set({ sidebarCollapsed: !get().sidebarCollapsed }),
      commandOpen: false,
      setCommandOpen: (v) => set({ commandOpen: v }),
      dateRange: { from: new Date(Date.now() - 90 * 86400000).toISOString(), to: new Date().toISOString() },
      setDateRange: (r) => set({ dateRange: r }),
      currentWorkspaceId: "ws_novatech",
      setCurrentWorkspaceId: (id) => set({ currentWorkspaceId: id }),
    }),
    {
      name: "datalens_prefs",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
