"use client";
import { useEffect, useMemo, useState } from "react";
import { DollarSign, TrendingDown, TrendingUp, Users, Target, AlertCircle, RefreshCw } from "lucide-react";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/db/schema";
import {
  revenueTotal, expensesTotal, profitEstimate, profitMargin,
  conversionRate, customerGrowth, goalProgress, revenueGrowth,
} from "@/lib/metrics/engine";
import { MetricCard } from "@/components/ui/MetricCard";
import { Card, CardHeader } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { resetDemoWorkspace } from "@/lib/demo/seed";
import { formatCurrency, formatPercent, formatDate } from "@/lib/utils";
import { useAppStore } from "@/store/app-store";
import { t } from "@/lib/i18n/translations";

export default function OverviewPage() {
  const locale = useAppStore(s => s.locale);
  const [resetting, setResetting] = useState(false);

  const data = useLiveQuery(async () => {
    const [records, opportunities, customers, tasks, objectives, keyResults, alerts] = await Promise.all([
      db.financialRecords.toArray(),
      db.opportunities.toArray(),
      db.customers.toArray(),
      db.tasks.toArray(),
      db.objectives.toArray(),
      db.keyResults.toArray(),
      db.alerts.toArray(),
    ]);
    return { records, opportunities, customers, tasks, objectives, keyResults, alerts };
  }, []);

  if (!data) {
    return <div className="text-ink-400 text-sm">Loading…</div>;
  }

  const revenue = revenueTotal(data.records);
  const expenses = expensesTotal(data.records);
  const profit = profitEstimate(data.records);
  const margin = profitMargin(data.records);
  const conversion = conversionRate(data.opportunities);
  const goal = goalProgress(data.keyResults);
  const custGrowth = customerGrowth(data.customers);
  const revGrowth = revenueGrowth(data.records);
  const activeCustomers = data.customers.filter(c => c.lifecycle === "customer").length;
  const openAlerts = data.alerts.filter(a => !a.resolved);

  async function handleReset() {
    if (!confirm(t(locale, "common.confirm") + ": " + t(locale, "common.resetDemo") + "?")) return;
    setResetting(true);
    await resetDemoWorkspace();
    setResetting(false);
  }

  return (
    <div>
      <PageHeader
        title={t(locale, "overview.title")}
        description={t(locale, "overview.subtitle")}
        actions={
          <Button variant="ghost" size="sm" onClick={handleReset} disabled={resetting}>
            <RefreshCw size={14} className={resetting ? "animate-spin" : ""} />
            {t(locale, "common.resetDemo")}
          </Button>
        }
      />

      <div className="mb-4 px-3 py-2 rounded-lg bg-cyan-500/5 border border-cyan-500/20 text-xs text-cyan-300 inline-block">
        {t(locale, "overview.demoNotice")}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-6">
        <MetricCard label={t(locale, "kpi.revenue")} value={formatCurrency(revenue)} icon={<DollarSign size={16} />}
          trend={revGrowth.growthPct !== null ? { value: `${revGrowth.growthPct > 0 ? "+" : ""}${revGrowth.growthPct.toFixed(1)}%`, positive: revGrowth.growthPct >= 0 } : null} />
        <MetricCard label={t(locale, "kpi.expenses")} value={formatCurrency(expenses)} icon={<TrendingDown size={16} />} />
        <MetricCard label={t(locale, "kpi.profit")} value={formatCurrency(profit)} icon={<TrendingUp size={16} />}
          trend={margin !== null ? { value: `${margin.toFixed(1)}% margin`, positive: margin > 0 } : null} />
        <MetricCard label={t(locale, "kpi.customers")} value={String(activeCustomers)} icon={<Users size={16} />}
          trend={custGrowth.growthPct !== null ? { value: `${custGrowth.growthPct > 0 ? "+" : ""}${custGrowth.growthPct.toFixed(1)}% new`, positive: custGrowth.growthPct >= 0 } : null} />
        <MetricCard label={t(locale, "kpi.conversion")} value={conversion !== null ? `${conversion.toFixed(1)}%` : "Insufficient data"} icon={<Target size={16} />} />
        <MetricCard label={t(locale, "kpi.goal")} value={goal !== null ? `${goal.toFixed(1)}%` : "Insufficient data"} icon={<Target size={16} />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        <Card>
          <CardHeader title="Strategic Goals" subtitle="Progress toward Q4 objectives" />
          <div className="space-y-3">
            {data.objectives.length === 0 && <div className="text-sm text-ink-400">No objectives yet.</div>}
            {data.objectives.map(obj => {
              const krs = data.keyResults.filter(k => k.objectiveId === obj.id);
              const prog = goalProgress(krs);
              return (
                <div key={obj.id} className="panel-flat p-3">
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-sm font-medium text-ink-100">{obj.title}</div>
                    <StatusBadge label={obj.status.replace("_", " ")} tone={obj.status === "on_track" ? "positive" : obj.status === "at_risk" ? "warning" : "danger"} />
                  </div>
                  <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                    <div className="h-full bg-cyan-500" style={{ width: `${prog ?? 0}%` }} />
                  </div>
                  <div className="text-xs text-ink-400 mt-1">{prog !== null ? `${prog.toFixed(1)}%` : "Insufficient data"}</div>
                </div>
              );
            })}
          </div>
        </Card>

        <Card>
          <CardHeader title="Priority Alerts" subtitle="Rule-based monitoring" action={<AlertCircle size={16} className="text-coral-400" />} />
          <div className="space-y-2">
            {openAlerts.length === 0 && <div className="text-sm text-ink-400">No open alerts.</div>}
            {openAlerts.map(a => (
              <div key={a.id} className="panel-flat p-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-ink-100">{a.title}</span>
                  <StatusBadge label={a.severity} tone={a.severity === "high" || a.severity === "critical" ? "danger" : "warning"} />
                </div>
                <p className="text-xs text-ink-400">{a.what}</p>
                <p className="text-xs text-ink-500 mt-1">Detected {formatDate(a.detectedAt)}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <CardHeader title="Recent Financial Activity" subtitle="Latest income and expense records" />
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-ink-400 border-b border-white/10">
                <th className="py-2 pr-4">Date</th>
                <th className="py-2 pr-4">Type</th>
                <th className="py-2 pr-4">Category</th>
                <th className="py-2 pr-4">Description</th>
                <th className="py-2 text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {[...data.records].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 8).map(r => (
                <tr key={r.id} className="border-b border-white/5">
                  <td className="py-2 pr-4 text-ink-300">{formatDate(r.date)}</td>
                  <td className="py-2 pr-4">
                    <StatusBadge label={r.type} tone={r.type === "income" ? "positive" : "danger"} />
                  </td>
                  <td className="py-2 pr-4 text-ink-200">{r.category}</td>
                  <td className="py-2 pr-4 text-ink-300">{r.description}</td>
                  <td className={`py-2 text-right tabular ${r.type === "income" ? "text-emerald-400" : "text-coral-400"}`}>
                    {r.type === "income" ? "+" : "−"}{formatCurrency(r.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
