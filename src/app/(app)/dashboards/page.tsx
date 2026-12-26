"use client";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/db/schema";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card, CardHeader } from "@/components/ui/Card";

export default function DashboardsPage() {
  const dashboards = useLiveQuery(() => db.dashboards.toArray(), []);
  return (
    <div>
      <PageHeader title="Dashboards" description="Custom analytical views." />
      <Card>
        <CardHeader title="Saved dashboards" />
        <div className="text-sm text-ink-400">
          {(!dashboards || dashboards.length === 0) ? "No dashboards yet. Create one from BI Studio." : `${dashboards.length} dashboards`}
        </div>
      </Card>
    </div>
  );
}
