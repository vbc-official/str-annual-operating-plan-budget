---
name: str-annual-operating-plan-budget
description: >-
  Use when: Running Q4 annual planning for the upcoming fiscal year across Engineering, Product, GTM, and G&A. Constructs a cohesive Annual Operating Plan (AOP) aligning company OKRs, revenue targets, departmental headcount envelopes, and monthly Budget-vs-Actuals (BvA) governance. Produces: Board-ready Annual Operating Plan (AOP) summary and quarterly milestones. | Kích hoạt khi cần: Xây dựng Kế hoạch vận hành năm (AOP) gắn với ngân sách từng phòng ban - Thiết lập Kế hoạch vận hành thường niên (AOP) liên kết chặt chẽ giữa mục tiêu OKR công ty, chỉ tiêu doanh thu, hạn mức nhân sự từng bộ phận và cơ chế đối soát ngân sách thực tế hàng tháng..
---

# Building an Annual Operating Plan (AOP) with Departmental Budgets (Xây dựng Kế hoạch vận hành năm (AOP) gắn với ngân sách từng phòng ban)

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.
> **Category / Danh mục:** Startup, SaaS & Business Finance | **Repository:** `vbc-official/str-annual-operating-plan-budget`
> **VI Summary:** Thiết lập Kế hoạch vận hành thường niên (AOP) liên kết chặt chẽ giữa mục tiêu OKR công ty, chỉ tiêu doanh thu, hạn mức nhân sự từng bộ phận và cơ chế đối soát ngân sách thực tế hàng tháng.

## 1. When to Use / Khi nào kích hoạt
- Running Q4 annual planning for the upcoming fiscal year across Engineering, Product, GTM, and G&A.
- Re-forecasting mid-year (e.g., Q2/Q3 re-plan) after a major shift in growth rate or fundraising.
- Empowering department heads with clear budget ownership and hiring gates.

## 2. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn
- Tie every departmental budget envelope to measurable output milestones rather than last year's spend + 10%.
- Stage-gate variable hiring and discretionary marketing behind quarterly ARR or cash milestones.
- Establish a monthly Budget-vs-Actuals (BvA) close review within 10 business days of month-end.

## 3. Required Inputs / Dữ liệu đầu vào
| Input Field | Requirement & Format |
| :--- | :--- |
| **Strategic OKRs & Revenue Target** | Board-approved annual ARR, gross margin, and ending cash/EBITDA targets. |
| **Trailing 12M Actuals** | Departmental P&L history, vendor contracts, and current headcount roster. |
| **Departmental Requests** | Proposed headcount, software, contractor, and program spend from each VP/lead. |
| **Cash & Runway Constraints** | Minimum cash floor and target Burn Multiple or operating margin guardrail. |

## 4. Step-by-Step Workflow / Quy trình thực hiện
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

## 5. Rules, Formulas & Guardrails / Quy tắc kiểm soát
- Departmental OpEx Envelope = Approved Headcount (Base + 20% Burden) + Committed SaaS/Vendors + Program Spend.
- Contingent Hiring Gate: Unlock H2 headcount only if YTD Net New ARR >= 90% of AOP Target AND Burn Multiple <= Plan.
- BvA Variance % = (Actual Spend - Budgeted Spend) / Budgeted Spend.

## 6. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu
### Common Pitfalls to Avoid
- [!] Approving a full-year hiring plan in January regardless of whether revenue targets are actually being met.
- [!] Treating the AOP as a rigid once-a-year document instead of pairing it with a rolling re-forecast.
- [!] Omitting payroll tax/benefits load, recruiting fees, and laptop/onboarding costs from hiring budgets.

### Verification Checklist
- [ ] Board-ready Annual Operating Plan (AOP) summary and quarterly milestones
- [ ] Departmental budget envelopes (R&D, S&M, G&A) with role-level hiring gates
- [ ] Spend approval authority matrix
- [ ] Monthly Budget-vs-Actuals (BvA) variance template
