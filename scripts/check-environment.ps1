# =============================================================================
# EduSphere ERP - Development Environment Verification Script (Windows PowerShell)
# Usage: .\scripts\check-environment.ps1
# =============================================================================
$ErrorActionPreference = "Continue"

$projectRoot = Split-Path -Parent $PSScriptRoot
Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host " EduSphere ERP - Environment Verification" -ForegroundColor Cyan
Write-Host " Workspace: $projectRoot" -ForegroundColor Cyan
Write-Host "==========================================================" -ForegroundColor Cyan

$hasFailures = $false

function Write-CheckResult([string]$Name, [bool]$Passed, [string]$Details) {
  if ($Passed) {
    Write-Host ("[PASS] {0,-24} : {1}" -f $Name, $Details) -ForegroundColor Green
  } else {
    Write-Host ("[FAIL] {0,-24} : {1}" -f $Name, $Details) -ForegroundColor Red
    $script:hasFailures = $true
  }
}

# 1. Java 21 Check
$javaExe = $null
if ($env:JAVA_HOME -and (Test-Path (Join-Path $env:JAVA_HOME "bin\java.exe"))) {
  $javaExe = Join-Path $env:JAVA_HOME "bin\java.exe"
} elseif (Get-Command java -ErrorAction SilentlyContinue) {
  $javaExe = (Get-Command java).Source
} elseif (Test-Path "D:\softwares\intellij\IntelliJ IDEA 2026.3.2\jbr\bin\java.exe") {
  $javaExe = "D:\softwares\intellij\IntelliJ IDEA 2026.3.2\jbr\bin\java.exe"
}

if ($javaExe) {
  $javaVerOut = & $javaExe -version 2>&1 | Out-String
  $firstLine = ($javaVerOut -split "`r?`n")[0].Trim()
  $isJava21Plus = $javaVerOut -match '\"(2[1-9])(\.|\")' -or $javaVerOut -match ' (2[1-9])(\.| )'
  Write-CheckResult "Java 21+ (JDK)" $isJava21Plus "$firstLine ($javaExe)"
} else {
  Write-CheckResult "Java 21+ (JDK)" $false "JDK 21+ not found. Install JDK 21 and set JAVA_HOME."
}

# 2. Node.js Check
if (Get-Command node -ErrorAction SilentlyContinue) {
  $nodeVer = (& node -v).Trim()
  Write-CheckResult "Node.js" $true $nodeVer
} else {
  Write-CheckResult "Node.js" $false "Node.js is not installed or not in PATH."
}

# 3. npm Check
if (Get-Command npm -ErrorAction SilentlyContinue) {
  $npmVer = (& npm -v).Trim()
  Write-CheckResult "npm" $true "v$npmVer"
} else {
  Write-CheckResult "npm" $false "npm is not installed or not in PATH."
}

# 4. Git Check
if (Get-Command git -ErrorAction SilentlyContinue) {
  $gitVer = (& git --version).Trim()
  Write-CheckResult "Git" $true $gitVer
} else {
  Write-CheckResult "Git" $false "Git is not installed or not in PATH."
}

# 5. Database Port Check (Default 3306)
$dbPort = if ($env:DB_PORT) { [int]$env:DB_PORT } else { 3306 }
$dbListening = Get-NetTCPConnection -LocalPort $dbPort -State Listen -ErrorAction SilentlyContinue
if ($dbListening) {
  Write-CheckResult "Database Port ($dbPort)" $true "XAMPP MySQL/MariaDB is listening on port $dbPort"
} else {
  Write-CheckResult "Database Port ($dbPort)" $false "No database listener on port $dbPort. Start MySQL/MariaDB in XAMPP."
}

# 6. Application Ports (8080 & 5173)
foreach ($port in @(8080, 5173)) {
  $inUse = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue
  if ($inUse) {
    Write-Host ("[INFO] Port {0,-19} : Currently in use (PID {1})" -f $port, ($inUse | Select-Object -First 1).OwningProcess) -ForegroundColor Yellow
  } else {
    Write-CheckResult "Port $port Available" $true "Free"
  }
}

# 7. Environment Configuration Check (never prints secret values)
$envFile = Join-Path $projectRoot ".env"
if (Test-Path $envFile) {
  Write-CheckResult ".env Configuration" $true "Found at .env (values hidden)"
} else {
  Write-Host "[WARN] .env Configuration       : Missing .env file. Copy .env.example to .env and configure DB passwords." -ForegroundColor Yellow
}

if ($hasFailures) {
  Write-Host "`nEnvironment verification finished with missing requirements." -ForegroundColor Red
  exit 1
}

Write-Host "`nAll required environment checks passed." -ForegroundColor Green
exit 0

