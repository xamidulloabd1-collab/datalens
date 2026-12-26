"use client";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/db/schema";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card, CardHeader } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/StatusBadge";

export default function DecisionsPage() {
  const decisions = useLiveQuery(() => db.decisions.toArray(), []);
  return (
    <div>
      <PageHeader title="Decision Center" description="Track proposals, evidence, and outcomes." />
      <div className="space-y-3">
        {decisions?.map(d => (
          <Card key={d.id}>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-ink-100">{d.title}</h3>
              <StatusBadge label={d.status.replace("_", " ")} tone={d.status === "approved" || d.status === "completed" ? "positive" : "info"} />
            </div>
            <p className="text-xs text-ink-400 mb-1"><strong>Issue:</strong> {d.issue}</p>
            <p className="text-xs text-ink-400"><strong>Proposal:</strong> {d.proposal}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
