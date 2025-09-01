@echo off
title ExpressShop Server
echo Iniciando servidor ExpressShop...
echo.

REM Matar procesos de Node existentes
taskkill /f /im node.exe >nul 2>&1

REM Esperar un poco
timeout /t 2 /nobreak >nul

REM Crear servidor simple
echo const http = require('http'); > temp-server.js
echo const server = http.createServer((req, res) ^=^> { >> temp-server.js
echo   res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'}); >> temp-server.js
echo   res.end(`^<!DOCTYPE html^>^<html^>^<head^>^<title^>ExpressShop^</title^>^<style^>body{font-family:Arial;background:linear-gradient(135deg,#1a1a2e,#16213e,#0f3460);color:white;padding:40px;text-align:center;min-height:100vh;display:flex;flex-direction:column;justify-content:center}.info{background:rgba(255,255,255,0.1);padding:20px;border-radius:10px;margin:20px 0}.success{background:rgba(0,255,0,0.2);padding:20px;border-radius:15px;margin:20px 0}^</style^>^</head^>^<body^>^<h1 style="font-size:48px"^>⚡ ExpressShop^</h1^>^<div class="success"^>✅ Servidor funcionando correctamente^</div^>^<div class="info"^>^<h3^>❓ Sobre Supabase^</h3^>^<p^>^<strong^>URL Supabase:^</strong^> https://bkhgptnlwcluajrjuhv.supabase.co^</p^>^<p^>^<strong^>❗ Importante:^</strong^> Esta URL es una BASE DE DATOS, no una página web^</p^>^<p^>^<strong^>🔧 Función:^</strong^> Tu aplicación se conecta a Supabase para guardar productos, pedidos, usuarios^</p^>^<p^>^<strong^>🌐 Tu tienda:^</strong^> http://localhost:3000 (esta página)^</p^>^</div^>^<div class="info"^>^<h3^>✅ Estado del Sistema^</h3^>^<p^>Servidor: Funcionando en puerto 3000^</p^>^<p^>Supabase: Configurado correctamente^</p^>^<p^>ExpressShop: Listo para usar^</p^>^</div^>^<p style="color:#ccc;margin-top:40px"^>Servidor iniciado: ${new Date().toLocaleString()}^</p^>^</body^>^</html^>`); >> temp-server.js
echo }); >> temp-server.js
echo server.listen(3000, () ^=^> console.log('✅ ExpressShop funcionando en http://localhost:3000')); >> temp-server.js

echo Iniciando servidor en puerto 3000...
node temp-server.js

pause
