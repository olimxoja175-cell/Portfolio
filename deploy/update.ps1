# Rebuilds the site after its code has changed (content changes made in the admin need nothing).
#   powershell -ExecutionPolicy Bypass -File deploy\update.ps1
$ErrorActionPreference = 'Stop'
$root = (Resolve-Path "$PSScriptRoot\..").Path
Set-Location $root
New-Item -ItemType Directory -Force "$root\logs" | Out-Null
Set-Content "$root\logs\maintenance" (Get-Date -Format s)
try {
    & "$PSScriptRoot\stop.ps1" -Quiet
    Push-Location "$root\backend"
    & .venv\Scripts\python.exe manage.py migrate --noinput
    & .venv\Scripts\python.exe manage.py collectstatic --noinput | Out-Null
    # The build reads the content from the admin, so the admin runs while it builds.
    $admin = Start-Process -FilePath "$root\backend\.venv\Scripts\python.exe" -ArgumentList '-m waitress --listen=127.0.0.1:8101 config.wsgi:application' -WorkingDirectory "$root\backend" -WindowStyle Hidden -PassThru
    Pop-Location
    Start-Sleep -Seconds 4
    & node node_modules\next\dist\bin\next build
    $failed = $LASTEXITCODE -ne 0
    & taskkill /PID $admin.Id /T /F | Out-Null
    if ($failed) { throw 'build failed' }
} finally {
    Remove-Item "$root\logs\maintenance" -ErrorAction SilentlyContinue
}
& "$PSScriptRoot\start.ps1"
# The build can bring back a stale copy of the admin content; ask the site to drop it.
Start-Sleep -Seconds 3
Push-Location "$root\backend"
& .venv\Scripts\python.exe manage.py shell -c "from portfolio.signals import _ping; _ping()" | Out-Null
Pop-Location
