# =============================================================================
# EduSphere ERP - Service Health Verification Script (Windows PowerShell)
# Usage: .\scripts\check-health.ps1
# =============================================================================
$ErrorActionPreference = "Continue"

$backendPort = if ($env:SERVER_PORT) { $env:SERVER_PORT } else { "8080" }
$endpoints = @(
  @{ Name = "Actuator Health"; Url = "http://localhost:$backendPort/actuator/health" },
  @{ Name = "System Status API"; Url = "http://localhost:$backendPort/api/v1/system/status" },
  @{ Name = "OpenAPI Spec"; Url = "http://localhost:$backendPort/v3/api-docs" },
  @{ Name = "Frontend Dev Server"; Url = "http://localhost:5173" }
)

Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host " EduSphere ERP - Live Health Probes" -ForegroundColor Cyan
Write-Host "==========================================================" -ForegroundColor Cyan

$failed = $false
foreach ($ep in $endpoints) {
  try {
    $resp = Invoke-WebRequest -Uri $ep.Url -Method Get -TimeoutSec 5 -UseBasicParsing
    Write-Host ("[UP]   {0,-22} ({1}) -> HTTP {2}" -f $ep.Name, $ep.Url, $resp.StatusCode) -ForegroundColor Green
  } catch {
    Write-Host ("[DOWN] {0,-22} ({1}) -> {2}" -f $ep.Name, $ep.Url, $_.Exception.Message) -ForegroundColor Red
    $failed = $true
  }
}

if ($failed) {
  exit 1
}
exit 0

