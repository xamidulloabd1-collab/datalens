"use client";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/db/schema";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card, CardHeader } from "@/components/ui/Card";

export default function ReportsPage() {
  const reports = useLiveQuery(() => db.reports.toArray(), []);
  return (
    <div>
      <PageHeader title="Report Studio" description="Create and export business reports." />
      <Card>
        <CardHeader title="Reports" />
        <div className="text-sm text-ink-400">
          {(!reports || reports.length === 0) ? "No reports yet." : `${reports.length} reports`}
        </div>
      </Card>
    </div>
  );
}
