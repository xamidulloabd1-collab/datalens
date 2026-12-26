"use client";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/db/schema";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card, CardHeader } from "@/components/ui/Card";

export default function TeamPage() {
  const employees = useLiveQuery(() => db.employees.toArray(), []);
  const departments = useLiveQuery(() => db.departments.toArray(), []);
  return (
    <div>
      <PageHeader title="Team Performance" description="Employees and departments." />
      <Card>
        <CardHeader title="Employees" />
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-ink-400 border-b border-white/10">
                <th className="py-2 pr-4">Name</th>
                <th className="py-2 pr-4">Role</th>
                <th className="py-2 pr-4">Department</th>
                <th className="py-2 pr-4">KPI</th>
              </tr>
            </thead>
            <tbody>
              {employees?.map(e => (
                <tr key={e.id} className="border-b border-white/5">
                  <td className="py-2 pr-4 text-ink-100">{e.name}</td>
                  <td className="py-2 pr-4 text-ink-300">{e.role}</td>
                  <td className="py-2 pr-4 text-ink-300">{departments?.find(d => d.id === e.departmentId)?.name ?? "—"}</td>
                  <td className="py-2 tabular">{e.kpiScore}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
