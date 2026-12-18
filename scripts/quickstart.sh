#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="349"
SKILL_SLUG="gro-seasonal-blackfriday-promo-plan"
REPO_URL="https://github.com/vbc-official/gro-seasonal-blackfriday-promo-plan.git"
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
  printf '  - %s: %s\n' "Revenue Target & Margin Floor" "Peak-period revenue goal, SKU-level gross margins, and inventory depth (hero vs. overstock SKUs)."
  printf '  - %s: %s\n' "Historical Peak Benchmarks" "Prior year's daily traffic, CVR, AOV, CPM, and email/SMS revenue share."
  printf '  - %s: %s\n' "Channel & Tech Stack" "Ad accounts, ESP/SMS, ecommerce platform, and fulfillment cut-off dates."
  printf '  - %s: %s\n' "Creative & Promo Calendar" "VIP early-access dates, main sale window, Cyber Monday extension, and code-freeze deadlines."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] T-6 Weeks to T+1 Week master execution timeline with owners."
  printf '%s\n' "2. [ ] Margin-tested offer architecture and code-stacking QA sign-off."
  printf '%s\n' "3. [ ] VIP early-access + main-event email/SMS/ad creative matrix."
  printf '%s\n' "4. [ ] Peak-weekend hourly war-room monitoring checklist (inventory, site speed, MER, CPA)."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --playbook)
    printf 'Workflow Playbook for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. Architect Margin-Safe Offer Tiers (T-6 Weeks)"
  printf '   - %s\n' "Structure offers to lift AOV: e.g., Tiered Spend ('Save $25 on $100, $60 on $200'), Bundles, or Free Gift on overstock SKUs."
  printf '   - %s\n' "Verify discount stacking rules so promo codes cannot stack on already-discounted bundles or referral credits."
  printf '%s\n' "2. Run Pre-Peak Lead Capture & Warm-Up (T-4 to T-2 Weeks)"
  printf '   - %s\n' "Launch 'VIP Early Access' lead-gen campaigns to grow email and SMS lists while CPMs are still moderate."
  printf '   - %s\n' "Warm up retargeting pools with gift guides, social proof, and teaser previews."
  printf '%s\n' "3. Pre-Build & QA All Assets (T-10 Days)"
  printf '   - %s\n' "Upload all BFCM ad creatives into paused campaigns early so Meta/Google ad reviews clear before peak week."
  printf '   - %s\n' "Load-test the storefront, verify promo codes, test mobile checkout speed, and confirm shipping-cutoff banners."
  printf '%s\n' "4. Execute Phased Launch Calendar (VIP -> Main -> Cyber Monday)"
  printf '   - %s\n' "Give VIPs and email/SMS subscribers 24-48 hours of early access before opening to the general public."
  printf '   - %s\n' "Update ad creative badges ('48 Hours Left', 'Final Hours') and shift budget toward highest-converting Hero SKUs."
  printf '%s\n' "5. Manage Real-Time Pacing & Post-Peak Retention"
  printf '   - %s\n' "Monitor inventory hourly on hero SKUs; swap out sold-out items from ads and landing pages immediately."
  printf '   - %s\n' "Run a post-BFCM 'Thank You + New-Buyer Onboarding' flow in December to convert seasonal bargain hunters into repeat buyers."
    printf '\nRules & Guardrails:\n'
  printf '  * %s\n' "Promo Code Stack Guardrail: Explicitly disable code stacking in cart/checkout before launch."
  printf '  * %s\n' "Pre-Peak Lead Goal: Grow SMS/email VIP list by >= 15-25% in the 30 days preceding Black Friday."
  printf '  * %s\n' "Ad Upload Buffer: Submit all peak-week ad creatives >= 7 days prior to avoid 48-hour review bottlenecks."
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
