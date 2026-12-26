"use client";
import { useState } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/db/schema";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import Papa from "papaparse";
import { uid } from "@/lib/utils";

export default function BIStudioPage() {
  const datasets = useLiveQuery(() => db.datasets.toArray(), []);
  const [status, setStatus] = useState<string>("");

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setStatus("Parsing…");
    if (file.name.endsWith(".csv")) {
      Papa.parse(file, {
        header: true,
        dynamicTyping: true,
        complete: async (res) => {
          const rows = res.data as Record<string, unknown>[];
          if (rows.length === 0) { setStatus("No rows found"); return; }
          const first = rows[0] ?? {};
          const columns = Object.keys(first).map(k => {
            const values = rows.map(r => r[k]);
            const missing = values.filter(v => v === null || v === undefined || v === "").length;
            const type = values.every(v => typeof v === "number") ? "number" : "string";
            return { key: k, label: k, type, missing } as const;
          });
          await db.datasets.put({
            id: uid("ds"),
            name: file.name,
            source: "csv",
            rowCount: rows.length,
            columns: columns as never,
            rows,
            createdAt: new Date().toISOString(),
          });
          setStatus(`Imported ${rows.length} rows from ${file.name}`);
        },
        error: () => setStatus("Failed to parse file"),
      });
    } else {
      setStatus("Only CSV import is implemented in this MVP.");
    }
  }

  return (
    <div>
      <PageHeader title="BI Studio" description="Import local files, inspect datasets." />
      <Card className="mb-4">
        <CardHeader title="Import dataset" subtitle="CSV supported in this MVP" />
        <input type="file" accept=".csv,.xlsx,.json" onChange={onFile} className="text-sm text-ink-200" />
        {status && <p className="text-xs text-cyan-300 mt-2">{status}</p>}
      </Card>
      <Card>
        <CardHeader title="Datasets" />
        <div className="space-y-2">
          {(!datasets || datasets.length === 0) && <div className="text-sm text-ink-400">No datasets imported.</div>}
          {datasets?.map(ds => (
            <div key={ds.id} className="panel-flat p-3 flex items-center justify-between">
              <div>
                <div className="text-sm text-ink-100">{ds.name}</div>
                <div className="text-xs text-ink-400">{ds.rowCount} rows · {ds.columns.length} columns · {ds.source}</div>
              </div>
              <Button variant="danger" size="sm" onClick={() => db.datasets.delete(ds.id)}>Delete</Button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
