"use client";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/db/schema";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card, CardHeader } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { formatCurrency, formatPercent } from "@/lib/utils";
import { campaignConversion, costPerLead } from "@/lib/metrics/engine";

export default function MarketingPage() {
  const campaigns = useLiveQuery(() => db.campaigns.toArray(), []);
  return (
    <div>
      <PageHeader title="Marketing" description="Campaign performance." />
      <Card>
        <CardHeader title="Campaigns" />
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-ink-400 border-b border-white/10">
                <th className="py-2 pr-4">Name</th>
                <th className="py-2 pr-4">Channel</th>
                <th className="py-2 pr-4">Status</th>
                <th className="py-2 pr-4">Budget</th>
                <th className="py-2 pr-4">Spend</th>
                <th className="py-2 pr-4">Leads</th>
                <th className="py-2">Conv. rate</th>
              </tr>
            </thead>
            <tbody>
              {campaigns?.map(c => {
                const conv = campaignConversion(c);
                return (
                  <tr key={c.id} className="border-b border-white/5">
                    <td className="py-2 pr-4 text-ink-100">{c.name}</td>
                    <td className="py-2 pr-4 text-ink-300">{c.channel}</td>
                    <td className="py-2 pr-4"><StatusBadge label={c.status} tone={c.status === "active" ? "positive" : "neutral"} /></td>
                    <td className="py-2 pr-4 tabular">{formatCurrency(c.budget)}</td>
                    <td className="py-2 pr-4 tabular">{formatCurrency(c.spend)}</td>
                    <td className="py-2 pr-4 tabular">{c.leads}</td>
                    <td className="py-2 tabular">{conv !== null ? formatPercent(conv) : "Insufficient data"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
