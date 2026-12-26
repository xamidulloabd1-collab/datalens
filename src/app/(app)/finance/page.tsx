"use client";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/db/schema";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card, CardHeader } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { formatCurrency, formatDate } from "@/lib/utils";
import { revenueTotal, expensesTotal, profitEstimate } from "@/lib/metrics/engine";

export default function FinancePage() {
  const records = useLiveQuery(() => db.financialRecords.toArray(), []);
  return (
    <div>
      <PageHeader title="Finance" description="Income, expenses, and cash flow." />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card>
          <div className="text-xs text-ink-400 uppercase">Income</div>
          <div className="text-2xl font-semibold mt-1 tabular">{formatCurrency(revenueTotal(records ?? []))}</div>
        </Card>
        <Card>
          <div className="text-xs text-ink-400 uppercase">Expenses</div>
          <div className="text-2xl font-semibold mt-1 tabular">{formatCurrency(expensesTotal(records ?? []))}</div>
        </Card>
        <Card>
          <div className="text-xs text-ink-400 uppercase">Profit (estimate)</div>
          <div className="text-2xl font-semibold mt-1 tabular">{formatCurrency(profitEstimate(records ?? []))}</div>
        </Card>
      </div>
      <Card>
        <CardHeader title="Financial activity" />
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
              {(records ?? []).sort((a, b) => b.date.localeCompare(a.date)).map(r => (
                <tr key={r.id} className="border-b border-white/5">
                  <td className="py-2 pr-4 text-ink-300">{formatDate(r.date)}</td>
                  <td className="py-2 pr-4"><StatusBadge label={r.type} tone={r.type === "income" ? "positive" : "danger"} /></td>
                  <td className="py-2 pr-4 text-ink-200">{r.category}</td>
                  <td className="py-2 pr-4 text-ink-300">{r.description}</td>
                  <td className={`py-2 text-right tabular ${r.type === "income" ? "text-emerald-400" : "text-coral-400"}`}>{formatCurrency(r.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
