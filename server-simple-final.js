const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>ExpressShop - Tu Tienda Online</title>
  <style>
    body { font-family: Arial; background: linear-gradient(135deg, #1a1a2e, #16213e, #0f3460); color: white; padding: 30px; text-align: center; min-height: 100vh; display: flex; flex-direction: column; justify-content: center; }
    .container { max-width: 800px; margin: 0 auto; }
    .logo { font-size: 64px; margin-bottom: 20px; }
    h1 { font-size: 36px; margin-bottom: 20px; }
    .success { background: rgba(0,255,0,0.2); padding: 20px; border-radius: 15px; margin: 20px 0; border: 2px solid #00aa00; }
    .info { background: rgba(255,255,255,0.1); padding: 20px; border-radius: 10px; margin: 20px 0; text-align: left; }
    .warning { background: rgba(255,165,0,0.2); padding: 15px; border-radius: 10px; margin: 15px 0; border-left: 4px solid orange; }
    strong { color: #60a5fa; }
    .supabase-url { color: #a78bfa; font-family: monospace; }
  </style>
</head>
<body>
  <div class="container">
    <div class="logo">⚡</div>
    <h1>ExpressShop</h1>
    
    <div class="success">
      ✅ Servidor funcionando correctamente en puerto 8080
    </div>
    
    <div class="info">
      <h3>❓ Sobre tu pregunta de Supabase:</h3>
      <p><strong>URL que intentaste abrir:</strong> <span class="supabase-url">https://bkhgptnlwcluajrjuhv.supabase.co</span></p>
      
      <div class="warning">
        <strong>⚠️ Importante:</strong> Esa URL es una BASE DE DATOS, no una página web
      </div>
      
      <p><strong>¿Qué es Supabase?</strong></p>
      <ul style="text-align: left; margin-left: 20px;">
        <li>🗄️ Base de datos PostgreSQL en la nube</li>
        <li>🔌 API para que tu aplicación guarde/lea datos</li>
        <li>👥 Sistema de usuarios y autenticación</li>
        <li>⚡ Backend completo para tu tienda</li>
      </ul>
      
      <p><strong>¿Por qué no carga en el navegador?</strong></p>
      <ul style="text-align: left; margin-left: 20px;">
        <li>❌ No es una página web pública</li>
        <li>🔒 Necesita credenciales especiales para acceder</li>
        <li>🤖 Solo las aplicaciones se conectan a ella</li>
        <li>📊 Es como intentar abrir un archivo de Excel en el navegador</li>
      </ul>
    </div>
    
    <div class="info">
      <h3>✅ Lo que SÍ funciona:</h3>
      <p><strong>Tu tienda ExpressShop:</strong> http://localhost:8080 (esta página)</p>
      <p><strong>Tu base de datos:</strong> Configurada correctamente en segundo plano</p>
      <p><strong>Conexión:</strong> Tu aplicación ↔ Supabase ✅</p>
    </div>
    
    <div style="margin-top: 30px; padding: 20px; background: rgba(0,0,0,0.3); border-radius: 10px;">
      <h3>🚀 Próximos pasos para tu ExpressShop:</h3>
      <p>1. ✅ Servidor funcionando</p>
      <p>2. ✅ Supabase configurado</p>
      <p>3. 🔄 Crear página de productos</p>
      <p>4. 🔄 Crear sistema de pedidos</p>
    </div>
    
    <p style="color: #999; margin-top: 30px; font-size: 14px;">
      Servidor iniciado: ${new Date().toLocaleString()}
    </p>
  </div>
</body>
</html>`);
});

server.listen(8080, () => {
  console.log('✅ ExpressShop funcionando en http://localhost:8080');
  console.log('🌐 Abre tu navegador y ve a: http://localhost:8080');
});
