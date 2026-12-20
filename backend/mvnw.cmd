<# : batch portion
@REM ----------------------------------------------------------------------------
@REM Apache Maven Wrapper startup script (Windows PowerShell + CMD polyglot)
@REM ----------------------------------------------------------------------------
@IF "%MAVEN_BATCH_ECHO%"=="on" ECHO %MAVEN_BATCH_ECHO%
@SETLOCAL
@SET "_WRAPPER_BATCH=%~f0"
@SET "_WRAPPER_DIR=%~dp0"
@POWERSHELL.EXE -NoProfile -ExecutionPolicy Bypass -Command "& ([ScriptBlock]::Create([System.IO.File]::ReadAllText($Env:_WRAPPER_BATCH))) @args" -- %*
@EXIT /B %ERRORLEVEL%
#>

$ErrorActionPreference = "Stop"
$wrapperDir = $Env:_WRAPPER_DIR
$propsPath = Join-Path $wrapperDir ".mvn\wrapper\maven-wrapper.properties"
if (-not (Test-Path -LiteralPath $propsPath)) {
  Write-Error "Cannot find $propsPath"
  exit 1
}

$distributionUrl = $null
foreach ($line in Get-Content -LiteralPath $propsPath) {
  if ($line -match "^\s*distributionUrl\s*=\s*(.+)$") {
    $distributionUrl = ($Matches[1].Trim() -replace "\\:", ":")
  }
}
if (-not $distributionUrl) {
  Write-Error "distributionUrl is missing in $propsPath"
  exit 1
}

$m2UserHome = if ($Env:MAVEN_USER_HOME) { $Env:MAVEN_USER_HOME } else { Join-Path $HOME ".m2" }
$zipName = [System.IO.Path]::GetFileName($distributionUrl)
$distsParent = Join-Path $m2UserHome "wrapper\dists\$($zipName -replace '\.zip$','')"

$mvnCmd = $null
if (Test-Path -LiteralPath $distsParent) {
  $found = Get-ChildItem -LiteralPath $distsParent -Recurse -Filter "mvn.cmd" -ErrorAction SilentlyContinue | Select-Object -First 1
  if ($found) {
    $mvnCmd = $found.FullName
  }
}

if (-not $mvnCmd) {
  $sha = [System.BitConverter]::ToString(
    [System.Security.Cryptography.SHA256]::Create().ComputeHash([System.Text.Encoding]::UTF8.GetBytes($distributionUrl))
  ).Replace("-", "").ToLowerInvariant().Substring(0, 16)
  $targetDir = Join-Path $distsParent $sha
  New-Item -ItemType Directory -Path $targetDir -Force | Out-Null
  $zipFile = Join-Path $targetDir $zipName
  Write-Host "Downloading Apache Maven from $distributionUrl ..."
  [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
  Invoke-WebRequest -Uri $distributionUrl -OutFile $zipFile -UseBasicParsing
  Expand-Archive -LiteralPath $zipFile -DestinationPath $targetDir -Force
  $found = Get-ChildItem -LiteralPath $targetDir -Recurse -Filter "mvn.cmd" | Select-Object -First 1
  if (-not $found) {
    Write-Error "Failed to locate mvn.cmd after extracting $zipFile"
    exit 1
  }
  $mvnCmd = $found.FullName
}

& $mvnCmd @args
exit $LASTEXITCODE
