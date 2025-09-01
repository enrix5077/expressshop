@echo off
echo ===================================================
echo SUBIR CÓDIGO A GITHUB (REPOSITORIO EXISTENTE)
echo ===================================================
echo.

echo Siguiendo las instrucciones exactas de GitHub para repositorio existente...
echo.

echo 1. Configurando el repositorio remoto...
git remote add origin https://github.com/enrix5077/expressshop.git

echo.
echo 2. Cambiando a la rama main...
git branch -M main

echo.
echo 3. Subiendo el código al repositorio...
git push -u origin main

echo.
echo Si el comando anterior falla debido a archivos grandes, ejecuta:
echo git push -u origin main --force
echo.
pause
