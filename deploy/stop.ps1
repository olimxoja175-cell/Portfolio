# Portfolio server: stops everything start.ps1 started.
param([switch]$Quiet)
$root = (Resolve-Path "$PSScriptRoot\..").Path
$file = "$root\logs\pids.txt"
if (-not (Test-Path $file)) { if (-not $Quiet) { Write-Host 'Nothing is running' }; return }
foreach ($line in Get-Content $file) {
    $name, $id = $line -split '='
    if (Get-Process -Id $id -ErrorAction SilentlyContinue) {
        & taskkill /PID $id /T /F | Out-Null
        if (-not $Quiet) { Write-Host "$name stopped" }
    }
}
Remove-Item $file -ErrorAction SilentlyContinue
