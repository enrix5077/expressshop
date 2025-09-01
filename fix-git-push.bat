@echo off
echo ===================================================
echo SOLUCIÓN RÁPIDA PARA PUSH A GITHUB
echo ===================================================
echo.

echo Este script eliminará el archivo grande que está bloqueando el push
echo y configurará Git LFS para manejar archivos grandes en el futuro.
echo.

echo 1. Instalando Git LFS...
git lfs install

echo.
echo 2. Eliminando el archivo grande específico del historial...
git filter-branch --force --index-filter "git rm --cached --ignore-unmatch node_modules/@next/swc-win32-x64-msvc/next-swc.win32-x64-msvc.node" --prune-empty --tag-name-filter cat -- --all

echo.
echo 3. Configurando Git LFS para archivos grandes...
echo *.node filter=lfs diff=lfs merge=lfs -text > .gitattributes
echo *.zip filter=lfs diff=lfs merge=lfs -text >> .gitattributes
echo *.pdf filter=lfs diff=lfs merge=lfs -text >> .gitattributes
echo *.psd filter=lfs diff=lfs merge=lfs -text >> .gitattributes
echo *.mp4 filter=lfs diff=lfs merge=lfs -text >> .gitattributes

echo.
echo 4. Añadiendo .gitattributes al repositorio...
git add .gitattributes

echo.
echo 5. Limpiando referencias y objetos antiguos...
git gc --aggressive --prune=now

echo.
echo 6. Haciendo commit de los cambios...
git commit -m "Configurar Git LFS y eliminar archivos grandes"

echo.
echo 7. Forzando push al repositorio remoto...
git push -u origin main --force

echo.
echo Proceso completado.
pause
