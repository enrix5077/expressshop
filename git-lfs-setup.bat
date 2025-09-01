@echo off
echo ===================================================
echo CONFIGURACIÓN DE GIT LFS Y LIMPIEZA DE HISTORIAL
echo ===================================================
echo.

echo 1. Instalando Git LFS si no está instalado...
git lfs install

echo.
echo 2. Configurando Git LFS para archivos grandes...
git lfs track "*.node"
git lfs track "*.zip"
git lfs track "*.pdf"
git lfs track "*.psd"
git lfs track "*.mp4"
git lfs track "*.mov"

echo.
echo 3. Añadiendo archivo .gitattributes...
git add .gitattributes

echo.
echo 4. Eliminando node_modules del historial de Git...
git filter-branch --force --index-filter "git rm -r --cached --ignore-unmatch node_modules" --prune-empty --tag-name-filter cat -- --all

echo.
echo 5. Forzando la recolección de basura para limpiar objetos no referenciados...
git gc --prune=now --aggressive

echo.
echo 6. Estado actual del repositorio:
git status

echo.
echo 7. Haciendo commit de los cambios...
git add .
git commit -m "Configurar Git LFS y eliminar node_modules del historial"

echo.
echo Proceso completado. Ahora puedes intentar hacer push con:
echo git push -u origin main --force
echo.
echo NOTA: El flag --force es necesario porque hemos modificado el historial.
echo.
pause
