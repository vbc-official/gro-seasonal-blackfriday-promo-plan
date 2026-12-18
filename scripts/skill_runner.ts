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
  "id": "349",
  "slug": "gro-seasonal-blackfriday-promo-plan",
  "title": "End-to-End Peak Season and Black Friday Promotion Execution Plan",
  "description": "Orchestrates an end-to-end peak season and Black Friday / Cyber Monday (BFCM) promotion plan across offer math, inventory, creative warm-up, VIP early access, and site reliability.",
  "category": "Growth, Paid Ads & CRO",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Revenue Target & Margin Floor",
      "detail": "Peak-period revenue goal, SKU-level gross margins, and inventory depth (hero vs. overstock SKUs)."
    },
    {
      "field": "Historical Peak Benchmarks",
      "detail": "Prior year's daily traffic, CVR, AOV, CPM, and email/SMS revenue share."
    },
    {
      "field": "Channel & Tech Stack",
      "detail": "Ad accounts, ESP/SMS, ecommerce platform, and fulfillment cut-off dates."
    },
    {
      "field": "Creative & Promo Calendar",
      "detail": "VIP early-access dates, main sale window, Cyber Monday extension, and code-freeze deadlines."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Architect Margin-Safe Offer Tiers (T-6 Weeks)",
      "actions": [
        "Structure offers to lift AOV: e.g., Tiered Spend ('Save $25 on $100, $60 on $200'), Bundles, or Free Gift on overstock SKUs.",
        "Verify discount stacking rules so promo codes cannot stack on already-discounted bundles or referral credits."
      ]
    },
    {
      "stepTitle": "Run Pre-Peak Lead Capture & Warm-Up (T-4 to T-2 Weeks)",
      "actions": [
        "Launch 'VIP Early Access' lead-gen campaigns to grow email and SMS lists while CPMs are still moderate.",
        "Warm up retargeting pools with gift guides, social proof, and teaser previews."
      ]
    },
    {
      "stepTitle": "Pre-Build & QA All Assets (T-10 Days)",
      "actions": [
        "Upload all BFCM ad creatives into paused campaigns early so Meta/Google ad reviews clear before peak week.",
        "Load-test the storefront, verify promo codes, test mobile checkout speed, and confirm shipping-cutoff banners."
      ]
    },
    {
      "stepTitle": "Execute Phased Launch Calendar (VIP -> Main -> Cyber Monday)",
      "actions": [
        "Give VIPs and email/SMS subscribers 24-48 hours of early access before opening to the general public.",
        "Update ad creative badges ('48 Hours Left', 'Final Hours') and shift budget toward highest-converting Hero SKUs."
      ]
    },
    {
      "stepTitle": "Manage Real-Time Pacing & Post-Peak Retention",
      "actions": [
        "Monitor inventory hourly on hero SKUs; swap out sold-out items from ads and landing pages immediately.",
        "Run a post-BFCM 'Thank You + New-Buyer Onboarding' flow in December to convert seasonal bargain hunters into repeat buyers."
      ]
    }
  ],
  "rules": [
    "Promo Code Stack Guardrail: Explicitly disable code stacking in cart/checkout before launch.",
    "Pre-Peak Lead Goal: Grow SMS/email VIP list by >= 15-25% in the 30 days preceding Black Friday.",
    "Ad Upload Buffer: Submit all peak-week ad creatives >= 7 days prior to avoid 48-hour review bottlenecks."
  ],
  "pitfalls": [
    "Launching brand-new untested ad accounts or creatives on Black Friday morning and getting stuck in 'In Review'.",
    "Allowing a 25% sitewide code to stack with a 20% bundle discount and free shipping, creating negative-margin orders.",
    "Continuing to spend ad budget on out-of-stock hero SKUs during peak weekend."
  ],
  "checklist": [
    "T-6 Weeks to T+1 Week master execution timeline with owners.",
    "Margin-tested offer architecture and code-stacking QA sign-off.",
    "VIP early-access + main-event email/SMS/ad creative matrix.",
    "Peak-weekend hourly war-room monitoring checklist (inventory, site speed, MER, CPA)."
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
