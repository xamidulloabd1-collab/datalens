"use client";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/db/schema";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card, CardHeader } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { formatDate } from "@/lib/utils";

export default function AlertsPage() {
  const alerts = useLiveQuery(() => db.alerts.toArray(), []);
  return (
    <div>
      <PageHeader title="Alerts" description="Rule-based monitoring of business health." />
      <Card>
        <CardHeader title="Active alerts" />
        <div className="space-y-3">
          {alerts?.map(a => (
            <div key={a.id} className="panel-flat p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-ink-100">{a.title}</span>
                <div className="flex items-center gap-2">
                  <StatusBadge label={a.severity} tone={a.severity === "high" || a.severity === "critical" ? "danger" : "warning"} />
                  <StatusBadge label={a.resolved ? "resolved" : "open"} tone={a.resolved ? "positive" : "danger"} />
                </div>
              </div>
              <p className="text-xs text-ink-300 mb-1">{a.what}</p>
              <p className="text-xs text-ink-400 mb-1"><strong>Why:</strong> {a.why}</p>
              <p className="text-xs text-ink-400 mb-1"><strong>Investigate:</strong> {a.investigation}</p>
              <p className="text-xs text-ink-500">Detected {formatDate(a.detectedAt)}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
