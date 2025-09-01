const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>ExpressShop - Tu tienda online</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { 
      font-family: 'Segoe UI', Arial, sans-serif; 
      background: linear-gradient(135deg, #1a1a2e, #16213e, #0f3460); 
      color: white; 
      min-height: 100vh;
    }
    
    /* Header */
    .header { 
      padding: 20px; 
      display: flex; 
      justify-content: space-between; 
      align-items: center; 
      border-bottom: 1px solid rgba(255,255,255,0.1);
      backdrop-filter: blur(10px);
    }
    .logo { 
      display: flex; 
      align-items: center; 
      gap: 12px; 
    }
    .logo-icon { 
      width: 45px; 
      height: 45px; 
      background: linear-gradient(45deg, #4f46e5, #7c3aed); 
      border-radius: 12px; 
      display: flex; 
      align-items: center; 
      justify-content: center; 
      font-size: 24px; 
      box-shadow: 0 4px 15px rgba(79, 70, 229, 0.3);
    }
    .logo h1 { 
      font-size: 24px; 
      font-weight: 700;
    }
    .nav { 
      display: flex; 
      align-items: center; 
      gap: 25px; 
    }
    .nav a { 
      color: #ccc; 
      text-decoration: none; 
      font-weight: 500;
      transition: color 0.3s;
    }
    .nav a:hover { 
      color: white; 
    }
    .btn-primary { 
      background: linear-gradient(45deg, #4f46e5, #7c3aed); 
      color: white; 
      padding: 12px 25px; 
      border-radius: 25px; 
      text-decoration: none; 
      font-weight: 600;
      box-shadow: 0 4px 15px rgba(79, 70, 229, 0.3);
      transition: all 0.3s;
    }
    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(79, 70, 229, 0.4);
    }

    /* Hero Section */
    .hero { 
      text-align: center; 
      padding: 100px 20px 80px; 
      max-width: 1200px;
      margin: 0 auto;
    }
    .hero h1 { 
      font-size: 52px; 
      margin-bottom: 25px; 
      background: linear-gradient(45deg, #60a5fa, #a78bfa, #f472b6); 
      -webkit-background-clip: text; 
      background-clip: text; 
      -webkit-text-fill-color: transparent;
      line-height: 1.2;
    }
    .hero p { 
      font-size: 20px; 
      color: #ccc; 
      max-width: 700px; 
      margin: 0 auto 40px; 
      line-height: 1.6;
    }
    .hero-buttons { 
      display: flex; 
      gap: 20px; 
      justify-content: center; 
      flex-wrap: wrap; 
      margin-top: 40px;
    }
    .btn-hero { 
      padding: 18px 35px; 
      border-radius: 30px; 
      text-decoration: none; 
      font-size: 18px; 
      font-weight: 600;
      transition: all 0.3s;
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }
    .btn-hero.primary { 
      background: linear-gradient(45deg, #4f46e5, #7c3aed); 
      color: white;
      box-shadow: 0 6px 25px rgba(79, 70, 229, 0.4);
    }
    .btn-hero.primary:hover {
      transform: translateY(-3px);
      box-shadow: 0 8px 30px rgba(79, 70, 229, 0.5);
    }
    .btn-hero.secondary { 
      background: rgba(255,255,255,0.1); 
      color: white;
      border: 1px solid rgba(255,255,255,0.2);
    }
    .btn-hero.secondary:hover {
      background: rgba(255,255,255,0.2);
    }

    /* Stats Section */
    .stats { 
      padding: 60px 20px; 
      background: rgba(0,0,0,0.3);
      backdrop-filter: blur(10px);
    }
    .stats-container {
      max-width: 1000px;
      margin: 0 auto;
    }
    .stats-grid { 
      display: grid; 
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); 
      gap: 40px; 
      text-align: center;
    }
    .stat h3 { 
      font-size: 42px; 
      color: #4f46e5; 
      margin-bottom: 10px; 
      font-weight: 700;
    }
    .stat p {
      color: #ccc;
      font-size: 16px;
    }

    /* Features Section */
    .features { 
      padding: 100px 20px; 
      max-width: 1200px; 
      margin: 0 auto; 
    }
    .features h2 { 
      text-align: center; 
      font-size: 42px; 
      margin-bottom: 20px;
      font-weight: 700;
    }
    .features .subtitle {
      text-align: center;
      font-size: 18px;
      color: #ccc;
      margin-bottom: 60px;
      max-width: 600px;
      margin-left: auto;
      margin-right: auto;
    }
    .features-grid { 
      display: grid; 
      grid-template-columns: repeat(auto-fit, minmax(350px, 1fr)); 
      gap: 30px; 
    }
    .feature { 
      background: rgba(255,255,255,0.05); 
      padding: 35px; 
      border-radius: 20px; 
      text-align: center;
      border: 1px solid rgba(255,255,255,0.1);
      transition: all 0.3s;
    }
    .feature:hover {
      background: rgba(255,255,255,0.08);
      transform: translateY(-5px);
    }
    .feature-icon { 
      font-size: 55px; 
      margin-bottom: 25px; 
      display: block;
    }
    .feature h3 {
      font-size: 22px;
      margin-bottom: 15px;
      color: white;
    }
    .feature p {
      color: #ccc;
      line-height: 1.6;
    }

    /* CTA Section */
    .cta {
      background: rgba(0,0,0,0.4);
      padding: 80px 20px;
      text-align: center;
    }
    .cta h2 {
      font-size: 38px;
      margin-bottom: 20px;
    }
    .cta p {
      font-size: 18px;
      color: #ccc;
      margin-bottom: 40px;
      max-width: 600px;
      margin-left: auto;
      margin-right: auto;
    }

    /* Footer */
    .footer { 
      padding: 50px 20px; 
      text-align: center; 
      border-top: 1px solid rgba(255,255,255,0.1); 
      background: rgba(0,0,0,0.4);
    }
    .footer-links {
      margin: 30px 0;
      display: flex;
      justify-content: center;
      gap: 30px;
      flex-wrap: wrap;
    }
    .footer-links a {
      color: #4f46e5;
      text-decoration: none;
      font-weight: 500;
    }
    .footer-links a:hover {
      color: #7c3aed;
    }
  </style>
</head>
<body>
  <header class="header">
    <div class="logo">
      <div class="logo-icon">⚡</div>
      <h1>ExpressShop</h1>
    </div>
    <nav class="nav">
      <a href="#features">Características</a>
      <a href="/login">Iniciar Sesión</a>
      <a href="/register" class="btn-primary">Crear Tienda</a>
    </nav>
  </header>

  <section class="hero">
    <h1>Tu tienda online<br>en 5 minutos</h1>
    <p>Crea tu tienda profesional sin conocimientos técnicos. Acepta pagos con Yappy, Nequi y Stripe. Perfecto para pequeños negocios en Latinoamérica.</p>
    <div class="hero-buttons">
      <a href="/register" class="btn-hero primary">
        Crear mi tienda gratis
        <span>→</span>
      </a>
      <a href="/demo" class="btn-hero secondary">
        <span>🎮</span>
        Ver demo
      </a>
    </div>
  </section>

  <section class="stats">
    <div class="stats-container">
      <div class="stats-grid">
        <div class="stat">
          <h3>2,500+</h3>
          <p>Tiendas activas</p>
        </div>
        <div class="stat">
          <h3>$1.2M+</h3>
          <p>En ventas procesadas</p>
        </div>
        <div class="stat">
          <h3>98%</h3>
          <p>Satisfacción del cliente</p>
        </div>
        <div class="stat">
          <h3>24/7</h3>
          <p>Soporte disponible</p>
        </div>
      </div>
    </div>
  </section>

  <section class="features" id="features">
    <h2>Todo lo que necesitas para vender online</h2>
    <p class="subtitle">Herramientas profesionales diseñadas específicamente para pequeños negocios</p>
    <div class="features-grid">
      <div class="feature">
        <span class="feature-icon">⚡</span>
        <h3>Listo en 5 minutos</h3>
        <p>Configura tu tienda completa sin conocimientos técnicos. Solo necesitas subir tus productos y listo.</p>
      </div>
      <div class="feature">
        <span class="feature-icon">💳</span>
        <h3>Pagos locales</h3>
        <p>Acepta Yappy, Nequi y tarjetas internacionales con Stripe. Recibe pagos al instante.</p>
      </div>
      <div class="feature">
        <span class="feature-icon">📱</span>
        <h3>Móvil primero</h3>
        <p>Diseño optimizado para que tus clientes compren fácilmente desde el celular.</p>
      </div>
      <div class="feature">
        <span class="feature-icon">📊</span>
        <h3>Analytics</h3>
        <p>Reportes detallados de ventas, productos más vendidos y comportamiento de clientes.</p>
      </div>
      <div class="feature">
        <span class="feature-icon">🔒</span>
        <h3>Seguro y confiable</h3>
        <p>Transacciones protegidas con los más altos estándares de seguridad.</p>
      </div>
      <div class="feature">
        <span class="feature-icon">📈</span>
        <h3>Crece sin límites</h3>
        <p>Escala tu negocio con herramientas profesionales de marketing y gestión.</p>
      </div>
    </div>
  </section>

  <section class="cta">
    <h2>¿Listo para hacer crecer tu negocio?</h2>
    <p>Únete a miles de comerciantes que ya están vendiendo más con ExpressShop. Sin tarjeta de crédito requerida.</p>
    <a href="/register" class="btn-hero primary">
      Comenzar ahora - Es gratis
      <span>→</span>
    </a>
  </section>

  <footer class="footer">
    <p>&copy; 2024 ExpressShop. Todos los derechos reservados.</p>
    <div class="footer-links">
      <a href="/dashboard">Dashboard</a>
      <a href="/products">Productos</a>
      <a href="/orders">Pedidos</a>
      <a href="/login">Iniciar Sesión</a>
    </div>
  </footer>
</body>
</html>`);
});

const http = require('http');
const url = require('url');

const serverCompleto = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  
  if (pathname === '/demo') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(`<!DOCTYPE html>
<html>
<head>
  <title>Demos - ExpressShop</title>
  <style>
    body{font-family:'Segoe UI',Arial,sans-serif;background:linear-gradient(135deg,#1a1a2e,#16213e,#0f3460);color:white;padding:20px;min-height:100vh}
    .demo-container{max-width:1200px;margin:50px auto;padding:40px}
    .header{text-align:center;margin-bottom:50px}
    .header h1{font-size:48px;margin-bottom:20px;background:linear-gradient(45deg,#60a5fa,#a78bfa,#f472b6);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
    .btn{background:linear-gradient(45deg,#4f46e5,#7c3aed);color:white;padding:15px 30px;border-radius:25px;text-decoration:none;margin:10px;display:inline-block;font-weight:600;transition:all 0.3s}
    .btn:hover{transform:translateY(-2px);box-shadow:0 6px 20px rgba(79,70,229,0.4)}
    .demo-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(350px,1fr));gap:30px;margin:40px 0}
    .demo-card{background:rgba(255,255,255,0.05);padding:30px;border-radius:20px;border:1px solid rgba(255,255,255,0.1);transition:all 0.3s;cursor:pointer}
    .demo-card:hover{background:rgba(255,255,255,0.1);transform:translateY(-5px);box-shadow:0 10px 30px rgba(0,0,0,0.3)}
    .demo-icon{font-size:60px;margin-bottom:20px;text-align:center}
    .demo-card h3{font-size:24px;margin-bottom:15px;color:white}
    .demo-card p{color:#ccc;line-height:1.6;margin-bottom:20px}
    .demo-features{list-style:none;padding:0;margin:20px 0}
    .demo-features li{padding:5px 0;color:#a78bfa;font-size:14px}
    .demo-features li:before{content:'✓ ';margin-right:8px}
    .live-badge{background:linear-gradient(45deg,#10b981,#34d399);color:white;padding:4px 12px;border-radius:15px;font-size:12px;font-weight:600;display:inline-block;margin-bottom:15px}
  </style>
</head>
<body>
  <div class="demo-container">
    <div class="header">
      <h1>🎮 Demos Interactivos</h1>
      <p style="color:#ccc;font-size:18px;max-width:600px;margin:0 auto">Explora tiendas creadas con ExpressShop</p>
    </div>
    
    <div class="demo-grid">
      <div class="demo-card">
        <div class="demo-icon">💻</div>
        <div class="live-badge">✨ DEMO</div>
        <h3>TechVault</h3>
        <p>Tienda de tecnología futurista con diseño cyberpunk y productos interactivos.</p>
        <ul class="demo-features">
          <li>Diseño futurista</li>
          <li>Productos de tecnología</li>
          <li>Efectos visuales</li>
          <li>Carrito funcional</li>
        </ul>
      </div>

      <div class="demo-card">
        <div class="demo-icon">👗</div>
        <div class="live-badge">✨ DEMO</div>
        <h3>Fashion Store</h3>
        <p>Tienda de moda elegante con catálogo de ropa y diseño minimalista.</p>
        <ul class="demo-features">
          <li>Diseño elegante</li>
          <li>Catálogo de moda</li>
          <li>Layout limpio</li>
          <li>Responsive design</li>
        </ul>
      </div>

      <div class="demo-card">
        <div class="demo-icon">🍕</div>
        <div class="live-badge">✨ DEMO</div>
        <h3>Food Paradise</h3>
        <p>Restaurante con delivery online y menú digital interactivo.</p>
        <ul class="demo-features">
          <li>Menú digital</li>
          <li>Sistema de pedidos</li>
          <li>Para restaurantes</li>
          <li>Delivery online</li>
        </ul>
      </div>

      <div class="demo-card">
        <div class="demo-icon">💄</div>
        <div class="live-badge">✨ DEMO</div>
        <h3>Beauty Hub</h3>
        <p>Tienda de cosméticos con productos premium y reseñas.</p>
        <ul class="demo-features">
          <li>Productos de belleza</li>
          <li>Reseñas con estrellas</li>
          <li>Diseño premium</li>
          <li>Galería de productos</li>
        </ul>
      </div>
    </div>
    
    <div style="text-align:center;margin-top:50px">
      <h2 style="margin-bottom:20px">¿Te gustan estos ejemplos?</h2>
      <p style="color:#ccc;margin-bottom:30px">Crea tu tienda profesional en minutos</p>
      <a href="http://localhost:3001" class="btn" style="font-size:18px;padding:18px 35px">Crear mi tienda gratis →</a>
      <br><br>
      <a href="http://localhost:3001" class="btn" style="background:rgba(255,255,255,0.1);margin-top:20px">← Volver al inicio</a>
    </div>
  </div>
</body>
</html>`);
    return;
  }
  
  // Si no es /demo, responder con 404
  res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end('Página no encontrada');
});

server.listen(3001, () => {
  console.log('✅ ExpressShop funcionando en http://localhost:3001');
});

serverCompleto.listen(3002, () => {
  console.log('✅ Demos funcionando en http://localhost:3002');
});
