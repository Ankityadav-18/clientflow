# Purane processes band karo (port 8000 aur 5173)
foreach ($port in 8000, 5173) {
    Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue |
        Where-Object { $_.OwningProcess -ne 0 } |
        ForEach-Object { Stop-Process -Id $_.OwningProcess -Force -ErrorAction SilentlyContinue }
}

Start-Sleep -Seconds 2

Start-Process powershell -ArgumentList '-NoExit', '-File', 'C:\ClientFlow\backend-run.ps1'
Start-Process powershell -ArgumentList '-NoExit', '-File', 'C:\ClientFlow\frontend-run.ps1'