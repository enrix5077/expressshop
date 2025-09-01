@echo off
echo ===================================================
echo SOLUCIÓN FINAL PARA PUSH A GITHUB
echo ===================================================
echo.

echo Este script resolverá el problema de archivos grandes
echo y completará el push a GitHub.
echo.
pause

echo.
echo 1. Eliminando node_modules del historial de Git...
git filter-branch --force --index-filter "git rm -r --cached --ignore-unmatch node_modules" --prune-empty --tag-name-filter cat -- --all

echo.
echo 2. Limpiando referencias y objetos antiguos...
git for-each-ref --format="delete %(refname)" refs/original | git update-ref --stdin
git reflog expire --expire=now --all
git gc --aggressive --prune=now

echo.
echo 3. Forzando push al repositorio remoto...
git push -u origin main --force

echo.
echo Si el paso anterior falló, intenta estos comandos adicionales:
echo.
echo git remote set-url origin https://github.com/enrix5077/expressshop.git
echo git branch -M main
echo git push -u origin main --force
echo.
echo Proceso completado.
pause
