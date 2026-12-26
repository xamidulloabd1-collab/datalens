export type ID = string;
export type Status = "active" | "inactive" | "archived";
export type Priority = "low" | "medium" | "high" | "critical";
export type Currency = "USD" | "UZS";

export interface Workspace { id: ID; name: string; company: string; currency: Currency; createdAt: string; updatedAt: string; }
export interface UserProfile { id: ID; name: string; email: string; role: string; avatarColor: string; }
export interface Department { id: ID; name: string; headId?: ID; budget: number; createdAt: string; }
export interface Employee { id: ID; name: string; email: string; role: string; departmentId: ID; status: Status; hireDate: string; kpiScore: number; }
export interface Customer { id: ID; name: string; company?: string; email: string; phone?: string; category: "enterprise" | "smb" | "startup" | "individual"; lifecycle: "lead" | "prospect" | "customer" | "churned"; satisfaction: number; ownerId?: ID; notes?: string; createdAt: string; updatedAt: string; }
export interface CustomerInteraction { id: ID; customerId: ID; type: "call" | "email" | "meeting" | "note"; summary: string; occurredAt: string; createdBy?: ID; }
export interface Product { id: ID; name: string; category: string; unitPrice: number; cost: number; active: boolean; }
export type LeadStatus = "new" | "contacted" | "qualified" | "unqualified" | "converted";
export interface Lead { id: ID; name: string; company?: string; email: string; source: string; status: LeadStatus; ownerId?: ID; estimatedValue: number; createdAt: string; updatedAt: string; }
export type OpportunityStage = "prospecting" | "qualification" | "proposal" | "negotiation" | "closed_won" | "closed_lost";
export interface Opportunity { id: ID; title: string; customerId: ID; value: number; stage: OpportunityStage; probability: number; expectedCloseDate: string; ownerId?: ID; source?: string; lostReason?: string; createdAt: string; updatedAt: string; }
export interface SalesActivity { id: ID; opportunityId?: ID; leadId?: ID; type: "call" | "email" | "meeting" | "demo" | "proposal"; summary: string; occurredAt: string; ownerId?: ID; }
export type CampaignStatus = "planning" | "active" | "paused" | "completed";
export interface Campaign { id: ID; name: string; channel: "email" | "social" | "search" | "events" | "content" | "other"; status: CampaignStatus; budget: number; spend: number; leads: number; conversions: number; startDate: string; endDate: string; createdAt: string; }
export interface CampaignMetric { id: ID; campaignId: ID; date: string; impressions: number; clicks: number; leads: number; spend: number; }
export type FinancialType = "income" | "expense";
export interface FinancialRecord { id: ID; type: FinancialType; category: string; amount: number; date: string; description: string; departmentId?: ID; customerId?: ID; createdAt: string; }
export interface Budget { id: ID; departmentId?: ID; category: string; period: string; planned: number; createdAt: string; }
export type InvoiceStatus = "draft" | "sent" | "paid" | "overdue";
export interface InvoiceRecord { id: ID; number: string; customerId: ID; amount: number; issueDate: string; dueDate: string; status: InvoiceStatus; }
export type TaskStatus = "todo" | "in_progress" | "review" | "done" | "blocked";
export interface Task { id: ID; title: string; description?: string; assigneeId?: ID; departmentId?: ID; priority: Priority; status: TaskStatus; dueDate?: string; createdAt: string; updatedAt: string; }
export interface OperationalProcess { id: ID; name: string; departmentId?: ID; stages: string[]; currentStage: string; status: "active" | "paused" | "completed"; ownerId?: ID; startedAt: string; dueDate?: string; }
export interface OperationalIncident { id: ID; title: string; severity: Priority; processId?: ID; description: string; status: "open" | "investigating" | "resolved"; reportedAt: string; resolvedAt?: string; }
export interface Objective { id: ID; title: string; description?: string; ownerId?: ID; quarter: string; year: number; progress: number; status: "on_track" | "at_risk" | "off_track" | "completed"; createdAt: string; }
export interface KeyResult { id: ID; objectiveId: ID; title: string; target: number; current: number; unit: string; updatedAt: string; }
export interface Milestone { id: ID; objectiveId: ID; title: string; dueDate: string; completed: boolean; }
export interface Dataset { id: ID; name: string; source: "csv" | "xlsx" | "json" | "manual"; rowCount: number; columns: DatasetColumn[]; rows: Record<string, unknown>[]; createdAt: string; }
export interface DatasetColumn { key: string; label: string; type: "string" | "number" | "date" | "boolean"; missing: number; }
export interface SavedAnalysis { id: ID; datasetId: ID; name: string; config: Record<string, unknown>; createdAt: string; }
export interface DashboardWidget { id: ID; type: "kpi" | "line" | "bar" | "area" | "pie" | "funnel" | "table" | "activity" | "progress" | "text"; title: string; config: Record<string, unknown>; layout: { x: number; y: number; w: number; h: number }; }
export interface Dashboard { id: ID; name: string; description?: string; widgets: DashboardWidget[]; createdAt: string; updatedAt: string; }
export interface Report { id: ID; name: string; type: "executive" | "sales" | "marketing" | "financial" | "customer" | "team" | "operations" | "custom"; sections: { id: ID; title: string; type: "kpi" | "chart" | "table" | "text"; config: Record<string, unknown> }[]; dateRange: { from: string; to: string }; createdAt: string; }
export type DecisionStatus = "proposed" | "approved" | "in_progress" | "completed" | "rejected";
export interface Decision { id: ID; title: string; issue: string; proposal: string; ownerId?: ID; status: DecisionStatus; impact: "low" | "medium" | "high"; risk: "low" | "medium" | "high"; expectedOutcome: string; actualOutcome?: string; reviewDate?: string; decidedAt?: string; lessons?: string; createdAt: string; }
export interface DecisionEvidence { id: ID; decisionId: ID; label: string; description: string; }
export interface BusinessAlert { id: ID; type: "sales" | "expense" | "goal" | "opportunity" | "customer" | "task" | "campaign"; severity: Priority; title: string; what: string; why: string; investigation: string; sourceRef?: string; detectedAt: string; resolved: boolean; }
export interface ActivityLog { id: ID; entity: string; entityId: ID; action: "create" | "update" | "delete"; summary: string; at: string; }
