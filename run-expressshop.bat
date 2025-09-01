@echo off
echo Iniciando ExpressShop con Next.js...
echo.

cd /d "c:\Users\enri5\Downloads\proyecto ia\626263\expressshop"

echo Verificando Node.js...
node --version
if errorlevel 1 (
    echo ERROR: Node.js no encontrado
    echo Instalando Node.js temporal...
    powershell -Command "& {Invoke-WebRequest -Uri 'https://nodejs.org/dist/v20.10.0/node-v20.10.0-win-x64.zip' -OutFile 'node.zip'}"
    pause
    exit /b 1
)

echo.
echo Instalando dependencias...
npm install --production=false

echo.
echo Iniciando servidor de desarrollo...
npm run dev

pause
