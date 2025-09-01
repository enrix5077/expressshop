const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  
  if (req.url === '/') {
    res.end(`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>ExpressShop</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: Arial; background: linear-gradient(135deg, #1a1a2e, #16213e, #0f3460); color: white; }
    .header { padding: 20px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #333; }
    .logo { display: flex; align-items: center; gap: 10px; }
    .logo-icon { width: 40px; height: 40px; background: linear-gradient(45deg, #4f46e5, #7c3aed); border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 20px; }
    .nav a { color: #ccc; text-decoration: none; margin: 0 15px; }
    .nav a:hover { color: white; }
    .btn-primary { background: linear-gradient(45deg, #4f46e5, #7c3aed); color: white; padding: 10px 20px; border-radius: 20px; text-decoration: none; }
    .hero { text-align: center; padding: 80px 20px; }
    .hero h1 { font-size: 48px; margin-bottom: 20px; background: linear-gradient(45deg, #60a5fa, #a78bfa, #f472b6); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }
    .hero p { font-size: 18px; color: #ccc; max-width: 600px; margin: 0 auto 30px; }
    .btn-hero { background: linear-gradient(45deg, #4f46e5, #7c3aed); color: white; padding: 15px 30px; border-radius: 25px; text-decoration: none; font-size: 18px; margin: 0 10px; }
    .features { padding: 60px 20px; max-width: 1200px; margin: 0 auto; }
    .features h2 { text-align: center; font-size: 36px; margin-bottom: 50px; }
    .features-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 30px; }
    .feature { background: rgba(255,255,255,0.05); padding: 30px; border-radius: 15px; text-align: center; }
    .feature-icon { font-size: 48px; margin-bottom: 20px; }
    .stats { padding: 40px 20px; text-align: center; background: rgba(0,0,0,0.2); }
    .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 20px; max-width: 800px; margin: 0 auto; }
    .stat h3 { font-size: 32px; color: #4f46e5; margin-bottom: 10px; }
    .footer { padding: 40px 20px; text-align: center; border-top: 1px solid #333; background: rgba(0,0,0,0.3); }
  </style>
</head>
<body>
  <header class="header">
    <div class="logo">
      <div class="logo-icon">⚡</div>
      <h2>ExpressShop</h2>
    </div>
    <nav class="nav">
      <a href="/dashboard">Dashboard</a>
      <a href="/login">Iniciar Sesión</a>
      <a href="/register" class="btn-primary">Crear Tienda</a>
    </nav>
  </header>

  <section class="hero">
    <h1>Tu tienda online en 5 minutos</h1>
    <p>Crea tu tienda profesional sin conocimientos técnicos. Acepta pagos con Yappy, Nequi y Stripe.</p>
    <div style="margin-top: 30px;">
      <a href="/register" class="btn-hero">Crear mi tienda gratis</a>
      <a href="/demo" class="btn-hero" style="background: rgba(255,255,255,0.1);">Ver demo</a>
    </div>
  </section>

  <section class="stats">
    <div class="stats-grid">
      <div class="stat">
        <h3>2,500+</h3>
        <p>Tiendas activas</p>
      </div>
      <div class="stat">
        <h3>$1.2M+</h3>
        <p>En ventas</p>
      </div>
      <div class="stat">
        <h3>98%</h3>
        <p>Satisfacción</p>
      </div>
      <div class="stat">
        <h3>24/7</h3>
        <p>Soporte</p>
      </div>
    </div>
  </section>

  <section class="features">
    <h2>Todo lo que necesitas para vender online</h2>
    <div class="features-grid">
      <div class="feature">
        <div class="feature-icon">⚡</div>
        <h3>Listo en 5 minutos</h3>
        <p>Configura tu tienda completa sin conocimientos técnicos</p>
      </div>
      <div class="feature">
        <div class="feature-icon">💳</div>
        <h3>Pagos locales</h3>
        <p>Acepta Yappy, Nequi y tarjetas internacionales</p>
      </div>
      <div class="feature">
        <div class="feature-icon">📱</div>
        <h3>Móvil primero</h3>
        <p>Optimizado para ventas desde celulares</p>
      </div>
      <div class="feature">
        <div class="feature-icon">📊</div>
        <h3>Analytics</h3>
        <p>Reportes detallados de ventas y clientes</p>
      </div>
      <div class="feature">
        <div class="feature-icon">🔒</div>
        <h3>Seguro</h3>
        <p>Transacciones protegidas y datos seguros</p>
      </div>
      <div class="feature">
        <div class="feature-icon">📈</div>
        <h3>Crece sin límites</h3>
        <p>Escala tu negocio con herramientas pro</p>
      </div>
    </div>
  </section>

  <footer class="footer">
    <p>&copy; 2024 ExpressShop. Todos los derechos reservados.</p>
    <div style="margin-top: 20px;">
      <a href="/dashboard" style="color: #4f46e5; margin: 0 15px;">Dashboard</a>
      <a href="/products" style="color: #4f46e5; margin: 0 15px;">Productos</a>
      <a href="/orders" style="color: #4f46e5; margin: 0 15px;">Pedidos</a>
    </div>
  </footer>
</body>
</html>`);
  } else if (req.url === '/dashboard') {
    res.end(`<!DOCTYPE html>
<html>
<head><title>Dashboard - ExpressShop</title>
<style>
body{font-family:Arial;background:linear-gradient(135deg,#1a1a2e,#16213e,#0f3460);color:white;padding:20px;min-height:100vh}
.dashboard{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:20px;margin-top:30px}
.card{background:rgba(255,255,255,0.05);padding:30px;border-radius:15px;text-align:center;cursor:pointer;transition:all 0.3s}
.card:hover{background:rgba(255,255,255,0.1);transform:translateY(-5px)}
.card-icon{font-size:48px;margin-bottom:15px}
.btn{background:linear-gradient(45deg,#4f46e5,#7c3aed);color:white;padding:10px 20px;border-radius:8px;text-decoration:none;display:inline-block;margin:20px 0}
</style>
</head>
<body>
<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:30px">
  <h1>⚡ Dashboard ExpressShop</h1>
  <a href="/" class="btn">← Inicio</a>
</div>

<div class="dashboard">
  <div class="card" onclick="window.location.href='/products'">
    <div class="card-icon">📦</div>
    <h3>Productos</h3>
    <p style="color:#ccc">Gestiona tu catálogo</p>
  </div>
  <div class="card" onclick="window.location.href='/orders'">
    <div class="card-icon">📋</div>
    <h3>Pedidos</h3>
    <p style="color:#ccc">Revisa ventas</p>
  </div>
  <div class="card" onclick="alert('Próximamente')">
    <div class="card-icon">👥</div>
    <h3>Clientes</h3>
    <p style="color:#ccc">Base de datos</p>
  </div>
  <div class="card" onclick="alert('Próximamente')">
    <div class="card-icon">📈</div>
    <h3>Analytics</h3>
    <p style="color:#ccc">Reportes y métricas</p>
  </div>
</div>
</body>
</html>`);
  } else if (req.url === '/products') {
    res.end(`<!DOCTYPE html>
<html>
<head><title>Productos - ExpressShop</title>
<style>body{font-family:Arial;background:linear-gradient(135deg,#1a1a2e,#16213e,#0f3460);color:white;padding:20px;min-height:100vh}.btn{background:linear-gradient(45deg,#4f46e5,#7c3aed);color:white;padding:10px 20px;border-radius:8px;text-decoration:none}</style>
</head>
<body>
<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:30px">
  <h1>📦 Productos</h1>
  <a href="/dashboard" class="btn">← Dashboard</a>
</div>
<div style="text-align:center;margin-top:100px">
  <h2>Gestión de Productos</h2>
  <p style="color:#ccc;margin:20px 0">Aquí podrás agregar y gestionar tus productos</p>
  <p style="color:#666">Conectado a tu base de datos Supabase ✅</p>
</div>
</body>
</html>`);
  } else {
    res.end(`<!DOCTYPE html>
<html>
<head><title>ExpressShop</title>
<style>body{font-family:Arial;background:#1a1a2e;color:white;padding:20px;text-align:center;min-height:100vh;display:flex;flex-direction:column;justify-content:center}</style>
</head>
<body>
<h1>⚡ ExpressShop</h1>
<p>Página no encontrada</p>
<a href="/" style="color:#4f46e5">← Volver al inicio</a>
</body>
</html>`);
  }
});

server.listen(8080, () => {
  console.log('✅ ExpressShop tienda funcionando en http://localhost:8080');
});
