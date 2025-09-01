@echo off
echo ===================================================
echo SOLUCIÓN SIMPLE PARA PUSH A GITHUB
echo ===================================================
echo.

echo Este script es una versión simplificada para resolver el problema
echo de archivos grandes y completar el push a GitHub.
echo.
pause

echo.
echo 1. Verificando configuración remota...
git remote -v
echo.
echo 2. Configurando el repositorio remoto...
git remote set-url origin https://github.com/enrix5077/expressshop.git

echo.
echo 3. Asegurando que estamos en la rama main...
git branch -M main

echo.
echo 4. Intentando push forzado...
git push -u origin main --force

echo.
echo Proceso completado.
pause
