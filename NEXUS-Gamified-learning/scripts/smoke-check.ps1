$ErrorActionPreference = "Stop"

Write-Host "Running NEXUS smoke checks..."

$root = Split-Path -Parent $PSScriptRoot

$requiredFiles = @(
  "index.html",
  "html-course.html",
  "combat.html",
  "flow-controller.html",
  "system-decomposer.html",
  "code-quest.html",
  "js/app.js",
  "js/html-course.js",
  "js/firebase-config.js",
  "js/auth-sync.js"
)

foreach ($f in $requiredFiles) {
  $p = Join-Path $root $f
  if (-not (Test-Path $p)) {
    throw "Missing required file: $f"
  }
}

$htmlFiles = Get-ChildItem -Path $root -Recurse -File -Include *.html
foreach ($file in $htmlFiles) {
  $raw = Get-Content -Raw -Path $file.FullName
  if ($raw -match "<script[^>]+src=`"js/firebase-config.js`"" -and $raw -notmatch "<script[^>]+src=`"https://www.gstatic.com/firebasejs/[^`"]+firebase-app-compat.js`"") {
    throw "Firebase config loaded without firebase-app-compat SDK in: $($file.FullName)"
  }
}

Write-Host "Smoke checks passed."
