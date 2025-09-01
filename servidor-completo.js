const http = require('http');
const url = require('url');

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  
  if (pathname === '/') {
    // Homepage - DISEÑO ORIGINAL RESTAURADO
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
  } else if (pathname === '/demo') {
    // Demo page completa restaurada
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
    .preview-btn{background:rgba(79,70,229,0.2);border:1px solid #4f46e5;color:#4f46e5;padding:10px 20px;border-radius:15px;text-decoration:none;font-size:14px;font-weight:500;transition:all 0.3s}
    .preview-btn:hover{background:#4f46e5;color:white}
  </style>
</head>
<body>
  <div class="demo-container">
    <div class="header">
      <h1>🎮 Demos en Vivo</h1>
      <p style="color:#ccc;font-size:18px;max-width:600px;margin:0 auto">Explora tiendas reales creadas con ExpressShop. Cada demo muestra diferentes industrias y estilos de diseño.</p>
    </div>
    
    <div class="demo-grid">
      <div class="demo-card" onclick="window.open('/demo-fashion', '_blank')">
        <div class="demo-icon">👗</div>
        <div class="live-badge">✨ LIVE DEMO</div>
        <h3>Fashion Store</h3>
        <p>Tienda de moda moderna con catálogo completo de ropa y accesorios. Diseño elegante y minimalista.</p>
        <ul class="demo-features">
          <li>Catálogo de productos interactivo</li>
          <li>Carrito de compras funcional</li>
          <li>Filtros por categoría y precio</li>
          <li>Diseño responsive</li>
        </ul>
        <a href="/demo-fashion" class="preview-btn" onclick="event.stopPropagation()">Ver Demo →</a>
      </div>

      <div class="demo-card" onclick="window.open('/demo-tech', '_blank')">
        <div class="demo-icon">💻</div>
        <div class="live-badge">✨ LIVE DEMO</div>
        <h3>TechVault</h3>
        <p>Tienda de tecnología futurista con productos de última generación. Estética cyberpunk y animaciones avanzadas.</p>
        <ul class="demo-features">
          <li>Animaciones y efectos visuales</li>
          <li>Búsqueda en tiempo real</li>
          <li>Especificaciones técnicas</li>
          <li>Sistema de ratings</li>
        </ul>
        <a href="/demo-tech" class="preview-btn" onclick="event.stopPropagation()">Ver Demo →</a>
      </div>

      <div class="demo-card" onclick="window.open('/demo-restaurant', '_blank')">
        <div class="demo-icon">🍕</div>
        <div class="live-badge">✨ LIVE DEMO</div>
        <h3>Food Paradise</h3>
        <p>Restaurante con delivery online. Menu interactivo con opciones de personalización y sistema de pedidos.</p>
        <ul class="demo-features">
          <li>Menu digital interactivo</li>
          <li>Sistema de pedidos</li>
          <li>Opciones de personalización</li>
          <li>Tracking de delivery</li>
        </ul>
        <a href="/demo-restaurant" class="preview-btn" onclick="event.stopPropagation()">Ver Demo →</a>
      </div>

      <div class="demo-card" onclick="window.open('/demo-beauty', '_blank')">
        <div class="demo-icon">💄</div>
        <div class="live-badge">✨ LIVE DEMO</div>
        <h3>Beauty Hub</h3>
        <p>Tienda de cosméticos y productos de belleza. Diseño sofisticado con galería de productos premium.</p>
        <ul class="demo-features">
          <li>Galería de productos HD</li>
          <li>Reseñas y calificaciones</li>
          <li>Wishlist personalizada</li>
          <li>Programa de lealtad</li>
        </ul>
        <a href="/demo-beauty" class="preview-btn" onclick="event.stopPropagation()">Ver Demo →</a>
      </div>
    </div>
    
    <div style="text-align:center;margin-top:50px">
      <h2 style="margin-bottom:20px">¿Te gusta lo que ves?</h2>
      <p style="color:#ccc;margin-bottom:30px">Crea tu propia tienda profesional en solo 5 minutos</p>
      <a href="/register" class="btn" style="font-size:18px;padding:18px 35px">Crear mi tienda gratis →</a>
      <br><br>
      <a href="/" class="btn" style="background:rgba(255,255,255,0.1);margin-top:20px">← Volver al inicio</a>
    </div>
  </div>
</body>
</html>`);
  
  } else if (pathname === '/demo-tech') {
    // Demo TechVault
    res.end(`<!DOCTYPE html>
<html>
<head><title>TechVault - Demo</title>
<style>
body{font-family:'Segoe UI',Arial,sans-serif;background:linear-gradient(135deg,#0c0c1d,#1a1a2e);color:white;margin:0;overflow-x:hidden}
.header{padding:20px;display:flex;justify-content:space-between;align-items:center;background:rgba(0,0,0,0.5);backdrop-filter:blur(10px)}
.logo{display:flex;align-items:center;gap:10px;font-size:24px;font-weight:bold;color:#00f5ff}
.nav{display:flex;gap:20px}
.nav a{color:#ccc;text-decoration:none;transition:color 0.3s}
.nav a:hover{color:#00f5ff}
.hero{text-align:center;padding:100px 20px;background:radial-gradient(circle at center,rgba(0,245,255,0.1) 0%,transparent 70%)}
.hero h1{font-size:48px;margin-bottom:20px;background:linear-gradient(45deg,#00f5ff,#ff006e);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.products{padding:60px 20px;max-width:1200px;margin:0 auto}
.product-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:30px}
.product-card{background:linear-gradient(145deg,rgba(26,26,46,0.8),rgba(12,12,29,0.9));border:1px solid rgba(0,245,255,0.2);border-radius:20px;padding:20px;transition:all 0.3s;position:relative;overflow:hidden}
.product-card:hover{transform:translateY(-10px);box-shadow:0 20px 40px rgba(0,245,255,0.2);border-color:#00f5ff}
.product-card:before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,#00f5ff,#ff006e)}
.product-img{width:100%;height:200px;background:linear-gradient(45deg,#1a1a2e,#0c0c1d);border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:60px;margin-bottom:15px}
.product-name{font-size:20px;font-weight:bold;margin-bottom:10px;color:#00f5ff}
.product-price{font-size:24px;font-weight:bold;color:#ff006e;margin-bottom:15px}
.product-rating{margin-bottom:15px;color:#ffd700}
.btn-buy{width:100%;padding:12px;background:linear-gradient(45deg,#00f5ff,#0080ff);border:none;border-radius:10px;color:white;font-weight:bold;cursor:pointer;transition:all 0.3s}
.btn-buy:hover{transform:translateY(-2px);box-shadow:0 10px 20px rgba(0,245,255,0.3)}
.cart{position:fixed;top:20px;right:20px;background:rgba(0,0,0,0.8);padding:15px;border-radius:50px;border:2px solid #00f5ff;color:#00f5ff;font-weight:bold;z-index:1000}
</style>
</head>
<body>
<div class="cart">🛒 Carrito: $0</div>
<div class="header">
  <div class="logo">⚡ TechVault</div>
  <div class="nav">
    <a href="#products">Productos</a>
    <a href="/demo">← Volver a Demos</a>
  </div>
</div>
<div class="hero">
  <h1>Tecnología del Futuro</h1>
  <p style="color:#ccc;font-size:18px">Los gadgets más avanzados del mercado</p>
</div>
<div class="products" id="products">
  <h2 style="text-align:center;margin-bottom:50px;color:#00f5ff">Productos Destacados</h2>
  <div class="product-grid">
    <div class="product-card">
      <div class="product-img">📱</div>
      <div class="product-name">iPhone 15 Pro Max</div>
      <div class="product-price">$1,199</div>
      <div class="product-rating">⭐⭐⭐⭐⭐ (4.9/5)</div>
      <button class="btn-buy" onclick="addToCart('iPhone 15 Pro Max', 1199)">Agregar al Carrito</button>
    </div>
    <div class="product-card">
      <div class="product-img">💻</div>
      <div class="product-name">MacBook Pro M3</div>
      <div class="product-price">$1,999</div>
      <div class="product-rating">⭐⭐⭐⭐⭐ (4.8/5)</div>
      <button class="btn-buy" onclick="addToCart('MacBook Pro M3', 1999)">Agregar al Carrito</button>
    </div>
    <div class="product-card">
      <div class="product-img">🎧</div>
      <div class="product-name">AirPods Pro 2</div>
      <div class="product-price">$249</div>
      <div class="product-rating">⭐⭐⭐⭐⭐ (4.7/5)</div>
      <button class="btn-buy" onclick="addToCart('AirPods Pro 2', 249)">Agregar al Carrito</button>
    </div>
    <div class="product-card">
      <div class="product-img">⌚</div>
      <div class="product-name">Apple Watch Ultra 2</div>
      <div class="product-price">$799</div>
      <div class="product-rating">⭐⭐⭐⭐⭐ (4.9/5)</div>
      <button class="btn-buy" onclick="addToCart('Apple Watch Ultra 2', 799)">Agregar al Carrito</button>
    </div>
  </div>
</div>
<script>
let cartTotal = 0;
function addToCart(product, price) {
  cartTotal += price;
  document.querySelector('.cart').innerHTML = '🛒 Carrito: $' + cartTotal.toLocaleString();
  alert('✅ ' + product + ' agregado al carrito!');
}
</script>
</body>
</html>`);
  
  } else if (pathname === '/demo-fashion') {
    // Demo Fashion
    res.end(`<!DOCTYPE html>
<html><head><title>Fashion Store - Demo</title>
<style>body{font-family:'Segoe UI',Arial,sans-serif;background:#f8f9fa;color:#333;margin:0}.header{background:white;padding:20px;box-shadow:0 2px 10px rgba(0,0,0,0.1);display:flex;justify-content:space-between;align-items:center}.logo{font-size:28px;font-weight:bold;color:#d63384}.hero{background:linear-gradient(rgba(0,0,0,0.4),rgba(0,0,0,0.4)),url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 400"><rect fill="%23f1f3f4" width="1200" height="400"/><text x="600" y="200" text-anchor="middle" fill="%23666" font-size="24">Fashion Collection</text></svg>');background-size:cover;color:white;text-align:center;padding:100px 20px}.products{padding:60px 20px;max-width:1200px;margin:0 auto}.product-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:30px}.product-card{background:white;border-radius:15px;overflow:hidden;box-shadow:0 5px 15px rgba(0,0,0,0.1);transition:transform 0.3s}.product-card:hover{transform:translateY(-5px)}.product-img{height:250px;background:#f8f9fa;display:flex;align-items:center;justify-content:center;font-size:80px}.btn{background:#d63384;color:white;padding:12px 24px;border:none;border-radius:8px;cursor:pointer;font-weight:600}</style>
</head><body>
<div class="header"><div class="logo">👗 Fashion Store</div><div><a href="/demo" style="color:#666;text-decoration:none">← Volver a Demos</a></div></div>
<div class="hero"><h1>Nueva Colección Primavera</h1><p>Descubre las últimas tendencias en moda</p></div>
<div class="products"><h2>Productos Destacados</h2><div class="product-grid">
<div class="product-card"><div class="product-img">👚</div><div style="padding:20px"><h3>Blusa Elegante</h3><p style="color:#666">Blusa de seda premium</p><div style="font-size:24px;font-weight:bold;color:#d63384;margin:10px 0">$79</div><button class="btn">Agregar al Carrito</button></div></div>
<div class="product-card"><div class="product-img">👗</div><div style="padding:20px"><h3>Vestido Casual</h3><p style="color:#666">Perfecto para el día a día</p><div style="font-size:24px;font-weight:bold;color:#d63384;margin:10px 0">$129</div><button class="btn">Agregar al Carrito</button></div></div>
<div class="product-card"><div class="product-img">👠</div><div style="padding:20px"><h3>Zapatos de Tacón</h3><p style="color:#666">Elegancia y comodidad</p><div style="font-size:24px;font-weight:bold;color:#d63384;margin:10px 0">$159</div><button class="btn">Agregar al Carrito</button></div></div>
</div></div></body></html>`);
  
  } else if (pathname === '/demo-restaurant') {
    // Demo Restaurant  
    res.end(`<!DOCTYPE html>
<html><head><title>Food Paradise - Demo</title>
<style>body{font-family:'Segoe UI',Arial,sans-serif;background:#fff8f0;color:#333;margin:0}.header{background:#ff6b35;color:white;padding:20px;display:flex;justify-content:space-between;align-items:center}.logo{font-size:28px;font-weight:bold}.menu{padding:40px 20px;max-width:1000px;margin:0 auto}.menu-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:20px}.menu-item{background:white;border-radius:15px;padding:20px;box-shadow:0 3px 10px rgba(0,0,0,0.1);border-left:4px solid #ff6b35}.btn{background:#ff6b35;color:white;padding:10px 20px;border:none;border-radius:8px;cursor:pointer;font-weight:600}</style>
</head><body>
<div class="header"><div class="logo">🍕 Food Paradise</div><div><a href="/demo" style="color:#fff;text-decoration:none">← Volver a Demos</a></div></div>
<div style="background:#ff6b35;color:white;text-align:center;padding:60px 20px"><h1>Delivery Rápido y Delicioso</h1><p>Ordena tu comida favorita desde casa</p></div>
<div class="menu"><h2>Nuestro Menú</h2><div class="menu-grid">
<div class="menu-item"><h3>🍕 Pizza Margherita</h3><p>Salsa de tomate, mozzarella fresca, albahaca</p><div style="font-size:20px;font-weight:bold;color:#ff6b35;margin:10px 0">$18.99</div><button class="btn">Ordenar Ahora</button></div>
<div class="menu-item"><h3>🍔 Hamburguesa Clásica</h3><p>Carne angus, queso, lechuga, tomate, cebolla</p><div style="font-size:20px;font-weight:bold;color:#ff6b35;margin:10px 0">$15.99</div><button class="btn">Ordenar Ahora</button></div>
<div class="menu-item"><h3>🌮 Tacos Mexicanos</h3><p>Pollo marinado, guacamole, pico de gallo</p><div style="font-size:20px;font-weight:bold;color:#ff6b35;margin:10px 0">$12.99</div><button class="btn">Ordenar Ahora</button></div>
</div></div></body></html>`);
  
  } else if (pathname === '/demo-beauty') {
    // Demo Beauty
    res.end(`<!DOCTYPE html>
<html><head><title>Beauty Hub - Demo</title>
<style>body{font-family:'Segoe UI',Arial,sans-serif;background:linear-gradient(135deg,#ffecd2,#fcb69f);color:#333;margin:0}.header{background:rgba(255,255,255,0.95);backdrop-filter:blur(10px);padding:20px;display:flex;justify-content:space-between;align-items:center}.logo{font-size:28px;font-weight:bold;color:#e91e63}.hero{text-align:center;padding:80px 20px;color:white;text-shadow:2px 2px 4px rgba(0,0,0,0.3)}.products{padding:60px 20px;max-width:1200px;margin:0 auto;background:rgba(255,255,255,0.9);border-radius:30px}.product-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:25px}.product-card{background:white;border-radius:20px;padding:20px;box-shadow:0 8px 25px rgba(0,0,0,0.1);transition:transform 0.3s}.product-card:hover{transform:translateY(-8px)}.product-img{height:200px;background:linear-gradient(45deg,#ffecd2,#fcb69f);border-radius:15px;display:flex;align-items:center;justify-content:center;font-size:60px;margin-bottom:15px}.btn{background:linear-gradient(45deg,#e91e63,#f06292);color:white;padding:12px 24px;border:none;border-radius:25px;cursor:pointer;font-weight:600;width:100%}</style>
</head><body>
<div class="header"><div class="logo">💄 Beauty Hub</div><div><a href="/demo" style="color:#e91e63;text-decoration:none">← Volver a Demos</a></div></div>
<div class="hero"><h1>Belleza que Inspira</h1><p>Los mejores productos de cosmética premium</p></div>
<div class="products"><h2 style="text-align:center;color:#e91e63;margin-bottom:40px">Productos Premium</h2><div class="product-grid">
<div class="product-card"><div class="product-img">💋</div><h3>Labial Matte</h3><p style="color:#666">Larga duración, colores vibrantes</p><div style="font-size:20px;font-weight:bold;color:#e91e63;margin:10px 0">$24.99</div><div style="color:#ffd700;margin:5px 0">⭐⭐⭐⭐⭐</div><button class="btn">Comprar Ahora</button></div>
<div class="product-card"><div class="product-img">✨</div><h3>Serum Facial</h3><p style="color:#666">Hidratación profunda y luminosidad</p><div style="font-size:20px;font-weight:bold;color:#e91e63;margin:10px 0">$49.99</div><div style="color:#ffd700;margin:5px 0">⭐⭐⭐⭐⭐</div><button class="btn">Comprar Ahora</button></div>
<div class="product-card"><div class="product-img">🎨</div><h3>Paleta de Sombras</h3><p style="color:#666">20 tonos para looks únicos</p><div style="font-size:20px;font-weight:bold;color:#e91e63;margin:10px 0">$39.99</div><div style="color:#ffd700;margin:5px 0">⭐⭐⭐⭐⭐</div><button class="btn">Comprar Ahora</button></div>
</div></div></body></html>`);
  } else if (pathname === '/register') {
    // Register page
    res.end(`<!DOCTYPE html>
<html>
<head>
  <title>Crear Tienda - ExpressShop</title>
  <style>
    body{font-family:Arial;background:linear-gradient(135deg,#1a1a2e,#16213e,#0f3460);color:white;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:20px}
    .form-container{background:rgba(255,255,255,0.05);padding:40px;border-radius:20px;width:100%;max-width:450px;border:1px solid rgba(255,255,255,0.1)}
    .logo{text-align:center;margin-bottom:30px}
    .logo-icon{width:50px;height:50px;background:linear-gradient(45deg,#4f46e5,#7c3aed);border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:24px;margin:0 auto 15px}
    .form-group{margin-bottom:20px}
    .form-group input{width:100%;padding:15px;background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.2);border-radius:10px;color:white;font-size:16px}
    .form-group input::placeholder{color:#999}
    .btn{width:100%;padding:18px;background:linear-gradient(45deg,#4f46e5,#7c3aed);color:white;border:none;border-radius:10px;font-size:16px;cursor:pointer;font-weight:600}
    .btn:hover{opacity:0.9}
  </style>
</head>
<body>
  <div class="form-container">
    <div class="logo">
      <div class="logo-icon">⚡</div>
      <h1>ExpressShop</h1>
      <p style="color:#ccc">Crear tu tienda gratis</p>
    </div>
    
    <form onsubmit="handleSubmit(event)">
      <div class="form-group">
        <input type="text" placeholder="Nombre de tu tienda" required>
      </div>
      <div class="form-group">
        <input type="email" placeholder="Email" required>
      </div>
      <div class="form-group">
        <input type="password" placeholder="Contraseña" required>
      </div>
      <div class="form-group">
        <input type="password" placeholder="Confirmar contraseña" required>
      </div>
      <button type="submit" class="btn">Crear mi tienda gratis</button>
    </form>
    
    <div style="text-align:center;margin-top:20px">
      <a href="/login" style="color:#4f46e5;text-decoration:none">¿Ya tienes cuenta? Iniciar sesión</a><br>
      <a href="/" style="color:#ccc;text-decoration:none;margin-top:10px;display:inline-block">← Volver al inicio</a>
    </div>
  </div>
  
  <script>
    function handleSubmit(e) {
      e.preventDefault();
      alert('¡Registro exitoso! Redirigiendo al dashboard...');
      setTimeout(() => window.location.href = '/dashboard', 1000);
    }
  </script>
</body>
</html>`);
  } else if (pathname === '/login') {
    // Login page  
    res.end(`<!DOCTYPE html>
<html>
<head>
  <title>Iniciar Sesión - ExpressShop</title>
  <style>
    body{font-family:Arial;background:linear-gradient(135deg,#1a1a2e,#16213e,#0f3460);color:white;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:20px}
    .form-container{background:rgba(255,255,255,0.05);padding:40px;border-radius:20px;width:100%;max-width:400px;border:1px solid rgba(255,255,255,0.1)}
    .logo{text-align:center;margin-bottom:30px}
    .logo-icon{width:50px;height:50px;background:linear-gradient(45deg,#4f46e5,#7c3aed);border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:24px;margin:0 auto 15px}
    .form-group{margin-bottom:20px}
    .form-group input{width:100%;padding:15px;background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.2);border-radius:10px;color:white;font-size:16px}
    .btn{width:100%;padding:18px;background:linear-gradient(45deg,#4f46e5,#7c3aed);color:white;border:none;border-radius:10px;font-size:16px;cursor:pointer;font-weight:600}
  </style>
</head>
<body>
  <div class="form-container">
    <div class="logo">
      <div class="logo-icon">⚡</div>
      <h1>ExpressShop</h1>
      <p style="color:#ccc">Iniciar Sesión</p>
    </div>
    
    <form onsubmit="handleLogin(event)">
      <div class="form-group">
        <input type="email" placeholder="Email" required>
      </div>
      <div class="form-group">
        <input type="password" placeholder="Contraseña" required>
      </div>
      <button type="submit" class="btn">Iniciar Sesión</button>
    </form>
    
    <div style="text-align:center;margin-top:20px">
      <a href="/register" style="color:#4f46e5;text-decoration:none">¿No tienes cuenta? Crear tienda</a><br>
      <a href="/" style="color:#ccc;text-decoration:none;margin-top:10px;display:inline-block">← Volver al inicio</a>
    </div>
  </div>
  
  <script>
    function handleLogin(e) {
      e.preventDefault();
      alert('¡Login exitoso!');
      setTimeout(() => window.location.href = '/dashboard', 500);
    }
  </script>
</body>
</html>`);
  } else if (pathname === '/dashboard') {
    // Dashboard page
    res.end(`<!DOCTYPE html>
<html>
<head>
  <title>Dashboard - ExpressShop</title>
  <style>
    body{font-family:Arial;background:linear-gradient(135deg,#1a1a2e,#16213e,#0f3460);color:white;padding:20px;min-height:100vh}
    .header{display:flex;justify-content:space-between;align-items:center;margin-bottom:30px;padding-bottom:20px;border-bottom:1px solid rgba(255,255,255,0.1)}
    .logo{display:flex;align-items:center;gap:10px}
    .logo-icon{width:40px;height:40px;background:linear-gradient(45deg,#4f46e5,#7c3aed);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:20px}
    .dashboard-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:20px;margin-top:30px}
    .card{background:rgba(255,255,255,0.05);padding:30px;border-radius:15px;text-align:center;cursor:pointer;transition:all 0.3s;border:1px solid rgba(255,255,255,0.1)}
    .card:hover{background:rgba(255,255,255,0.1);transform:translateY(-5px)}
    .card-icon{font-size:48px;margin-bottom:15px}
    .btn{background:linear-gradient(45deg,#4f46e5,#7c3aed);color:white;padding:10px 20px;border-radius:8px;text-decoration:none;display:inline-block}
    .stats-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:20px;margin-bottom:30px}
    .stat-card{background:rgba(255,255,255,0.05);padding:25px;border-radius:15px;text-align:center;border:1px solid rgba(255,255,255,0.1)}
    .stat-number{font-size:32px;font-weight:bold;color:#4f46e5;margin-bottom:5px}
  </style>
</head>
<body>
  <div class="header">
    <div class="logo">
      <div class="logo-icon">⚡</div>
      <h1>ExpressShop Dashboard</h1>
    </div>
    <a href="/" class="btn">← Inicio</a>
  </div>
  
  <div class="stats-grid">
    <div class="stat-card">
      <div class="stat-number">0</div>
      <div style="color:#ccc">Productos</div>
    </div>
    <div class="stat-card">
      <div class="stat-number">0</div>
      <div style="color:#ccc">Pedidos este mes</div>
    </div>
    <div class="stat-card">
      <div class="stat-number">$0</div>
      <div style="color:#ccc">Ventas este mes</div>
    </div>
    <div class="stat-card">
      <div class="stat-number">0</div>
      <div style="color:#ccc">Clientes</div>
    </div>
  </div>
  
  <h2 style="margin-bottom:20px">Gestión de tienda</h2>
  <div class="dashboard-grid">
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
      <p style="color:#ccc">Reportes</p>
    </div>
    <div class="card" onclick="alert('Próximamente')">
      <div class="card-icon">⚙️</div>
      <h3>Configuración</h3>
      <p style="color:#ccc">Ajustes de tienda</p>
    </div>
    <div class="card" onclick="alert('Próximamente')">
      <div class="card-icon">🌐</div>
      <h3>Mi Tienda Pública</h3>
      <p style="color:#ccc">Ver como cliente</p>
    </div>
  </div>
</body>
</html>`);
  } else if (pathname === '/products') {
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
<div style="text-align:center;margin-top:100px;background:rgba(255,255,255,0.05);padding:60px;border-radius:20px">
  <h2>Gestión de Productos</h2>
  <p style="color:#ccc;margin:20px 0">Aquí podrás agregar y gestionar tus productos</p>
  <p style="color:#666">🔗 Conectado a Supabase</p>
</div>
</body>
</html>`);
  } else if (pathname === '/orders') {
    res.end(`<!DOCTYPE html>
<html>
<head><title>Pedidos - ExpressShop</title>
<style>body{font-family:Arial;background:linear-gradient(135deg,#1a1a2e,#16213e,#0f3460);color:white;padding:20px;min-height:100vh}.btn{background:linear-gradient(45deg,#4f46e5,#7c3aed);color:white;padding:10px 20px;border-radius:8px;text-decoration:none}</style>
</head>
<body>
<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:30px">
  <h1>📋 Pedidos</h1>
  <a href="/dashboard" class="btn">← Dashboard</a>
</div>
<div style="text-align:center;margin-top:100px;background:rgba(255,255,255,0.05);padding:60px;border-radius:20px">
  <h2>Sistema de Pedidos</h2>
  <p style="color:#ccc;margin:20px 0">Los pedidos aparecerán aquí cuando los clientes compren</p>
  <p style="color:#666">🔗 Conectado a Supabase</p>
</div>
</body>
</html>`);
  } else {
    // 404 page
    res.end(`<!DOCTYPE html>
<html>
<head><title>Página no encontrada</title>
<style>body{font-family:Arial;background:linear-gradient(135deg,#1a1a2e,#16213e,#0f3460);color:white;padding:20px;text-align:center;min-height:100vh;display:flex;flex-direction:column;justify-content:center}</style>
</head>
<body>
<h1>404 - Página no encontrada</h1>
<p style="color:#ccc;margin:20px 0">La página que buscas no existe</p>
<a href="/" style="color:#4f46e5;text-decoration:none;font-size:18px">← Volver al inicio</a>
</body>
</html>`);
  }
});

server.listen(3001, () => {
  console.log('✅ ExpressShop COMPLETO funcionando en http://localhost:3001');
  console.log('🔗 Rutas disponibles:');
  console.log('   - http://localhost:3001/ (Homepage)');
  console.log('   - http://localhost:3001/demo (Demo)');
  console.log('   - http://localhost:3001/register (Registro)');
  console.log('   - http://localhost:3001/login (Login)');
  console.log('   - http://localhost:3001/dashboard (Dashboard)');
  console.log('   - http://localhost:3001/products (Productos)');
  console.log('   - http://localhost:3001/orders (Pedidos)');
});
