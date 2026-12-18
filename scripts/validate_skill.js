#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
