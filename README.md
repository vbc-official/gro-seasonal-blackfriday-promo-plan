# End-to-End Peak Season and Black Friday Promotion Execution Plan (Kế hoạch thực thi khuyến mãi mùa cao điểm và Black Friday toàn diện)

> **Category / Danh mục:** Growth, Paid Ads & CRO | **Repository:** `vbc-official/gro-seasonal-blackfriday-promo-plan` | **License:** MIT

- **EN:** Orchestrates an end-to-end peak season and Black Friday / Cyber Monday (BFCM) promotion plan across offer math, inventory, creative warm-up, VIP early access, and site reliability.
- **VI:** **Kế hoạch thực thi khuyến mãi mùa cao điểm và Black Friday toàn diện** - Điều phối chiến dịch mùa cao điểm và Black Friday / Cyber Monday (BFCM) đồng bộ từ bài toán biên lợi nhuận ưu đãi, tồn kho, làm nóng tệp, ưu tiên VIP đến độ ổn định hệ thống.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **End-to-End Peak Season and Black Friday Promotion Execution Plan** (**Kế hoạch thực thi khuyến mãi mùa cao điểm và Black Friday toàn diện**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Preparing for Q4 Black Friday / Cyber Monday, Singles' Day, or annual peak seasonal sales.
- Teams wait until November to build ads and emails, facing skyrocketing CPMs and ad-review delays.
- Balancing aggressive top-line revenue targets with gross margin protection and inventory sell-through.

**Sample Prompts (EN / VI):**
- *"Use `gro-seasonal-blackfriday-promo-plan` to execute End-to-End Peak Season and Black Friday Promotion Execution Plan for my current project."*
- *"Áp dụng skill `gro-seasonal-blackfriday-promo-plan` (Kế hoạch thực thi khuyến mãi mùa cao điểm và Black Friday toàn diện) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for End-to-End Peak Season and Black Friday Promotion Execution Plan."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Build demand and capture email/SMS leads in October before November CPMs spike 40-80%.
- Protect margins with tiered bundles, GWP (Gift With Purchase), and minimum spend thresholds rather than flat sitewide 40% discounts.
- Lock all creatives, landing pages, and promo codes at least 7-10 days before launch to survive ad-review queues.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Revenue Target & Margin Floor** | Peak-period revenue goal, SKU-level gross margins, and inventory depth (hero vs. overstock SKUs). |
| **Historical Peak Benchmarks** | Prior year's daily traffic, CVR, AOV, CPM, and email/SMS revenue share. |
| **Channel & Tech Stack** | Ad accounts, ESP/SMS, ecommerce platform, and fulfillment cut-off dates. |
| **Creative & Promo Calendar** | VIP early-access dates, main sale window, Cyber Monday extension, and code-freeze deadlines. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Revenue Target & Margin Floor": "<Peak-period revenue goal, SKU-level gross margin>",
  "Historical Peak Benchmarks": "<Prior year's daily traffic, CVR, AOV, CPM, and e>",
  "Channel & Tech Stack": "<Ad accounts, ESP/SMS, ecommerce platform, and fu>",
  "Creative & Promo Calendar": "<VIP early-access dates, main sale window, Cyber >"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Architect Margin-Safe Offer Tiers (T-6 Weeks)
  - Structure offers to lift AOV: e.g., Tiered Spend ('Save $25 on $100, $60 on $200'), Bundles, or Free Gift on overstock SKUs.
  - Verify discount stacking rules so promo codes cannot stack on already-discounted bundles or referral credits.

### Step 2: Run Pre-Peak Lead Capture & Warm-Up (T-4 to T-2 Weeks)
  - Launch 'VIP Early Access' lead-gen campaigns to grow email and SMS lists while CPMs are still moderate.
  - Warm up retargeting pools with gift guides, social proof, and teaser previews.

### Step 3: Pre-Build & QA All Assets (T-10 Days)
  - Upload all BFCM ad creatives into paused campaigns early so Meta/Google ad reviews clear before peak week.
  - Load-test the storefront, verify promo codes, test mobile checkout speed, and confirm shipping-cutoff banners.

### Step 4: Execute Phased Launch Calendar (VIP -> Main -> Cyber Monday)
  - Give VIPs and email/SMS subscribers 24-48 hours of early access before opening to the general public.
  - Update ad creative badges ('48 Hours Left', 'Final Hours') and shift budget toward highest-converting Hero SKUs.

### Step 5: Manage Real-Time Pacing & Post-Peak Retention
  - Monitor inventory hourly on hero SKUs; swap out sold-out items from ads and landing pages immediately.
  - Run a post-BFCM 'Thank You + New-Buyer Onboarding' flow in December to convert seasonal bargain hunters into repeat buyers.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Promo Code Stack Guardrail: Explicitly disable code stacking in cart/checkout before launch.
- Pre-Peak Lead Goal: Grow SMS/email VIP list by >= 15-25% in the 30 days preceding Black Friday.
- Ad Upload Buffer: Submit all peak-week ad creatives >= 7 days prior to avoid 48-hour review bottlenecks.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Launching brand-new untested ad accounts or creatives on Black Friday morning and getting stuck in 'In Review'.
- [!] Allowing a 25% sitewide code to stack with a 20% bundle discount and free shipping, creating negative-margin orders.
- [!] Continuing to spend ad budget on out-of-stock hero SKUs during peak weekend.

### Verification Checklist
- [ ] T-6 Weeks to T+1 Week master execution timeline with owners.
- [ ] Margin-tested offer architecture and code-stacking QA sign-off.
- [ ] VIP early-access + main-event email/SMS/ad creative matrix.
- [ ] Peak-weekend hourly war-room monitoring checklist (inventory, site speed, MER, CPA).

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/gro-seasonal-blackfriday-promo-plan.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\gro-seasonal-blackfriday-promo-plan` (Windows) or `~/.gemini/config/plugins/gro-seasonal-blackfriday-promo-plan` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/gro-seasonal-blackfriday-promo-plan/` into `.agents/skills/gro-seasonal-blackfriday-promo-plan` or `.claude/skills/gro-seasonal-blackfriday-promo-plan`.

### Repository Layout / Cấu trúc tệp
```text
gro-seasonal-blackfriday-promo-plan/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/gro-seasonal-blackfriday-promo-plan/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
