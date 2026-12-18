<#
.SYNOPSIS
PowerShell runner for standalone skill repository str-annual-operating-plan-budget.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/str-annual-operating-plan-budget'
)

$ErrorActionPreference = 'Stop'
$SkillId = '389'
$SkillSlug = 'str-annual-operating-plan-budget'
$RepoUrl = 'https://github.com/vbc-official/str-annual-operating-plan-budget.git'

$RequiredInputs = @(
    @{ Field = 'Strategic OKRs & Revenue Target'; Detail = 'Board-approved annual ARR, gross margin, and ending cash/EBITDA targets.' },
    @{ Field = 'Trailing 12M Actuals'; Detail = 'Departmental P&L history, vendor contracts, and current headcount roster.' },
    @{ Field = 'Departmental Requests'; Detail = 'Proposed headcount, software, contractor, and program spend from each VP/lead.' },
    @{ Field = 'Cash & Runway Constraints'; Detail = 'Minimum cash floor and target Burn Multiple or operating margin guardrail.' }
)
$Checklist = @(
    'Board-ready Annual Operating Plan (AOP) summary and quarterly milestones',
    'Departmental budget envelopes (R&D, S&M, G&A) with role-level hiring gates',
    'Spend approval authority matrix',
    'Monthly Budget-vs-Actuals (BvA) variance template'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Building an Annual Operating Plan (AOP) with Departmental Budgets'
            Category = 'Startup, SaaS & Business Finance'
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
