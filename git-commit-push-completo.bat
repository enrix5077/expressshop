@echo off
echo ===================================================
echo SCRIPT DE COMMIT Y PUSH SEGURO PARA GITHUB
echo ===================================================
echo.

echo Verificando si quedan claves API reales...
findstr /s /i /m "sk-proj-" *.md *.js *.ts *.json
if %ERRORLEVEL% EQU 0 (
    echo [ADVERTENCIA] Se encontraron posibles claves API reales!
    echo Por favor, revisa los archivos antes de continuar.
    pause
    exit /b 1
)

echo [OK] No se encontraron claves API reales.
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
if %ERRORLEVEL% EQU 0 (
    echo [ÉXITO] Push completado correctamente!
) else (
    echo [ERROR] Hubo un problema con el push.
    echo Puede ser necesario configurar el repositorio remoto:
    echo git remote add origin https://github.com/tu-usuario/tu-repositorio.git
)

echo.
echo Proceso completado.
pause
