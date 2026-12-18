#!/usr/bin/env python3
"""Python runner and input validator for gro-seasonal-blackfriday-promo-plan."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
