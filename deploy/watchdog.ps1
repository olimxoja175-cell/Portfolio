# Portfolio watchdog: starts the server and checks it every minute; restarts it if a part has stopped.
# The Startup folder runs this hidden when Windows starts (see autostart.ps1).
$root = (Resolve-Path "$PSScriptRoot\..").Path
$logs = "$root\logs"
New-Item -ItemType Directory -Force $logs | Out-Null
$log = "$logs\watchdog.log"
function Write-Log($text) { "[$(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')] $text" | Out-File $log -Append -Encoding utf8 }

$mutex = New-Object Threading.Mutex($false, 'Global\PortfolioWatchdog')
if (-not $mutex.WaitOne(0)) { return }

Start-Sleep -Seconds 30
Write-Log 'Watchdog started'
& "$PSScriptRoot\start.ps1" *> "$logs\start.log"

while ($true) {
    Start-Sleep -Seconds 60
    if (Test-Path "$logs\maintenance") { continue }   # update.ps1 is rebuilding
    $dead = @()
    if (Test-Path "$logs\pids.txt") {
        foreach ($line in Get-Content "$logs\pids.txt") {
            $name, $id = $line -split '='
            if (-not (Get-Process -Id $id -ErrorAction SilentlyContinue)) { $dead += $name }
        }
    } else { $dead += 'all' }
    if (-not $dead) {
        try { Invoke-WebRequest -UseBasicParsing -TimeoutSec 20 'http://127.0.0.1:3101/portfolio/uz' | Out-Null }
        catch { $dead += 'check' }
    }
    if ($dead) {
        Write-Log "Stopped: $($dead -join ', '). Restarting."
        & "$PSScriptRoot\start.ps1" *> "$logs\start.log"
    }
}
