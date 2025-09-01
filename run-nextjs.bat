@echo off
echo Matando procesos Node existentes...
taskkill /F /IM node.exe 2>nul

echo.
echo Iniciando Next.js en puerto 3000...
cd /d "C:\Users\enri5\Music\expressshop"

set NODE_ENV=development
npx next dev --port 3000 --hostname localhost

pause
