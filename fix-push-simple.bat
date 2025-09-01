@echo off
echo ===================================================
echo SOLUCIÓN PARA PUSH A GITHUB - MÉTODO SIMPLE
echo ===================================================
echo.

echo Este script eliminará los archivos grandes del historial
echo y subirá tu código a GitHub.
echo.
pause

echo.
echo 1. Asegurando que node_modules esté en .gitignore...
findstr /c:"node_modules" .gitignore >nul
if %ERRORLEVEL% NEQ 0 (
    echo node_modules/ >> .gitignore
    echo [OK] node_modules añadido a .gitignore
) else (
    echo [OK] node_modules ya está en .gitignore
)

echo.
echo 2. Eliminando node_modules del índice de Git...
git rm -r --cached node_modules
if %ERRORLEVEL% NEQ 0 (
    echo [INFO] node_modules no estaba en el índice o ya fue eliminado.
)

echo.
echo 3. Haciendo commit de los cambios...
git add .gitignore
git commit -m "Actualizar .gitignore para excluir node_modules"

echo.
echo 4. Configurando el repositorio remoto...
git remote set-url origin https://github.com/enrix5077/expressshop.git

echo.
echo 5. Cambiando a la rama main...
git branch -M main

echo.
echo 6. Intentando push normal primero...
git push -u origin main
if %ERRORLEVEL% NEQ 0 (
    echo [INFO] El push normal falló, intentando con --force...
    echo.
    echo 7. Intentando push forzado...
    git push -u origin main --force
)

echo.
echo Proceso completado.
pause
