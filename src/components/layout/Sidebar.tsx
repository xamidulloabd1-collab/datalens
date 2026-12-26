"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, TrendingUp, Users, Megaphone, Wallet, UserCog,
  Workflow, Target, Database, FileText, Gavel, Bell, Settings,
  ChevronLeft, ChevronRight,
} from "lucide-react";
import { useAppStore } from "@/store/app-store";
import { t } from "@/lib/i18n/translations";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/overview", key: "nav.overview", icon: LayoutDashboard },
  { href: "/sales", key: "nav.sales", icon: TrendingUp },
  { href: "/customers", key: "nav.customers", icon: Users },
  { href: "/marketing", key: "nav.marketing", icon: Megaphone },
  { href: "/finance", key: "nav.finance", icon: Wallet },
  { href: "/team", key: "nav.team", icon: UserCog },
  { href: "/operations", key: "nav.operations", icon: Workflow },
  { href: "/strategy", key: "nav.strategy", icon: Target },
  { href: "/bi-studio", key: "nav.bi", icon: Database },
  { href: "/dashboards", key: "nav.dashboards", icon: LayoutDashboard },
  { href: "/reports", key: "nav.reports", icon: FileText },
  { href: "/decisions", key: "nav.decisions", icon: Gavel },
  { href: "/alerts", key: "nav.alerts", icon: Bell },
  { href: "/settings", key: "nav.settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const collapsed = useAppStore(s => s.sidebarCollapsed);
  const toggle = useAppStore(s => s.toggleSidebar);
  const locale = useAppStore(s => s.locale);

  return (
    <aside className={cn(
      "hidden md:flex flex-col h-screen sticky top-0 border-r border-white/10 bg-midnight-950/80 backdrop-blur transition-all duration-200 z-30",
      collapsed ? "w-16" : "w-60"
    )}>
      <div className="h-14 flex items-center justify-between px-4 border-b border-white/10">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-cyan-400 to-violet-500" />
            <span className="font-semibold text-ink-100">DataLens</span>
          </div>
        )}
        <button onClick={toggle} className="p-1 rounded hover:bg-white/5 text-ink-400">
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
        {NAV.map(({ href, key, icon: Icon }) => {
          const active = pathname === href || pathname?.startsWith(href + "/");
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors",
                active
                  ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/30"
                  : "text-ink-300 hover:bg-white/5 hover:text-ink-100"
              )}
              title={collapsed ? t(locale, key) : undefined}
            >
              <Icon size={16} className="shrink-0" />
              {!collapsed && <span className="truncate">{t(locale, key)}</span>}
            </Link>
          );
        })}
      </nav>
      {!collapsed && (
        <div className="p-3 border-t border-white/10 text-xs text-ink-500">
          {t(locale, "app.tagline")}
        </div>
      )}
    </aside>
  );
}
