import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "389",
  "slug": "str-annual-operating-plan-budget",
  "title": "Building an Annual Operating Plan (AOP) with Departmental Budgets",
  "description": "Constructs a cohesive Annual Operating Plan (AOP) aligning company OKRs, revenue targets, departmental headcount envelopes, and monthly Budget-vs-Actuals (BvA) governance.",
  "category": "Startup, SaaS & Business Finance",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Strategic OKRs & Revenue Target",
      "detail": "Board-approved annual ARR, gross margin, and ending cash/EBITDA targets."
    },
    {
      "field": "Trailing 12M Actuals",
      "detail": "Departmental P&L history, vendor contracts, and current headcount roster."
    },
    {
      "field": "Departmental Requests",
      "detail": "Proposed headcount, software, contractor, and program spend from each VP/lead."
    },
    {
      "field": "Cash & Runway Constraints",
      "detail": "Minimum cash floor and target Burn Multiple or operating margin guardrail."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Set Top-Down Financial Guardrails",
      "actions": [
        "Define target ARR growth, gross margin %, maximum net burn, and minimum ending cash balance for the fiscal year.",
        "Allocate target OpEx % envelopes across R&D, S&M, and G&A benchmarked to company stage."
      ]
    },
    {
      "stepTitle": "Collect Bottoms-Up Departmental Proposals",
      "actions": [
        "Have each department head submit role-by-role hiring timelines and non-headcount program budgets.",
        "Require explicit ROI or capacity justification for every incremental headcount or > $10k vendor spend."
      ]
    },
    {
      "stepTitle": "Reconcile Gap and Stage-Gate Hiring",
      "actions": [
        "Merge departmental requests with the top-down revenue model to expose burn or cash shortfalls.",
        "Convert aggressive H2 hires into 'contingent' slots unlocked only when Q1/Q2 Net New ARR hits >= 90% of plan."
      ]
    },
    {
      "stepTitle": "Lock Monthly Baseline and Approval Matrix",
      "actions": [
        "Freeze the approved AOP baseline by month and department for the upcoming year.",
        "Publish spend approval thresholds (e.g., Dept Head up to $5k, CFO/CEO above $5k, unbudgeted requires exception)."
      ]
    },
    {
      "stepTitle": "Institutionalize Monthly BvA Governance",
      "actions": [
        "Produce a monthly Budget-vs-Actuals variance report flagging any line item > 10% or > $5k over plan.",
        "Run a 30-minute monthly review with each budget owner to re-forecast the remaining quarters."
      ]
    }
  ],
  "rules": [
    "Departmental OpEx Envelope = Approved Headcount (Base + 20% Burden) + Committed SaaS/Vendors + Program Spend.",
    "Contingent Hiring Gate: Unlock H2 headcount only if YTD Net New ARR >= 90% of AOP Target AND Burn Multiple <= Plan.",
    "BvA Variance % = (Actual Spend - Budgeted Spend) / Budgeted Spend."
  ],
  "pitfalls": [
    "Approving a full-year hiring plan in January regardless of whether revenue targets are actually being met.",
    "Treating the AOP as a rigid once-a-year document instead of pairing it with a rolling re-forecast.",
    "Omitting payroll tax/benefits load, recruiting fees, and laptop/onboarding costs from hiring budgets."
  ],
  "checklist": [
    "Board-ready Annual Operating Plan (AOP) summary and quarterly milestones",
    "Departmental budget envelopes (R&D, S&M, G&A) with role-level hiring gates",
    "Spend approval authority matrix",
    "Monthly Budget-vs-Actuals (BvA) variance template"
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
