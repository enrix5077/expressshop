# Eliminar archivo grande específico del historial de Git
Write-Host "Eliminando el archivo grande específico del historial de Git..." -ForegroundColor Yellow
git filter-branch --force --index-filter "git rm --cached --ignore-unmatch node_modules/@next/swc-win32-x64-msvc/next-swc.win32-x64-msvc.node" --prune-empty --tag-name-filter cat -- --all

# Limpiar referencias y objetos antiguos
Write-Host "`nLimpiando referencias y objetos antiguos..." -ForegroundColor Yellow
git for-each-ref --format="delete %(refname)" refs/original | git update-ref --stdin
git reflog expire --expire=now --all
git gc --aggressive --prune=now

# Forzar push
Write-Host "`nForzando push al repositorio remoto..." -ForegroundColor Yellow
git push -u origin main --force

Write-Host "`nProceso completado." -ForegroundColor Green
pause
