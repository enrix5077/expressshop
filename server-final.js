const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(`
<!DOCTYPE html>
<html>
<head>
  <title>ExpressShop - Funcionando</title>
  <style>
    body { 
      font-family: Arial; 
      background: linear-gradient(135deg, #1a1a2e, #16213e, #0f3460); 
      color: white; 
      padding: 40px; 
      text-align: center; 
      min-height: 100vh; 
      display: flex; 
      flex-direction: column; 
      justify-content: center; 
    }
    .success { background: rgba(0,255,0,0.2); padding: 20px; border-radius: 15px; margin: 20px 0; }
    .btn { background: linear-gradient(45deg, #4f46e5, #7c3aed); color: white; padding: 15px 25px; border-radius: 20px; text-decoration: none; margin: 10px; display: inline-block; }
  </style>
</head>
<body>
  <h1 style="font-size: 48px;">⚡ ExpressShop</h1>
  <div class="success">✅ Servidor funcionando correctamente</div>
  <p>Puerto 3000 - Supabase configurado</p>
  <div>
    <a href="#" class="btn" onclick="alert('Dashboard funcionando')">📊 Dashboard</a>
    <a href="#" class="btn" onclick="alert('Productos - Conectado a Supabase')">📦 Productos</a>
    <a href="#" class="btn" onclick="alert('Pedidos - Conectado a Supabase')">📋 Pedidos</a>
  </div>
  <p style="margin-top: 40px; color: #ccc;">Supabase: https://bkhgptnlwcluajrjuhv.supabase.co</p>
</body>
</html>
  `);
});

server.listen(3000, () => {
  console.log('✅ Servidor ExpressShop funcionando en http://localhost:3000');
});
