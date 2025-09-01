Write-Host "Iniciando ExpressShop..." -ForegroundColor Green
Write-Host "Puerto: 3000" -ForegroundColor Yellow

try {
    $env:NODE_ENV = "development"
    npx next dev
} catch {
    Write-Host "Error al iniciar el servidor:" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
}
