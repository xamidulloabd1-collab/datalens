import { db } from "@/lib/db/schema";

const now = new Date();
const iso = (d: Date) => d.toISOString();
const daysAgo = (n: number) => iso(new Date(now.getTime() - n * 86400000));
const daysAhead = (n: number) => iso(new Date(now.getTime() + n * 86400000));

export async function resetDemoWorkspace() {
  await Promise.all([
    db.workspaces.clear(), db.departments.clear(), db.employees.clear(),
    db.customers.clear(), db.customerInteractions.clear(), db.products.clear(),
    db.leads.clear(), db.opportunities.clear(), db.salesActivities.clear(),
    db.campaigns.clear(), db.campaignMetrics.clear(), db.financialRecords.clear(),
    db.budgets.clear(), db.invoices.clear(), db.tasks.clear(), db.processes.clear(),
    db.incidents.clear(), db.objectives.clear(), db.keyResults.clear(),
    db.milestones.clear(), db.decisions.clear(), db.decisionEvidence.clear(),
    db.alerts.clear(), db.activityLogs.clear(),
  ]);

  await db.workspaces.put({
    id: "ws_novatech", name: "NovaTech Solutions", company: "NovaTech Solutions Inc.",
    currency: "USD", createdAt: daysAgo(400), updatedAt: iso(now),
  });

  await db.departments.bulkPut([
    { id: "dept_sales", name: "Sales", budget: 120000, createdAt: daysAgo(390) },
    { id: "dept_marketing", name: "Marketing", budget: 180000, createdAt: daysAgo(390) },
    { id: "dept_engineering", name: "Engineering", budget: 420000, createdAt: daysAgo(390) },
    { id: "dept_finance", name: "Finance", budget: 90000, createdAt: daysAgo(390) },
    { id: "dept_support", name: "Customer Support", budget: 110000, createdAt: daysAgo(390) },
  ]);

  await db.employees.bulkPut([
    { id: "emp_1", name: "Aziz Karimov", email: "aziz@novatech.io", role: "Head of Sales", departmentId: "dept_sales", status: "active", hireDate: daysAgo(600), kpiScore: 87 },
    { id: "emp_2", name: "Maya Lin", email: "maya@novatech.io", role: "Account Executive", departmentId: "dept_sales", status: "active", hireDate: daysAgo(320), kpiScore: 92 },
    { id: "emp_3", name: "Daniel Ortiz", email: "daniel@novatech.io", role: "Account Executive", departmentId: "dept_sales", status: "active", hireDate: daysAgo(210), kpiScore: 74 },
    { id: "emp_4", name: "Sara Novak", email: "sara@novatech.io", role: "Marketing Lead", departmentId: "dept_marketing", status: "active", hireDate: daysAgo(500), kpiScore: 81 },
    { id: "emp_5", name: "Timur Aliyev", email: "timur@novatech.io", role: "Content Strategist", departmentId: "dept_marketing", status: "active", hireDate: daysAgo(150), kpiScore: 68 },
    { id: "emp_6", name: "Elena Petrova", email: "elena@novatech.io", role: "Engineering Manager", departmentId: "dept_engineering", status: "active", hireDate: daysAgo(720), kpiScore: 90 },
    { id: "emp_7", name: "Jamshid Rustamov", email: "jamshid@novatech.io", role: "Senior Engineer", departmentId: "dept_engineering", status: "active", hireDate: daysAgo(410), kpiScore: 84 },
    { id: "emp_8", name: "Olivia Brown", email: "olivia@novatech.io", role: "Finance Controller", departmentId: "dept_finance", status: "active", hireDate: daysAgo(680), kpiScore: 95 },
    { id: "emp_9", name: "Rustam Yusupov", email: "rustam@novatech.io", role: "Support Lead", departmentId: "dept_support", status: "active", hireDate: daysAgo(390), kpiScore: 79 },
    { id: "emp_10", name: "Nina Gomez", email: "nina@novatech.io", role: "Support Specialist", departmentId: "dept_support", status: "active", hireDate: daysAgo(120), kpiScore: 71 },
  ]);

  await db.customers.bulkPut([
    { id: "cust_1", name: "Global Logistics Co.", company: "Global Logistics Co.", email: "ops@globallogistics.com", phone: "+1-555-0101", category: "enterprise", lifecycle: "customer", satisfaction: 92, ownerId: "emp_2", createdAt: daysAgo(360), updatedAt: daysAgo(10) },
    { id: "cust_2", name: "FinServe Bank", company: "FinServe Bank", email: "procurement@finserve.com", phone: "+1-555-0102", category: "enterprise", lifecycle: "customer", satisfaction: 88, ownerId: "emp_1", createdAt: daysAgo(280), updatedAt: daysAgo(5) },
    { id: "cust_3", name: "GreenLeaf Retail", company: "GreenLeaf Retail", email: "it@greenleaf.com", phone: "+1-555-0103", category: "smb", lifecycle: "customer", satisfaction: 76, ownerId: "emp_3", createdAt: daysAgo(190), updatedAt: daysAgo(30) },
    { id: "cust_4", name: "BlueWave Studio", company: "BlueWave Studio", email: "hello@bluewave.studio", phone: "+1-555-0104", category: "startup", lifecycle: "prospect", satisfaction: 70, ownerId: "emp_3", createdAt: daysAgo(60), updatedAt: daysAgo(2) },
    { id: "cust_5", name: "Atlas Manufacturing", company: "Atlas Manufacturing", email: "cto@atlas-mfg.com", phone: "+1-555-0105", category: "enterprise", lifecycle: "customer", satisfaction: 95, ownerId: "emp_2", createdAt: daysAgo(450), updatedAt: daysAgo(15) },
    { id: "cust_6", name: "Pioneer Health", company: "Pioneer Health", email: "it@pioneerhealth.com", phone: "+1-555-0106", category: "enterprise", lifecycle: "prospect", satisfaction: 65, ownerId: "emp_1", createdAt: daysAgo(40), updatedAt: daysAgo(1) },
    { id: "cust_7", name: "Nimbus Travel", company: "Nimbus Travel", email: "ops@nimbustravel.io", phone: "+1-555-0107", category: "smb", lifecycle: "churned", satisfaction: 42, ownerId: "emp_3", createdAt: daysAgo(520), updatedAt: daysAgo(90) },
    { id: "cust_8", name: "Orbit Media", company: "Orbit Media", email: "contact@orbitmedia.co", phone: "+1-555-0108", category: "startup", lifecycle: "lead", satisfaction: 60, ownerId: "emp_2", createdAt: daysAgo(12), updatedAt: daysAgo(1) },
  ]);

  await db.products.bulkPut([
    { id: "prod_1", name: "DataLens Core", category: "Software", unitPrice: 25000, cost: 4000, active: true },
    { id: "prod_2", name: "DataLens Analytics", category: "Software", unitPrice: 18000, cost: 3000, active: true },
    { id: "prod_3", name: "DataLens Enterprise", category: "Software", unitPrice: 60000, cost: 9000, active: true },
    { id: "prod_4", name: "Implementation Services", category: "Services", unitPrice: 12000, cost: 6000, active: true },
    { id: "prod_5", name: "Training Package", category: "Services", unitPrice: 5000, cost: 1500, active: true },
  ]);

  await db.leads.bulkPut([
    { id: "lead_1", name: "Cortex AI", company: "Cortex AI", email: "sales@cortex.ai", source: "Website", status: "qualified", ownerId: "emp_2", estimatedValue: 35000, createdAt: daysAgo(20), updatedAt: daysAgo(2) },
    { id: "lead_2", name: "Polaris Energy", company: "Polaris Energy", email: "contact@polaris.energy", source: "Referral", status: "contacted", ownerId: "emp_1", estimatedValue: 60000, createdAt: daysAgo(15), updatedAt: daysAgo(1) },
    { id: "lead_3", name: "Lumen Media", company: "Lumen Media", email: "hello@lumen.media", source: "LinkedIn", status: "new", ownerId: "emp_3", estimatedValue: 18000, createdAt: daysAgo(5), updatedAt: daysAgo(5) },
    { id: "lead_4", name: "Vega Logistics", company: "Vega Logistics", email: "it@vega-logistics.com", source: "Event", status: "qualified", ownerId: "emp_2", estimatedValue: 45000, createdAt: daysAgo(18), updatedAt: daysAgo(1) },
  ]);

  await db.opportunities.bulkPut([
    { id: "opp_1", title: "Enterprise rollout — Global Logistics", customerId: "cust_1", value: 120000, stage: "negotiation", probability: 75, expectedCloseDate: daysAhead(15), ownerId: "emp_2", source: "Referral", createdAt: daysAgo(60), updatedAt: daysAgo(3) },
    { id: "opp_2", title: "Analytics add-on — FinServe Bank", customerId: "cust_2", value: 45000, stage: "proposal", probability: 60, expectedCloseDate: daysAhead(30), ownerId: "emp_1", source: "Website", createdAt: daysAgo(45), updatedAt: daysAgo(5) },
    { id: "opp_3", title: "Support expansion — GreenLeaf", customerId: "cust_3", value: 22000, stage: "qualification", probability: 40, expectedCloseDate: daysAhead(45), ownerId: "emp_3", source: "Outbound", createdAt: daysAgo(30), updatedAt: daysAgo(10) },
    { id: "opp_4", title: "Pilot program — BlueWave", customerId: "cust_4", value: 18000, stage: "prospecting", probability: 25, expectedCloseDate: daysAhead(60), ownerId: "emp_3", source: "Website", createdAt: daysAgo(20), updatedAt: daysAgo(2) },
    { id: "opp_5", title: "Manufacturing suite — Atlas", customerId: "cust_5", value: 95000, stage: "closed_won", probability: 100, expectedCloseDate: daysAgo(10), ownerId: "emp_2", source: "Referral", createdAt: daysAgo(90), updatedAt: daysAgo(10) },
    { id: "opp_6", title: "Health platform — Pioneer", customerId: "cust_6", value: 55000, stage: "proposal", probability: 55, expectedCloseDate: daysAhead(20), ownerId: "emp_1", source: "Event", createdAt: daysAgo(25), updatedAt: daysAgo(1) },
  ]);

  await db.salesActivities.bulkPut([
    { id: "sa_1", opportunityId: "opp_1", type: "meeting", summary: "Negotiation call with procurement.", occurredAt: daysAgo(3), ownerId: "emp_2" },
    { id: "sa_2", opportunityId: "opp_2", type: "proposal", summary: "Proposal sent.", occurredAt: daysAgo(5), ownerId: "emp_1" },
    { id: "sa_3", opportunityId: "opp_6", type: "demo", summary: "Product demo completed.", occurredAt: daysAgo(1), ownerId: "emp_1" },
  ]);

  await db.campaigns.bulkPut([
    { id: "camp_1", name: "Q4 Enterprise Webinar", channel: "events", status: "active", budget: 25000, spend: 18000, leads: 180, conversions: 22, startDate: daysAgo(30), endDate: daysAhead(10), createdAt: daysAgo(35) },
    { id: "camp_2", name: "LinkedIn ABM Q4", channel: "social", status: "active", budget: 40000, spend: 32000, leads: 260, conversions: 31, startDate: daysAgo(40), endDate: daysAhead(20), createdAt: daysAgo(45) },
    { id: "camp_3", name: "Email Nurture — SMB", channel: "email", status: "completed", budget: 15000, spend: 14000, leads: 320, conversions: 45, startDate: daysAgo(90), endDate: daysAgo(20), createdAt: daysAgo(95) },
  ]);

  await db.financialRecords.bulkPut([
    { id: "fin_1", type: "income", category: "Software Licenses", amount: 95000, date: daysAgo(10), description: "Atlas Manufacturing — Q4 payment", departmentId: "dept_sales", customerId: "cust_5", createdAt: daysAgo(10) },
    { id: "fin_2", type: "income", category: "Software Licenses", amount: 60000, date: daysAgo(25), description: "FinServe — annual license", departmentId: "dept_sales", customerId: "cust_2", createdAt: daysAgo(25) },
    { id: "fin_3", type: "income", category: "Services", amount: 24000, date: daysAgo(40), description: "Implementation services — Global Logistics", departmentId: "dept_sales", customerId: "cust_1", createdAt: daysAgo(40) },
    { id: "fin_4", type: "expense", category: "Payroll", amount: 42000, date: daysAgo(15), description: "Monthly payroll — October", departmentId: "dept_engineering", createdAt: daysAgo(15) },
    { id: "fin_5", type: "expense", category: "Marketing", amount: 32000, date: daysAgo(20), description: "LinkedIn ABM campaign", departmentId: "dept_marketing", createdAt: daysAgo(20) },
    { id: "fin_6", type: "expense", category: "Software", amount: 8500, date: daysAgo(30), description: "Cloud infrastructure", departmentId: "dept_engineering", createdAt: daysAgo(30) },
    { id: "fin_7", type: "expense", category: "Office", amount: 4200, date: daysAgo(35), description: "Office rent — November", departmentId: "dept_finance", createdAt: daysAgo(35) },
  ]);

  await db.budgets.bulkPut([
    { id: "bud_1", departmentId: "dept_marketing", category: "Campaigns", period: "Q4-2024", planned: 60000, createdAt: daysAgo(30) },
    { id: "bud_2", departmentId: "dept_engineering", category: "Payroll", period: "Q4-2024", planned: 120000, createdAt: daysAgo(30) },
  ]);

  await db.invoices.bulkPut([
    { id: "inv_1", number: "INV-2041", customerId: "cust_1", amount: 60000, issueDate: daysAgo(30), dueDate: daysAhead(0), status: "sent" },
    { id: "inv_2", number: "INV-2042", customerId: "cust_5", amount: 95000, issueDate: daysAgo(15), dueDate: daysAgo(0), status: "paid" },
  ]);

  await db.tasks.bulkPut([
    { id: "task_1", title: "Send renewal proposal — Global Logistics", description: "Prepare and send renewal documents.", assigneeId: "emp_2", departmentId: "dept_sales", priority: "high", status: "in_progress", dueDate: daysAhead(3), createdAt: daysAgo(2), updatedAt: daysAgo(1) },
    { id: "task_2", title: "Q4 marketing report", description: "Compile Q4 results.", assigneeId: "emp_4", departmentId: "dept_marketing", priority: "medium", status: "todo", dueDate: daysAhead(7), createdAt: daysAgo(5), updatedAt: daysAgo(5) },
    { id: "task_3", title: "Fix invoice export bug", description: "Bug reported by finance.", assigneeId: "emp_7", departmentId: "dept_engineering", priority: "high", status: "blocked", dueDate: daysAgo(1), createdAt: daysAgo(10), updatedAt: daysAgo(1) },
  ]);

  await db.processes.bulkPut([
    { id: "proc_1", name: "Lead to Cash", departmentId: "dept_sales", stages: ["Lead", "Qualified", "Proposal", "Negotiation", "Closed"], currentStage: "Proposal", status: "active", ownerId: "emp_2", startedAt: daysAgo(20), dueDate: daysAhead(10) },
    { id: "proc_2", name: "Customer Onboarding", departmentId: "dept_support", stages: ["Kickoff", "Setup", "Training", "Go-live"], currentStage: "Setup", status: "active", ownerId: "emp_9", startedAt: daysAgo(15), dueDate: daysAhead(7) },
  ]);

  await db.incidents.bulkPut([
    { id: "inc_1", title: "Invoice export error", severity: "high", processId: "proc_1", description: "CSV export fails for large invoice sets.", status: "open", reportedAt: daysAgo(3) },
  ]);

  await db.objectives.bulkPut([
    { id: "obj_1", title: "Grow ARR by 40%", description: "Increase annual recurring revenue.", ownerId: "emp_1", quarter: "Q4", year: 2024, progress: 65, status: "on_track", createdAt: daysAgo(60) },
    { id: "obj_2", title: "Improve customer satisfaction", description: "Raise NPS above 60.", ownerId: "emp_9", quarter: "Q4", year: 2024, progress: 55, status: "at_risk", createdAt: daysAgo(60) },
  ]);

  await db.keyResults.bulkPut([
    { id: "kr_1", objectiveId: "obj_1", title: "Close $500k in new ARR", target: 500000, current: 320000, unit: "USD", updatedAt: daysAgo(1) },
    { id: "kr_2", objectiveId: "obj_1", title: "Add 20 new enterprise customers", target: 20, current: 11, unit: "customers", updatedAt: daysAgo(1) },
    { id: "kr_3", objectiveId: "obj_2", title: "Achieve NPS of 60", target: 60, current: 48, unit: "NPS", updatedAt: daysAgo(2) },
  ]);

  await db.milestones.bulkPut([
    { id: "ms_1", objectiveId: "obj_1", title: "Launch enterprise tier", dueDate: daysAgo(20), completed: true },
    { id: "ms_2", objectiveId: "obj_1", title: "Sign 5 new enterprise customers", dueDate: daysAhead(30), completed: false },
    { id: "ms_3", objectiveId: "obj_2", title: "Launch NPS survey program", dueDate: daysAhead(15), completed: false },
  ]);

  await db.decisions.bulkPut([
    { id: "dec_1", title: "Increase enterprise pricing by 8%", issue: "Margins compressed by rising infrastructure costs.", proposal: "Adjust enterprise tier pricing +8% effective Q1.", ownerId: "emp_8", status: "approved", impact: "high", risk: "medium", expectedOutcome: "Improve gross margin by 3pp.", reviewDate: daysAhead(60), decidedAt: daysAgo(10), createdAt: daysAgo(20) },
    { id: "dec_2", title: "Hire 2 more account executives", issue: "Sales pipeline growth exceeds current team capacity.", proposal: "Hire 2 AEs in Q1 to cover EMEA and APAC.", ownerId: "emp_1", status: "proposed", impact: "high", risk: "medium", expectedOutcome: "Grow qualified pipeline by 30%.", reviewDate: daysAhead(30), createdAt: daysAgo(5) },
  ]);

  await db.decisionEvidence.bulkPut([
    { id: "de_1", decisionId: "dec_1", label: "Gross margin trend", description: "Gross margin declined 4pp over last 2 quarters." },
    { id: "de_2", decisionId: "dec_2", label: "Pipeline per AE", description: "Pipeline per AE is 1.8x industry benchmark." },
  ]);

  await db.alerts.bulkPut([
    { id: "alert_1", type: "task", severity: "high", title: "Invoice export bug is blocked", what: "Task 'Fix invoice export bug' is blocked and overdue.", why: "Financial reporting may be delayed.", investigation: "Check with engineering on ETA and impact.", sourceRef: "task_3", detectedAt: daysAgo(1), resolved: false },
    { id: "alert_2", type: "goal", severity: "medium", title: "Customer satisfaction goal at risk", what: "NPS progress is at 55% of target.", why: "Strategic goal obj_2 may miss target.", investigation: "Review NPS survey results and follow up with support team.", sourceRef: "obj_2", detectedAt: daysAgo(2), resolved: false },
  ]);

  await db.activityLogs.bulkPut([
    { id: "log_1", entity: "customer", entityId: "cust_1", action: "update", summary: "Updated notes.", at: daysAgo(1) },
    { id: "log_2", entity: "opportunity", entityId: "opp_1", action: "update", summary: "Moved to negotiation.", at: daysAgo(3) },
  ]);
}
