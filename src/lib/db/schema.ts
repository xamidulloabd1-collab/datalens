import Dexie, { type Table } from "dexie";
import type {
  Workspace, Department, Employee, Customer, CustomerInteraction, Product,
  Lead, Opportunity, SalesActivity, Campaign, CampaignMetric, FinancialRecord,
  Budget, InvoiceRecord, Task, OperationalProcess, OperationalIncident,
  Objective, KeyResult, Milestone, Dataset, SavedAnalysis, Dashboard,
  Report, Decision, DecisionEvidence, BusinessAlert, ActivityLog
} from "@/lib/types";

export class DataLensDB extends Dexie {
  workspaces!: Table<Workspace, string>;
  departments!: Table<Department, string>;
  employees!: Table<Employee, string>;
  customers!: Table<Customer, string>;
  customerInteractions!: Table<CustomerInteraction, string>;
  products!: Table<Product, string>;
  leads!: Table<Lead, string>;
  opportunities!: Table<Opportunity, string>;
  salesActivities!: Table<SalesActivity, string>;
  campaigns!: Table<Campaign, string>;
  campaignMetrics!: Table<CampaignMetric, string>;
  financialRecords!: Table<FinancialRecord, string>;
  budgets!: Table<Budget, string>;
  invoices!: Table<InvoiceRecord, string>;
  tasks!: Table<Task, string>;
  processes!: Table<OperationalProcess, string>;
  incidents!: Table<OperationalIncident, string>;
  objectives!: Table<Objective, string>;
  keyResults!: Table<KeyResult, string>;
  milestones!: Table<Milestone, string>;
  datasets!: Table<Dataset, string>;
  savedAnalyses!: Table<SavedAnalysis, string>;
  dashboards!: Table<Dashboard, string>;
  reports!: Table<Report, string>;
  decisions!: Table<Decision, string>;
  decisionEvidence!: Table<DecisionEvidence, string>;
  alerts!: Table<BusinessAlert, string>;
  activityLogs!: Table<ActivityLog, string>;

  constructor() {
    super("datalens_db");
    this.version(1).stores({
      workspaces: "id, name",
      departments: "id, name",
      employees: "id, departmentId, name",
      customers: "id, name, lifecycle, category",
      customerInteractions: "id, customerId, occurredAt",
      products: "id, name, category",
      leads: "id, status, email",
      opportunities: "id, customerId, stage, expectedCloseDate",
      salesActivities: "id, opportunityId, leadId, occurredAt",
      campaigns: "id, status, channel",
      campaignMetrics: "id, campaignId, date",
      financialRecords: "id, type, date, category",
      budgets: "id, departmentId, category, period",
      invoices: "id, customerId, status, dueDate",
      tasks: "id, status, priority, assigneeId, departmentId",
      processes: "id, status, departmentId",
      incidents: "id, status, severity",
      objectives: "id, status, quarter, year",
      keyResults: "id, objectiveId",
      milestones: "id, objectiveId",
      datasets: "id, source, name",
      savedAnalyses: "id, datasetId",
      dashboards: "id, name",
      reports: "id, type",
      decisions: "id, status",
      decisionEvidence: "id, decisionId",
      alerts: "id, type, resolved, severity",
      activityLogs: "id, entity, entityId, at",
    });
  }
}

export const db = new DataLensDB();
