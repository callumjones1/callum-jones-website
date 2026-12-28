# Sets up a daily Google Scholar citation update on this Windows PC. The Mac version is
# setup-daily-citations.command. Needs Node and Git. Run it once:
#   powershell -ExecutionPolicy Bypass -File scripts\setup-daily-citations.ps1
# To turn it off again, add: -Remove
#
# It runs at 9am, with a second try at 2pm, and stops for the day once Scholar has answered.
# If the PC is off or asleep at those times, it runs once it is back on. New counts are pushed to
# GitHub, which publishes them. It works in its own copy of the site, never in this folder.
param([switch]$Remove)

$Task = 'Callum D. Jones site - daily citations'
$Dir = Join-Path $env:LOCALAPPDATA 'callumdjones-citations'
$Site = Join-Path $Dir 'site'
$Run = Join-Path $Dir 'run.ps1'
$Log = Join-Path $Dir 'log.txt'
$Done = Join-Path $Dir 'last-success'
$Repo = 'https://github.com/callumjones1/callum-jones-website.git'
$env:GIT_TERMINAL_PROMPT = '0'

function Stop-Setup($Why) { Write-Host "`nNOT SET UP: $Why"; exit 1 }

if ($Remove) {
  Unregister-ScheduledTask -TaskName $Task -Confirm:$false -ErrorAction SilentlyContinue
  Write-Host "Daily citation updates are off. Its files are still in: $Dir"
  exit 0
}

foreach ($Tool in 'node', 'git') {
  if (-not (Get-Command $Tool -ErrorAction SilentlyContinue)) { Stop-Setup "$Tool is not installed." }
}
New-Item -ItemType Directory -Force $Dir | Out-Null

Write-Host '1/3  Getting a copy of the site...'
if (-not (Test-Path (Join-Path $Site '.git'))) {
  git clone -q --depth 1 --branch main $Repo $Site
  if ($LASTEXITCODE) { Stop-Setup 'could not copy the site from GitHub.' }
}

Write-Host '2/3  Checking this PC can publish to GitHub...'
git -C $Site fetch -q --depth 1 origin main
if ($LASTEXITCODE) { Stop-Setup 'could not reach GitHub.' }
git -C $Site reset -q --hard origin/main
git -C $Site push -q --dry-run origin HEAD:main
if ($LASTEXITCODE) { Stop-Setup "GitHub did not accept this PC's login. Push once from this PC, then try again." }

@'
# Written by scripts/setup-daily-citations.ps1. Run by Task Scheduler.
$env:GIT_TERMINAL_PROMPT = '0'
$env:GCM_INTERACTIVE = 'never'
$Site = Join-Path $PSScriptRoot 'site'
$Done = Join-Path $PSScriptRoot 'last-success'
$Today = Get-Date -Format 'yyyy-MM-dd'
function Write-Log($Text) { Add-Content -Path (Join-Path $PSScriptRoot 'log.txt') -Value $Text -Encoding UTF8 }

if ((Test-Path $Done) -and (Get-Content $Done -TotalCount 1) -eq $Today) { exit 0 }
Write-Log "--- $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')"

# Never go on if this is not the separate copy.
if (-not (Test-Path (Join-Path $Site '.git'))) { Write-Log 'FAILED: the copy of the site is missing'; exit 1 }
Set-Location $Site
git fetch -q --depth 1 origin main
if ($LASTEXITCODE) { Write-Log 'FAILED: could not get the latest site'; exit 1 }
git reset -q --hard origin/main
if ($LASTEXITCODE) { Write-Log 'FAILED: could not get the latest site'; exit 1 }

$Result = @(node scripts/update-citations.mjs 2>&1 | ForEach-Object { "$_" })
if ($LASTEXITCODE) { Write-Log "FAILED: $($Result -join ' ')"; exit 1 }
Write-Log $Result[-1]
if ($Result -match 'not updated') { exit 1 }

git diff --quiet data/citations.json
if ($LASTEXITCODE) {
  git -c user.name=callumjones1 -c user.email=callumjones1@users.noreply.github.com commit -q -m 'Update citation counts' data/citations.json
  if ($LASTEXITCODE) { Write-Log 'FAILED: could not commit'; exit 1 }
  git push -q origin HEAD:main
  if ($LASTEXITCODE) { Write-Log 'FAILED: could not publish'; exit 1 }
  Write-Log 'Published new counts'
}
Set-Content -Path $Done -Value $Today
'@ | Set-Content -Path $Run -Encoding UTF8

Write-Host '3/3  Turning it on and doing the first update...'
Remove-Item $Done -ErrorAction SilentlyContinue
try {
  # conhost --headless keeps a window from flashing up each time.
  $Action = New-ScheduledTaskAction -Execute 'conhost.exe' -Argument "--headless powershell.exe -NoProfile -NonInteractive -ExecutionPolicy Bypass -File `"$Run`""
  $Triggers = @((New-ScheduledTaskTrigger -Daily -At '09:00'), (New-ScheduledTaskTrigger -Daily -At '14:00'))
  $Settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -RunOnlyIfNetworkAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -ExecutionTimeLimit (New-TimeSpan -Minutes 10)
  Register-ScheduledTask -TaskName $Task -Action $Action -Trigger $Triggers -Settings $Settings -Description 'Updates Google Scholar citation counts on callumdjones.com' -Force -ErrorAction Stop | Out-Null
  Start-ScheduledTask -TaskName $Task -ErrorAction Stop
} catch { Stop-Setup "Windows would not schedule it. $_" }
for ($i = 0; $i -lt 45 -and -not (Test-Path $Done); $i++) { Start-Sleep 1 }

if (Test-Path $Done) { Write-Host "`nDONE. Citations will now update every day on this PC." }
else { Write-Host "`nIt is scheduled, but the first update has not worked yet. It will try again by itself." }
Write-Host "Latest from the log ($Log):"
Get-Content $Log -Tail 4 -ErrorAction SilentlyContinue
