# Portfolio server: starts the admin (Django, port 8101) and the site (Next.js, port 3101) in the background.
#   powershell -ExecutionPolicy Bypass -File deploy\start.ps1
$ErrorActionPreference = 'Stop'
$root = (Resolve-Path "$PSScriptRoot\..").Path
$logs = "$root\logs"
New-Item -ItemType Directory -Force $logs | Out-Null

& "$PSScriptRoot\stop.ps1" -Quiet

$node = (Get-Command node).Source
$py = "$root\backend\.venv\Scripts\python.exe"
$procs = @(
    @{ name = 'admin'; file = $py;   dir = "$root\backend"; args = '-m waitress --listen=127.0.0.1:8101 --threads=4 config.wsgi:application' },
    @{ name = 'site';  file = $node; dir = $root;           args = 'node_modules\next\dist\bin\next start -p 3101 -H 127.0.0.1' }
)
$env:PYTHONIOENCODING = 'utf-8'
$pids = @()
foreach ($p in $procs) {
    $proc = Start-Process -FilePath $p.file -ArgumentList $p.args -WorkingDirectory $p.dir -WindowStyle Hidden -PassThru `
        -RedirectStandardOutput "$logs\$($p.name).log" -RedirectStandardError "$logs\$($p.name).err.log"
    $pids += "$($p.name)=$($proc.Id)"
    Write-Host ("{0,-6} started (PID {1})" -f $p.name, $proc.Id)
    if ($p.name -eq 'admin') { Start-Sleep -Seconds 3 }   # the site reads its content from the admin
}
$pids | Set-Content "$logs\pids.txt"

Start-Sleep -Seconds 6
try {
    $r = Invoke-WebRequest -UseBasicParsing -TimeoutSec 20 'http://127.0.0.1:3101/portfolio/uz'
    Write-Host "Check: $($r.StatusCode)" -ForegroundColor Green
} catch {
    Write-Host "Check failed - see logs\site.err.log and logs\admin.err.log" -ForegroundColor Red
}
Write-Host @"

Site (this computer):  http://127.0.0.1:3101/portfolio
Admin (this computer): http://127.0.0.1:8101/admin/
Stop: powershell -ExecutionPolicy Bypass -File deploy\stop.ps1
"@
