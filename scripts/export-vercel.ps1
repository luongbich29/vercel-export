$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $MyInvocation.MyCommand.Path | Split-Path -Parent
$outDir = Join-Path $root "vercel-export"

if (Test-Path $outDir) {
  Remove-Item -Recurse -Force $outDir
}

New-Item -ItemType Directory -Path $outDir | Out-Null

$excludeDirs = @(
  "node_modules",
  ".expo",
  "dist",
  "web-build"
)

Get-ChildItem -Path $root -Force | ForEach-Object {
  $name = $_.Name
  if ($excludeDirs -contains $name) { return }
  if ($name -eq "vercel-export") { return }
  Copy-Item -Recurse -Force -Path $_.FullName -Destination (Join-Path $outDir $name)
}

Write-Host "Exported project to: $outDir"
Write-Host "Next:"
Write-Host "  cd `"$outDir`""
Write-Host "  npm ci"
Write-Host "  npm run build:web"

