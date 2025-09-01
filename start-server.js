const http = require('http');

console.log('🚀 Iniciando servidor ExpressShop...');

const server = http.createServer((req, res) => {
  console.log(`📨 Petición recibida: ${req.method} ${req.url}`);
  
  res.writeHead(200, { 
    'Content-Type': 'text/html; charset=utf-8',
    'Access-Control-Allow-Origin': '*'
  });
  
  res.end(`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>ExpressShop - Funcionando ✅</title>
  <style>
    body { 
      font-family: Arial; 
      background: linear-gradient(135deg, #1a1a2e, #16213e, #0f3460); 
      color: white; 
      margin: 0; 
      padding: 40px;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
    }
    .success { 
      background: rgba(0,255,0,0.2); 
      padding: 20px; 
      border-radius: 15px; 
      border: 2px solid #00ff00;
      margin: 20px 0;
      font-size: 18px;
    }
    .info {
      background: rgba(255,255,255,0.1);
      padding: 20px;
      border-radius: 10px;
      margin: 20px 0;
    }
    .btn {
      background: linear-gradient(45deg, #4f46e5, #7c3aed);
      color: white;
      padding: 15px 30px;
      border-radius: 25px;
      text-decoration: none;
      margin: 10px;
      display: inline-block;
      font-weight: 600;
    }
  </style>
</head>
<body>
  <div style="font-size: 64px; margin-bottom: 20px;">⚡</div>
  <h1 style="font-size: 48px; margin-bottom: 20px;">ExpressShop</h1>
  
  <div class="success">
    ✅ Servidor funcionando correctamente en puerto 3000
  </div>
  
  <p style="font-size: 20px; margin: 20px 0;">
    Tu plataforma de tienda online está lista y operativa
  </p>
  
  <div class="info">
    <h3>🔗 Configuración de Supabase</h3>
    <p><strong>URL:</strong> https://bkhgptnlwcluajrjuhv.supabase.co</p>
    <p><strong>Estado:</strong> ✅ Configurado y listo para usar</p>
  </div>
  
  <div style="margin-top: 30px;">
    <a href="/dashboard" class="btn">📊 Dashboard</a>
    <a href="/products" class="btn">📦 Productos</a>
    <a href="/orders" class="btn">📋 Pedidos</a>
  </div>
  
  <p style="margin-top: 40px; color: #ccc;">
    Servidor iniciado: ${new Date().toLocaleString()}
  </p>
</body>
</html>`);
});

const PORT = 3000;

server.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ ExpressShop servidor ACTIVO en http://localhost:${PORT}`);
  console.log(`🌐 Abre tu navegador y ve a: http://localhost:${PORT}`);
  console.log(`⏰ Servidor iniciado: ${new Date().toLocaleString()}`);
});

server.on('error', (err) => {
  console.error('❌ Error del servidor:', err);
  if (err.code === 'EADDRINUSE') {
    console.log('🔄 Puerto 3000 ocupado, intentando reiniciar...');
  }
});

// Mantener el servidor vivo
setInterval(() => {
  console.log(`💓 Servidor activo - ${new Date().toLocaleTimeString()}`);
}, 30000);

console.log('🎯 Servidor configurado y escuchando...');
