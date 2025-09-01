# Script para reiniciar el repositorio y hacer push limpio
Write-Host "Reiniciando el repositorio para eliminar archivos grandes..." -ForegroundColor Yellow

# Crear un nuevo branch temporal sin historial
Write-Host "`nCreando branch temporal limpio..." -ForegroundColor Yellow
git checkout --orphan temp_branch

# Añadir todos los archivos actuales
Write-Host "`nAñadiendo archivos al nuevo branch..." -ForegroundColor Yellow
git add .

# Hacer commit
Write-Host "`nHaciendo commit inicial..." -ForegroundColor Yellow
git commit -m "Commit inicial limpio"

# Borrar la rama main
Write-Host "`nBorrando rama main antigua..." -ForegroundColor Yellow
git branch -D main

# Renombrar la rama temporal a main
Write-Host "`nRenombrando rama temporal a main..." -ForegroundColor Yellow
git branch -m main

# Forzar push
Write-Host "`nForzando push al repositorio remoto..." -ForegroundColor Yellow
git push -f origin main

Write-Host "`nProceso completado." -ForegroundColor Green
