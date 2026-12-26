import type { FinancialRecord, Opportunity, Customer, Task, Campaign, Budget, Objective, KeyResult } from "@/lib/types";

export function safeDiv(a: number, b: number): number | null {
  if (!Number.isFinite(a) || !Number.isFinite(b) || b === 0) return null;
  return a / b;
}

export function sum(nums: number[]): number {
  return nums.reduce((s, n) => s + (Number.isFinite(n) ? n : 0), 0);
}

export function revenueTotal(records: FinancialRecord[]): number {
  return sum(records.filter(r => r.type === "income").map(r => r.amount));
}

export function expensesTotal(records: FinancialRecord[]): number {
  return sum(records.filter(r => r.type === "expense").map(r => r.amount));
}

export function profitEstimate(records: FinancialRecord[]): number {
  return revenueTotal(records) - expensesTotal(records);
}

export function profitMargin(records: FinancialRecord[]): number | null {
  const rev = revenueTotal(records);
  if (rev === 0) return null;
  return (profitEstimate(records) / rev) * 100;
}

export function conversionRate(opps: Opportunity[]): number | null {
  const eligible = opps.filter(o => o.stage !== "prospecting");
  if (eligible.length === 0) return null;
  const won = eligible.filter(o => o.stage === "closed_won").length;
  return (won / eligible.length) * 100;
}

export function averageDealValue(opps: Opportunity[]): number | null {
  const won = opps.filter(o => o.stage === "closed_won");
  if (won.length === 0) return null;
  return sum(won.map(o => o.value)) / won.length;
}

export function campaignConversion(c: Campaign): number | null {
  if (c.leads === 0) return null;
  return (c.conversions / c.leads) * 100;
}

export function costPerLead(c: Campaign): number | null {
  if (c.leads === 0) return null;
  return c.spend / c.leads;
}

export function campaignROI(c: Campaign, avgDeal: number): number | null {
  if (c.spend === 0) return null;
  const revenue = c.conversions * avgDeal;
  return ((revenue - c.spend) / c.spend) * 100;
}

export function budgetUtilization(records: FinancialRecord[], budget: Budget): number | null {
  if (budget.planned === 0) return null;
  const spent = sum(records.filter(r => r.type === "expense" && r.departmentId === budget.departmentId && r.category === budget.category).map(r => r.amount));
  return (spent / budget.planned) * 100;
}

export function taskCompletion(tasks: Task[]): number | null {
  if (tasks.length === 0) return null;
  const done = tasks.filter(t => t.status === "done").length;
  return (done / tasks.length) * 100;
}

export function goalProgress(krs: KeyResult[]): number | null {
  if (krs.length === 0) return null;
  const total = krs.reduce((acc, kr) => {
    if (kr.target === 0) return acc;
    return acc + Math.min(kr.current / kr.target, 1);
  }, 0);
  return (total / krs.length) * 100;
}

export function customerGrowth(customers: Customer[], daysBack = 30): { current: number; previous: number; growthPct: number | null } {
  const now = new Date();
  const cutoff = new Date(now.getTime() - daysBack * 86400000);
  const prevCutoff = new Date(now.getTime() - daysBack * 2 * 86400000);
  const current = customers.filter(c => new Date(c.createdAt) >= cutoff).length;
  const previous = customers.filter(c => new Date(c.createdAt) >= prevCutoff && new Date(c.createdAt) < cutoff).length;
  const growthPct = previous === 0 ? null : ((current - previous) / previous) * 100;
  return { current, previous, growthPct };
}

export function revenueGrowth(records: FinancialRecord[], daysBack = 30): { current: number; previous: number; growthPct: number | null } {
  const now = new Date();
  const cutoff = new Date(now.getTime() - daysBack * 86400000);
  const prevCutoff = new Date(now.getTime() - daysBack * 2 * 86400000);
  const current = sum(records.filter(r => r.type === "income" && new Date(r.date) >= cutoff).map(r => r.amount));
  const previous = sum(records.filter(r => r.type === "income" && new Date(r.date) >= prevCutoff && new Date(r.date) < cutoff).map(r => r.amount));
  const growthPct = previous === 0 ? null : ((current - previous) / previous) * 100;
  return { current, previous, growthPct };
}

export function departmentPerformance(records: FinancialRecord[], tasks: Task[], departmentId: string): {
  revenue: number; expenses: number; profit: number; tasksDone: number; tasksTotal: number; completionPct: number | null;
} {
  const deptRecords = records.filter(r => r.departmentId === departmentId);
  const deptTasks = tasks.filter(t => t.departmentId === departmentId);
  return {
    revenue: revenueTotal(deptRecords),
    expenses: expensesTotal(deptRecords),
    profit: profitEstimate(deptRecords),
    tasksDone: deptTasks.filter(t => t.status === "done").length,
    tasksTotal: deptTasks.length,
    completionPct: deptTasks.length === 0 ? null : (deptTasks.filter(t => t.status === "done").length / deptTasks.length) * 100,
  };
}

export function formatInsufficientData(value: number | null | undefined): string {
  return value === null || value === undefined || !Number.isFinite(value) ? "Insufficient data" : String(value);
}
