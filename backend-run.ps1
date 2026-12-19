Set-Location C:\ClientFlow\backend
.\venv\Scripts\Activate.ps1

while ($true) {
    Write-Host "Starting backend on http://127.0.0.1:8000" -ForegroundColor Green
    python -m uvicorn app.main:app --port 8000
    Write-Host "Backend stopped. Restarting in 3 seconds..." -ForegroundColor Yellow
    Start-Sleep -Seconds 3
}