# Makes the portfolio start by itself when Windows starts (Startup folder, no admin rights needed).
#   Install: powershell -ExecutionPolicy Bypass -File deploy\autostart.ps1
#   Remove:  powershell -ExecutionPolicy Bypass -File deploy\autostart.ps1 -Remove
param([switch]$Remove)
$vbs = Join-Path ([Environment]::GetFolderPath('Startup')) 'Portfolio_server.vbs'
if ($Remove) { Remove-Item $vbs -ErrorAction SilentlyContinue; Write-Host 'Autostart removed'; return }
$watch = "$PSScriptRoot\watchdog.ps1"
$text = @"
' Starts the portfolio server (with its watchdog) completely hidden.
Set WshShell = CreateObject("WScript.Shell")
WshShell.Run "powershell.exe -NoProfile -WindowStyle Hidden -ExecutionPolicy Bypass -File ""$watch""", 0, False
"@
[IO.File]::WriteAllText($vbs, $text, [Text.Encoding]::ASCII)
Write-Host "Done: $vbs"
