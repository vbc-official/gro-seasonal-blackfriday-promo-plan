#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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
