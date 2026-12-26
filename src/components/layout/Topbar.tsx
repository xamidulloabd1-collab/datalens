"use client";
import { Search, Bell, HelpCircle, User } from "lucide-react";
import { useAppStore } from "@/store/app-store";
import { t, dict } from "@/lib/i18n/translations";
import type { Locale } from "@/lib/i18n/translations";

export function Topbar() {
  const locale = useAppStore(s => s.locale);
  const setLocale = useAppStore(s => s.setLocale);
  const setCommandOpen = useAppStore(s => s.setCommandOpen);

  return (
    <header className="topbar sticky top-0 z-20 h-14 flex items-center gap-3 px-4 border-b border-white/10 bg-midnight-950/70 backdrop-blur">
      <button
        onClick={() => setCommandOpen(true)}
        className="flex-1 max-w-md flex items-center gap-2 h-9 px-3 rounded-lg bg-midnight-800 border border-white/10 text-sm text-ink-400 hover:text-ink-200"
      >
        <Search size={14} />
        <span>{t(locale, "common.search")}</span>
        <kbd className="ml-auto text-[10px] px-1.5 py-0.5 rounded bg-white/5 border border-white/10">Ctrl+K</kbd>
      </button>
      <div className="ml-auto flex items-center gap-2">
        <select
          value={locale}
          onChange={(e) => setLocale(e.target.value as Locale)}
          className="h-8 px-2 rounded-lg bg-midnight-800 border border-white/10 text-xs text-ink-200"
          aria-label="Language"
        >
          {Object.keys(dict).map((l) => (
            <option key={l} value={l}>{l.toUpperCase()}</option>
          ))}
        </select>
        <button className="p-2 rounded-lg hover:bg-white/5 text-ink-300" aria-label="Help">
          <HelpCircle size={16} />
        </button>
        <button className="p-2 rounded-lg hover:bg-white/5 text-ink-300" aria-label="Notifications">
          <Bell size={16} />
        </button>
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-violet-500 flex items-center justify-center text-midnight-950">
          <User size={14} />
        </div>
      </div>
    </header>
  );
}
