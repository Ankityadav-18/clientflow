Set-Location C:\ClientFlow\frontend

while ($true) {
    Write-Host "Starting frontend on http://127.0.0.1:5173" -ForegroundColor Green
    npm run dev
    Write-Host "Frontend stopped. Restarting in 3 seconds..." -ForegroundColor Yellow
    Start-Sleep -Seconds 3
}