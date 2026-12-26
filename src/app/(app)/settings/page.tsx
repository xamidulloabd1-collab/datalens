"use client";
import { useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { resetDemoWorkspace } from "@/lib/demo/seed";
import { db } from "@/lib/db/schema";

export default function SettingsPage() {
  const [msg, setMsg] = useState("");
  async function reset() {
    if (!confirm("Reset demo workspace? This deletes all local data.")) return;
    setMsg("Resetting…");
    await resetDemoWorkspace();
    setMsg("Demo workspace reset.");
  }
  async function exportAll() {
    const tables = [
      db.workspaces, db.departments, db.employees, db.customers, db.customerInteractions,
      db.products, db.leads, db.opportunities, db.salesActivities, db.campaigns, db.campaignMetrics,
      db.financialRecords, db.budgets, db.invoices, db.tasks, db.processes, db.incidents,
      db.objectives, db.keyResults, db.milestones, db.datasets, db.savedAnalyses, db.dashboards,
      db.reports, db.decisions, db.decisionEvidence, db.alerts, db.activityLogs,
    ];
    const data: Record<string, unknown[]> = {};
    for (const t of tables as never[]) {
      // @ts-ignore
      data[t.name] = await (t as never as { toArray: () => Promise<unknown[]> }).toArray();
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "datalens-export.json";
    a.click();
    URL.revokeObjectURL(url);
  }
  return (
    <div>
      <PageHeader title="Settings" description="Workspace preferences." />
      <Card className="mb-4">
        <CardHeader title="Demo data" />
        <Button variant="danger" onClick={reset}>Reset Demo Workspace</Button>
        {msg && <p className="text-xs text-cyan-300 mt-2">{msg}</p>}
      </Card>
      <Card>
        <CardHeader title="Data export" />
        <Button onClick={exportAll}>Export all local data (JSON)</Button>
      </Card>
    </div>
  );
}
