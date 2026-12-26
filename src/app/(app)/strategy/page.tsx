"use client";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/db/schema";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card, CardHeader } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { goalProgress } from "@/lib/metrics/engine";

export default function StrategyPage() {
  const objectives = useLiveQuery(() => db.objectives.toArray(), []);
  const krs = useLiveQuery(() => db.keyResults.toArray(), []);
  return (
    <div>
      <PageHeader title="Strategic Goals" description="OKR structure." />
      <div className="space-y-4">
        {objectives?.map(obj => {
          const objKrs = (krs ?? []).filter(k => k.objectiveId === obj.id);
          const prog = goalProgress(objKrs);
          return (
            <Card key={obj.id}>
              <CardHeader title={obj.title} subtitle={`${obj.quarter} ${obj.year}`} />
              <div className="mb-3 flex items-center gap-2">
                <StatusBadge label={obj.status.replace("_", " ")} tone={obj.status === "on_track" ? "positive" : obj.status === "at_risk" ? "warning" : "danger"} />
                <span className="text-xs text-ink-400">Progress: {prog !== null ? `${prog.toFixed(1)}%` : "Insufficient data"}</span>
              </div>
              <div className="space-y-2">
                {objKrs.map(kr => (
                  <div key={kr.id} className="panel-flat p-3">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-ink-200">{kr.title}</span>
                      <span className="tabular text-ink-300">{kr.current} / {kr.target} {kr.unit}</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                      <div className="h-full bg-cyan-500" style={{ width: `${Math.min(100, (kr.current / Math.max(kr.target, 1)) * 100)}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
