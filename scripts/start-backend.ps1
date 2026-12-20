# =============================================================================
# EduSphere ERP - Backend Startup Script (Windows PowerShell)
# Loads environment variables safely from .env and starts Spring Boot via Maven Wrapper.
# Usage: .\scripts\start-backend.ps1
# =============================================================================
$ErrorActionPreference = "Stop"

$projectRoot = Split-Path -Parent $PSScriptRoot
$backendDir = Join-Path $projectRoot "backend"

function Import-DotEnv([string]$FilePath) {
  if (-not (Test-Path -LiteralPath $FilePath)) {
    return $false
  }
  foreach ($rawLine in Get-Content -LiteralPath $FilePath) {
    $line = $rawLine.Trim()
    if ([string]::IsNullOrWhiteSpace($line) -or $line.StartsWith("#")) {
      continue
    }
    $eqIdx = $line.IndexOf("=")
    if ($eqIdx -gt 0) {
      $key = $line.Substring(0, $eqIdx).Trim()
      $val = $line.Substring($eqIdx + 1).Trim().Trim('"').Trim("'")
      [System.Environment]::SetEnvironmentVariable($key, $val, "Process")
    }
  }
  return $true
}

$loadedRoot = Import-DotEnv (Join-Path $projectRoot ".env")
$loadedBackend = Import-DotEnv (Join-Path $backendDir ".env")
if (-not ($loadedRoot -or $loadedBackend)) {
  Write-Warning "No .env file found in workspace root or backend/. Relying on current shell environment variables."
}

# Validate Java (JDK 21 preferred; falls back to local OpenJDK if JAVA_HOME is missing)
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

if (-not $env:JAVA_HOME -or -not (Test-Path (Join-Path $env:JAVA_HOME "bin\java.exe"))) {
  Write-Error "JDK 21 is not available at JAVA_HOME ('$($env:JAVA_HOME)'). Please install JDK 21 and set JAVA_HOME."
  exit 1
}

# Validate Database Listener
$dbPort = if ($env:DB_PORT) { [int]$env:DB_PORT } else { 3306 }
if (-not (Get-NetTCPConnection -LocalPort $dbPort -State Listen -ErrorAction SilentlyContinue)) {
  Write-Error "Database server is not listening on port $dbPort. Please start MySQL/MariaDB in XAMPP first."
  exit 1
}

# Adjust relative STORAGE_PATH when running from backend/ directory
if (-not $env:STORAGE_PATH -or $env:STORAGE_PATH -eq "./storage/uploads") {
  $env:STORAGE_PATH = (Join-Path $projectRoot "storage\uploads")
}
if (-not $env:STORAGE_TEMP_PATH) {
  $env:STORAGE_TEMP_PATH = (Join-Path $projectRoot "storage\temp")
}

Write-Host "Starting EduSphere Spring Boot Backend on port $(if ($env:SERVER_PORT) { $env:SERVER_PORT } else { 8080 })..." -ForegroundColor Cyan
Push-Location -LiteralPath $backendDir
try {
  & ".\mvnw.cmd" spring-boot:run
  exit $LASTEXITCODE
} finally {
  Pop-Location
}

