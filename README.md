# Building an Annual Operating Plan (AOP) with Departmental Budgets (Xây dựng Kế hoạch vận hành năm (AOP) gắn với ngân sách từng phòng ban)

> **Category / Danh mục:** Startup, SaaS & Business Finance | **Repository:** `vbc-official/str-annual-operating-plan-budget` | **License:** MIT

- **EN:** Constructs a cohesive Annual Operating Plan (AOP) aligning company OKRs, revenue targets, departmental headcount envelopes, and monthly Budget-vs-Actuals (BvA) governance.
- **VI:** **Xây dựng Kế hoạch vận hành năm (AOP) gắn với ngân sách từng phòng ban** - Thiết lập Kế hoạch vận hành thường niên (AOP) liên kết chặt chẽ giữa mục tiêu OKR công ty, chỉ tiêu doanh thu, hạn mức nhân sự từng bộ phận và cơ chế đối soát ngân sách thực tế hàng tháng.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Building an Annual Operating Plan (AOP) with Departmental Budgets** (**Xây dựng Kế hoạch vận hành năm (AOP) gắn với ngân sách từng phòng ban**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Running Q4 annual planning for the upcoming fiscal year across Engineering, Product, GTM, and G&A.
- Re-forecasting mid-year (e.g., Q2/Q3 re-plan) after a major shift in growth rate or fundraising.
- Empowering department heads with clear budget ownership and hiring gates.

**Sample Prompts (EN / VI):**
- *"Use `str-annual-operating-plan-budget` to execute Building an Annual Operating Plan (AOP) with Departmental Budgets for my current project."*
- *"Áp dụng skill `str-annual-operating-plan-budget` (Xây dựng Kế hoạch vận hành năm (AOP) gắn với ngân sách từng phòng ban) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Building an Annual Operating Plan (AOP) with Departmental Budgets."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Tie every departmental budget envelope to measurable output milestones rather than last year's spend + 10%.
- Stage-gate variable hiring and discretionary marketing behind quarterly ARR or cash milestones.
- Establish a monthly Budget-vs-Actuals (BvA) close review within 10 business days of month-end.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Strategic OKRs & Revenue Target** | Board-approved annual ARR, gross margin, and ending cash/EBITDA targets. |
| **Trailing 12M Actuals** | Departmental P&L history, vendor contracts, and current headcount roster. |
| **Departmental Requests** | Proposed headcount, software, contractor, and program spend from each VP/lead. |
| **Cash & Runway Constraints** | Minimum cash floor and target Burn Multiple or operating margin guardrail. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Strategic OKRs & Revenue Target": "<Board-approved annual ARR, gross margin, and end>",
  "Trailing 12M Actuals": "<Departmental P&L history, vendor contracts, and >",
  "Departmental Requests": "<Proposed headcount, software, contractor, and pr>",
  "Cash & Runway Constraints": "<Minimum cash floor and target Burn Multiple or o>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Set Top-Down Financial Guardrails
  - Define target ARR growth, gross margin %, maximum net burn, and minimum ending cash balance for the fiscal year.
  - Allocate target OpEx % envelopes across R&D, S&M, and G&A benchmarked to company stage.

### Step 2: Collect Bottoms-Up Departmental Proposals
  - Have each department head submit role-by-role hiring timelines and non-headcount program budgets.
  - Require explicit ROI or capacity justification for every incremental headcount or > $10k vendor spend.

### Step 3: Reconcile Gap and Stage-Gate Hiring
  - Merge departmental requests with the top-down revenue model to expose burn or cash shortfalls.
  - Convert aggressive H2 hires into 'contingent' slots unlocked only when Q1/Q2 Net New ARR hits >= 90% of plan.

### Step 4: Lock Monthly Baseline and Approval Matrix
  - Freeze the approved AOP baseline by month and department for the upcoming year.
  - Publish spend approval thresholds (e.g., Dept Head up to $5k, CFO/CEO above $5k, unbudgeted requires exception).

### Step 5: Institutionalize Monthly BvA Governance
  - Produce a monthly Budget-vs-Actuals variance report flagging any line item > 10% or > $5k over plan.
  - Run a 30-minute monthly review with each budget owner to re-forecast the remaining quarters.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Departmental OpEx Envelope = Approved Headcount (Base + 20% Burden) + Committed SaaS/Vendors + Program Spend.
- Contingent Hiring Gate: Unlock H2 headcount only if YTD Net New ARR >= 90% of AOP Target AND Burn Multiple <= Plan.
- BvA Variance % = (Actual Spend - Budgeted Spend) / Budgeted Spend.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Approving a full-year hiring plan in January regardless of whether revenue targets are actually being met.
- [!] Treating the AOP as a rigid once-a-year document instead of pairing it with a rolling re-forecast.
- [!] Omitting payroll tax/benefits load, recruiting fees, and laptop/onboarding costs from hiring budgets.

### Verification Checklist
- [ ] Board-ready Annual Operating Plan (AOP) summary and quarterly milestones
- [ ] Departmental budget envelopes (R&D, S&M, G&A) with role-level hiring gates
- [ ] Spend approval authority matrix
- [ ] Monthly Budget-vs-Actuals (BvA) variance template

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/str-annual-operating-plan-budget.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\str-annual-operating-plan-budget` (Windows) or `~/.gemini/config/plugins/str-annual-operating-plan-budget` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/str-annual-operating-plan-budget/` into `.agents/skills/str-annual-operating-plan-budget` or `.claude/skills/str-annual-operating-plan-budget`.

### Repository Layout / Cấu trúc tệp
```text
str-annual-operating-plan-budget/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/str-annual-operating-plan-budget/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
