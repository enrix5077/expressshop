@echo off
echo Ejecutando comandos Git para commit y push...
echo.

echo Agregando archivos modificados...
git add DOCUMENTACION_COMPLETA.md GUIA_GPT5_MINI_IMPLEMENTACION.md .gitignore

echo.
echo Haciendo commit de los cambios...
git commit -m "Reemplazar claves API con placeholders para seguridad"

echo.
echo Estado actual del repositorio:
git status

echo.
echo Intentando push al repositorio remoto...
git push origin main

echo.
echo Proceso completado.
pause
