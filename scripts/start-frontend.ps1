# =============================================================================
# EduSphere ERP - Frontend Startup Script (Windows PowerShell)
# Usage: .\scripts\start-frontend.ps1
# =============================================================================
$ErrorActionPreference = "Stop"

$projectRoot = Split-Path -Parent $PSScriptRoot
$frontendDir = Join-Path $projectRoot "frontend"

if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
  Write-Error "Node.js is not installed or not available in PATH."
  exit 1
}

# Load ONLY public VITE_* variables from root .env if present (never expose backend secrets)
$rootEnv = Join-Path $projectRoot ".env"
if (Test-Path -LiteralPath $rootEnv) {
  foreach ($rawLine in Get-Content -LiteralPath $rootEnv) {
    $line = $rawLine.Trim()
    if ($line.StartsWith("VITE_")) {
      $eqIdx = $line.IndexOf("=")
      if ($eqIdx -gt 0) {
        $key = $line.Substring(0, $eqIdx).Trim()
        $val = $line.Substring($eqIdx + 1).Trim().Trim('"').Trim("'")
        [System.Environment]::SetEnvironmentVariable($key, $val, "Process")
      }
    }
  }
}

Push-Location -LiteralPath $frontendDir
try {
  if (-not (Test-Path -LiteralPath (Join-Path $frontendDir "node_modules"))) {
    Write-Host "Installing frontend dependencies..." -ForegroundColor Yellow
    & npm install
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
  }

  Write-Host "Starting EduSphere React Frontend on http://localhost:5173 ..." -ForegroundColor Cyan
  & npm run dev
  exit $LASTEXITCODE
} finally {
  Pop-Location
}

