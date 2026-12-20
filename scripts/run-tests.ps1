# =============================================================================
# EduSphere ERP - Automated Test & Quality Suite Runner (Windows PowerShell)
# Usage: .\scripts\run-tests.ps1 [-FrontendOnly] [-BackendOnly]
# =============================================================================
param(
  [switch]$FrontendOnly,
  [switch]$BackendOnly
)

$ErrorActionPreference = "Stop"
$projectRoot = Split-Path -Parent $PSScriptRoot
$backendDir = Join-Path $projectRoot "backend"
$frontendDir = Join-Path $projectRoot "frontend"

# Load root .env safely into process scope without printing values
$rootEnv = Join-Path $projectRoot ".env"
if (Test-Path -LiteralPath $rootEnv) {
  foreach ($rawLine in Get-Content -LiteralPath $rootEnv) {
    $line = $rawLine.Trim()
    if ([string]::IsNullOrWhiteSpace($line) -or $line.StartsWith("#")) { continue }
    $eqIdx = $line.IndexOf("=")
    if ($eqIdx -gt 0) {
      $key = $line.Substring(0, $eqIdx).Trim()
      $val = $line.Substring($eqIdx + 1).Trim().Trim('"').Trim("'")
      [System.Environment]::SetEnvironmentVariable($key, $val, "Process")
    }
  }
}

if (-not $FrontendOnly) {
  Write-Host "=== Running Backend Automated Tests (Profile: test -> edusphere_test_db) ===" -ForegroundColor Cyan
  if (-not $env:JAVA_HOME -or -not (Test-Path (Join-Path $env:JAVA_HOME "bin\java.exe"))) {
    $searchRoots = @("C:\Program Files\Java", "D:\softwares")
    foreach ($root in $searchRoots) {
      if (Test-Path $root) {
        $candidate = Get-ChildItem $root -Directory -ErrorAction SilentlyContinue | Where-Object { $_.Name -like "jdk-21*" } | Select-Object -First 1
        if ($candidate -and (Test-Path (Join-Path $candidate.FullName "bin\java.exe"))) {
          $env:JAVA_HOME = $candidate.FullName
          break
        }
      }
    }
    if ((-not $env:JAVA_HOME -or -not (Test-Path (Join-Path $env:JAVA_HOME "bin\java.exe"))) -and (Test-Path "D:\softwares\intellij\IntelliJ IDEA 2026.3.2\jbr\bin\java.exe")) {
      Write-Warning "JDK 21 not found at JAVA_HOME; using bundled OpenJDK at 'D:\softwares\intellij\IntelliJ IDEA 2026.3.2\jbr' (compiles --release 21)."
      $env:JAVA_HOME = "D:\softwares\intellij\IntelliJ IDEA 2026.3.2\jbr"
    }
    if ($env:JAVA_HOME -and (Test-Path (Join-Path $env:JAVA_HOME "bin\java.exe"))) {
      $env:PATH = "$($env:JAVA_HOME)\bin;$env:PATH"
    }
  }

  Push-Location -LiteralPath $backendDir
  try {
    & ".\mvnw.cmd" test
    if ($LASTEXITCODE -ne 0) {
      Write-Error "Backend tests failed with exit code $LASTEXITCODE"
      exit $LASTEXITCODE
    }
  } finally {
    Pop-Location
  }
}

if (-not $BackendOnly) {
  Write-Host "`n=== Running Frontend Lint, Typecheck, Tests, and Production Build ===" -ForegroundColor Cyan
  Push-Location -LiteralPath $frontendDir
  try {
    & npm run lint
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

    & npm run typecheck
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

    & npm run test
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

    & npm run build
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
  } finally {
    Pop-Location
  }
}

Write-Host "`nAll requested test and quality checks passed successfully." -ForegroundColor Green
exit 0

