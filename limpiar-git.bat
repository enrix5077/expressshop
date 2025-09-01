@echo off
echo ===================================================
echo LIMPIEZA DE REPOSITORIO GIT PARA GITHUB
echo ===================================================
echo.

echo Este script eliminará node_modules del historial de Git
echo y otros archivos grandes que están bloqueando el push.
echo.
echo ADVERTENCIA: Este proceso modificará el historial de Git.
echo.
pause

echo.
echo 1. Eliminando node_modules del índice de Git...
git rm -r --cached node_modules
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] No se pudo eliminar node_modules del índice.
    echo Puede que ya esté eliminado o no exista.
)

echo.
echo 2. Asegurando que node_modules esté en .gitignore...
findstr /c:"node_modules" .gitignore >nul
if %ERRORLEVEL% NEQ 0 (
    echo node_modules/ >> .gitignore
    echo [OK] node_modules añadido a .gitignore
) else (
    echo [OK] node_modules ya está en .gitignore
)

echo.
echo 3. Eliminando archivo grande específico...
git rm --cached "node_modules/@next/swc-win32-x64-msvc/next-swc.win32-x64-msvc.node"
if %ERRORLEVEL% NEQ 0 (
    echo [INFO] El archivo específico no se encontró en el índice.
)

echo.
echo 4. Haciendo commit de los cambios...
git commit -m "Eliminar node_modules y archivos grandes del repositorio"

echo.
echo 5. Estado actual del repositorio:
git status

echo.
echo Proceso de limpieza completado.
echo Ahora puedes intentar hacer push con el comando:
echo git push -u origin main
echo.
pause
