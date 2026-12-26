"use client";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/db/schema";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card, CardHeader } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { formatDate } from "@/lib/utils";

export default function OperationsPage() {
  const tasks = useLiveQuery(() => db.tasks.toArray(), []);
  return (
    <div>
      <PageHeader title="Operations" description="Tasks, processes, and incidents." />
      <Card>
        <CardHeader title="Tasks" />
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-ink-400 border-b border-white/10">
                <th className="py-2 pr-4">Title</th>
                <th className="py-2 pr-4">Priority</th>
                <th className="py-2 pr-4">Status</th>
                <th className="py-2">Due</th>
              </tr>
            </thead>
            <tbody>
              {tasks?.map(t => (
                <tr key={t.id} className="border-b border-white/5">
                  <td className="py-2 pr-4 text-ink-100">{t.title}</td>
                  <td className="py-2 pr-4"><StatusBadge label={t.priority} tone={t.priority === "high" ? "danger" : t.priority === "critical" ? "danger" : "neutral"} /></td>
                  <td className="py-2 pr-4"><StatusBadge label={t.status.replace("_", " ")} tone={t.status === "done" ? "positive" : t.status === "blocked" ? "danger" : "info"} /></td>
                  <td className="py-2 text-ink-300">{t.dueDate ? formatDate(t.dueDate) : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
