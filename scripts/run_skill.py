#!/usr/bin/env python3
"""Python runner and input validator for str-annual-operating-plan-budget."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
