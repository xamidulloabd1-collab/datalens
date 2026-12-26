"use client";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/db/schema";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card, CardHeader } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { formatCurrency, formatDate } from "@/lib/utils";
import { conversionRate, averageDealValue } from "@/lib/metrics/engine";

export default function SalesPage() {
  const opps = useLiveQuery(() => db.opportunities.toArray(), []);
  const conv = opps ? conversionRate(opps) : null;
  const avg = opps ? averageDealValue(opps) : null;

  return (
    <div>
      <PageHeader title="Sales" description="Pipeline, opportunities, and conversion." />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card>
          <div className="text-xs text-ink-400 uppercase">Open opportunities</div>
          <div className="text-2xl font-semibold mt-1 tabular">{opps?.filter(o => !o.stage.startsWith("closed")).length ?? 0}</div>
        </Card>
        <Card>
          <div className="text-xs text-ink-400 uppercase">Conversion rate</div>
          <div className="text-2xl font-semibold mt-1 tabular">{conv !== null ? `${conv.toFixed(1)}%` : "Insufficient data"}</div>
        </Card>
        <Card>
          <div className="text-xs text-ink-400 uppercase">Avg deal value</div>
          <div className="text-2xl font-semibold mt-1 tabular">{avg !== null ? formatCurrency(avg) : "Insufficient data"}</div>
        </Card>
      </div>
      <Card>
        <CardHeader title="Opportunities" />
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-ink-400 border-b border-white/10">
                <th className="py-2 pr-4">Title</th>
                <th className="py-2 pr-4">Stage</th>
                <th className="py-2 pr-4">Value</th>
                <th className="py-2 pr-4">Probability</th>
                <th className="py-2">Expected close</th>
              </tr>
            </thead>
            <tbody>
              {opps?.map(o => (
                <tr key={o.id} className="border-b border-white/5">
                  <td className="py-2 pr-4 text-ink-100">{o.title}</td>
                  <td className="py-2 pr-4"><StatusBadge label={o.stage.replace("_", " ")} tone={o.stage === "closed_won" ? "positive" : o.stage === "closed_lost" ? "danger" : "info"} /></td>
                  <td className="py-2 pr-4 tabular">{formatCurrency(o.value)}</td>
                  <td className="py-2 pr-4 tabular">{o.probability}%</td>
                  <td className="py-2 text-ink-300">{formatDate(o.expectedCloseDate)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
