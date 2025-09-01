@echo off
echo ===================================================
echo ELIMINACIÓN DE ARCHIVO GRANDE DEL HISTORIAL DE GIT
echo ===================================================
echo.

echo Este script eliminará específicamente el archivo grande
echo que está bloqueando el push a GitHub.
echo.
pause

echo.
echo 1. Eliminando el archivo específico del historial de Git...
git filter-branch --force --index-filter "git rm --cached --ignore-unmatch node_modules/@next/swc-win32-x64-msvc/next-swc.win32-x64-msvc.node" --prune-empty --tag-name-filter cat -- --all

echo.
echo 2. Limpiando referencias y objetos antiguos...
git for-each-ref --format="delete %%(refname)" refs/original | git update-ref --stdin
git reflog expire --expire=now --all
git gc --aggressive --prune=now

echo.
echo 3. Forzando push al repositorio remoto...
git push -u origin main --force

echo.
echo Proceso completado.
pause
