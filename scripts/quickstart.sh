#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="389"
SKILL_SLUG="str-annual-operating-plan-budget"
REPO_URL="https://github.com/vbc-official/str-annual-operating-plan-budget.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Strategic OKRs & Revenue Target" "Board-approved annual ARR, gross margin, and ending cash/EBITDA targets."
  printf '  - %s: %s\n' "Trailing 12M Actuals" "Departmental P&L history, vendor contracts, and current headcount roster."
  printf '  - %s: %s\n' "Departmental Requests" "Proposed headcount, software, contractor, and program spend from each VP/lead."
  printf '  - %s: %s\n' "Cash & Runway Constraints" "Minimum cash floor and target Burn Multiple or operating margin guardrail."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Board-ready Annual Operating Plan (AOP) summary and quarterly milestones"
  printf '%s\n' "2. [ ] Departmental budget envelopes (R&D, S&M, G&A) with role-level hiring gates"
  printf '%s\n' "3. [ ] Spend approval authority matrix"
  printf '%s\n' "4. [ ] Monthly Budget-vs-Actuals (BvA) variance template"
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --playbook)
    printf 'Workflow Playbook for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. Set Top-Down Financial Guardrails"
  printf '   - %s\n' "Define target ARR growth, gross margin %, maximum net burn, and minimum ending cash balance for the fiscal year."
  printf '   - %s\n' "Allocate target OpEx % envelopes across R&D, S&M, and G&A benchmarked to company stage."
  printf '%s\n' "2. Collect Bottoms-Up Departmental Proposals"
  printf '   - %s\n' "Have each department head submit role-by-role hiring timelines and non-headcount program budgets."
  printf '   - %s\n' "Require explicit ROI or capacity justification for every incremental headcount or > $10k vendor spend."
  printf '%s\n' "3. Reconcile Gap and Stage-Gate Hiring"
  printf '   - %s\n' "Merge departmental requests with the top-down revenue model to expose burn or cash shortfalls."
  printf '   - %s\n' "Convert aggressive H2 hires into 'contingent' slots unlocked only when Q1/Q2 Net New ARR hits >= 90% of plan."
  printf '%s\n' "4. Lock Monthly Baseline and Approval Matrix"
  printf '   - %s\n' "Freeze the approved AOP baseline by month and department for the upcoming year."
  printf '   - %s\n' "Publish spend approval thresholds (e.g., Dept Head up to $5k, CFO/CEO above $5k, unbudgeted requires exception)."
  printf '%s\n' "5. Institutionalize Monthly BvA Governance"
  printf '   - %s\n' "Produce a monthly Budget-vs-Actuals variance report flagging any line item > 10% or > $5k over plan."
  printf '   - %s\n' "Run a 30-minute monthly review with each budget owner to re-forecast the remaining quarters."
    printf '\nRules & Guardrails:\n'
  printf '  * %s\n' "Departmental OpEx Envelope = Approved Headcount (Base + 20% Burden) + Committed SaaS/Vendors + Program Spend."
  printf '  * %s\n' "Contingent Hiring Gate: Unlock H2 headcount only if YTD Net New ARR >= 90% of AOP Target AND Burn Multiple <= Plan."
  printf '  * %s\n' "BvA Variance % = (Actual Spend - Budgeted Spend) / Budgeted Spend."
    ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
