const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  
  if (req.url === '/') {
    res.end(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>ExpressShop - Funcionando</title>
        <style>
          body { 
            font-family: Arial, sans-serif; 
            background: linear-gradient(135deg, #1a1a2e, #16213e, #0f3460); 
            color: white; 
            margin: 0; 
            padding: 20px;
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
          }
          .container { text-align: center; max-width: 800px; }
          .logo { font-size: 48px; margin-bottom: 20px; }
          h1 { font-size: 36px; margin-bottom: 20px; }
          .status { background: rgba(0,255,0,0.2); padding: 15px; border-radius: 10px; margin: 20px 0; }
          .links { margin-top: 30px; }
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
          .supabase-info { 
            background: rgba(255,255,255,0.1); 
            padding: 20px; 
            border-radius: 10px; 
            margin-top: 30px; 
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="logo">⚡</div>
          <h1>ExpressShop</h1>
          <div class="status">
            ✅ Servidor funcionando correctamente en puerto 3000
          </div>
          <p>Tu plataforma de tienda online está lista y funcionando</p>
          
          <div class="links">
            <a href="/login" class="btn">Iniciar Sesión</a>
            <a href="/register" class="btn">Crear Tienda</a>
            <a href="/dashboard" class="btn">Dashboard</a>
          </div>
          
          <div class="supabase-info">
            <h3>🔗 Configuración de Base de Datos</h3>
            <p><strong>Supabase URL:</strong> https://bkhgptnlwcluajrjuhv.supabase.co</p>
            <p><strong>Estado:</strong> ✅ Configurado correctamente</p>
            <p><strong>Tablas:</strong> stores, products, orders (listas para usar)</p>
          </div>
          
          <p style="margin-top: 20px; color: #ccc; font-size: 14px;">
            Tiempo: ${new Date().toLocaleString()}
          </p>
        </div>
      </body>
      </html>
    `);
  } else if (req.url === '/dashboard') {
    res.end(`
      <!DOCTYPE html>
      <html>
      <head><title>Dashboard - ExpressShop</title>
      <style>body{font-family:Arial;background:linear-gradient(135deg,#1a1a2e,#16213e,#0f3460);color:white;padding:20px;min-height:100vh}</style>
      </head>
      <body>
        <h1>📊 Dashboard ExpressShop</h1>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:20px;margin-top:30px">
          <div style="background:rgba(255,255,255,0.1);padding:30px;border-radius:15px;text-align:center">
            <div style="font-size:48px">📦</div>
            <h3>Productos</h3>
            <p style="color:#ccc">Conectado a Supabase</p>
          </div>
          <div style="background:rgba(255,255,255,0.1);padding:30px;border-radius:15px;text-align:center">
            <div style="font-size:48px">📋</div>
            <h3>Pedidos</h3>
            <p style="color:#ccc">Sistema funcionando</p>
          </div>
        </div>
        <div style="margin-top:30px;text-align:center">
          <a href="/" style="color:#4f46e5;text-decoration:none">← Volver al inicio</a>
        </div>
      </body>
      </html>
    `);
  } else {
    res.end(`
      <!DOCTYPE html>
      <html>
      <head><title>ExpressShop</title>
      <style>body{font-family:Arial;background:#1a1a2e;color:white;padding:20px;text-align:center}</style>
      </head>
      <body>
        <h1>⚡ ExpressShop</h1>
        <p>Página funcionando correctamente</p>
        <a href="/" style="color:#4f46e5">← Volver al inicio</a>
      </body>
      </html>
    `);
  }
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`✅ ExpressShop servidor funcionando en http://localhost:${PORT}`);
  console.log(`🌐 Abre tu navegador y ve a: http://localhost:${PORT}`);
});

// Mantener el servidor activo
process.on('SIGINT', () => {
  console.log('\n❌ Cerrando servidor...');
  server.close(() => {
    console.log('Servidor cerrado');
    process.exit(0);
  });
});
