# Copies this project's Claude Code session transcripts (JSONL) into
# <central>\transcripts\<repo folder name>\   (default central = ~\claude-telemetry)
# Usage: .\telemetry\archive-transcripts.ps1          (label defaults to the repo folder name)
param([string]$Label)

$root = Split-Path -Parent $PSScriptRoot
if (-not $Label) { $Label = Split-Path -Leaf $root }
$central = if ($env:TELEMETRY_DIR) { $env:TELEMETRY_DIR } else { Join-Path $env:USERPROFILE "claude-telemetry" }

$slug = ($root -replace '[^A-Za-z0-9]', '-')
$src = Get-ChildItem "$env:USERPROFILE\.claude\projects" -Directory |
  Where-Object { $_.Name -ieq $slug } | Select-Object -First 1
if (-not $src) { throw "No transcript folder found for $root (looked for $slug)" }

$dst = Join-Path $central "transcripts\$Label"
New-Item -ItemType Directory -Force $dst | Out-Null
Copy-Item "$($src.FullName)\*.jsonl" $dst -Force
# per-session folders hold subagent transcripts
Get-ChildItem $src.FullName -Directory | Where-Object { $_.Name -ne "memory" } |
  ForEach-Object { Copy-Item $_.FullName $dst -Recurse -Force }
Write-Host "Archived $((Get-ChildItem $dst -Filter *.jsonl).Count) transcript(s) to $dst"
