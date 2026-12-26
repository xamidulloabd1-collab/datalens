"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { useAppStore } from "@/store/app-store";

const ROUTES = [
  { href: "/overview", label: "Executive Overview" },
  { href: "/sales", label: "Sales" },
  { href: "/customers", label: "Customers" },
  { href: "/marketing", label: "Marketing" },
  { href: "/finance", label: "Finance" },
  { href: "/team", label: "Team" },
  { href: "/operations", label: "Operations" },
  { href: "/strategy", label: "Strategy" },
  { href: "/bi-studio", label: "BI Studio" },
  { href: "/dashboards", label: "Dashboards" },
  { href: "/reports", label: "Reports" },
  { href: "/decisions", label: "Decision Center" },
  { href: "/alerts", label: "Alerts" },
  { href: "/settings", label: "Settings" },
];

export function CommandPalette() {
  const open = useAppStore(s => s.commandOpen);
  const setOpen = useAppStore(s => s.setCommandOpen);
  const router = useRouter();
  const [q, setQ] = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(!open);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  if (!open) return null;
  const results = ROUTES.filter(r => r.label.toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 bg-black/60 backdrop-blur-sm" onClick={() => setOpen(false)}>
      <div className="w-full max-w-lg panel p-2" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-2 px-3 py-2 border-b border-white/10">
          <Search size={16} className="text-ink-400" />
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search modules…"
            className="flex-1 bg-transparent outline-none text-sm text-ink-100 placeholder:text-ink-500"
          />
        </div>
        <div className="max-h-80 overflow-y-auto py-1">
          {results.length === 0 && (
            <div className="px-3 py-6 text-sm text-ink-400 text-center">No results</div>
          )}
          {results.map(r => (
            <button
              key={r.href}
              onClick={() => { setOpen(false); router.push(r.href); }}
              className="w-full text-left px-3 py-2 text-sm text-ink-200 hover:bg-white/5 rounded"
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
