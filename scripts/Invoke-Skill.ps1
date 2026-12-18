<#
.SYNOPSIS
PowerShell runner for standalone skill repository gro-seasonal-blackfriday-promo-plan.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/gro-seasonal-blackfriday-promo-plan'
)

$ErrorActionPreference = 'Stop'
$SkillId = '349'
$SkillSlug = 'gro-seasonal-blackfriday-promo-plan'
$RepoUrl = 'https://github.com/vbc-official/gro-seasonal-blackfriday-promo-plan.git'

$RequiredInputs = @(
    @{ Field = 'Revenue Target & Margin Floor'; Detail = 'Peak-period revenue goal, SKU-level gross margins, and inventory depth (hero vs. overstock SKUs).' },
    @{ Field = 'Historical Peak Benchmarks'; Detail = 'Prior year''s daily traffic, CVR, AOV, CPM, and email/SMS revenue share.' },
    @{ Field = 'Channel & Tech Stack'; Detail = 'Ad accounts, ESP/SMS, ecommerce platform, and fulfillment cut-off dates.' },
    @{ Field = 'Creative & Promo Calendar'; Detail = 'VIP early-access dates, main sale window, Cyber Monday extension, and code-freeze deadlines.' }
)
$Checklist = @(
    'T-6 Weeks to T+1 Week master execution timeline with owners.',
    'Margin-tested offer architecture and code-stacking QA sign-off.',
    'VIP early-access + main-event email/SMS/ad creative matrix.',
    'Peak-weekend hourly war-room monitoring checklist (inventory, site speed, MER, CPA).'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'End-to-End Peak Season and Black Friday Promotion Execution Plan'
            Category = 'Growth, Paid Ads & CRO'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
