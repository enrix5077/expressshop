const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  
  if (req.url === '/' || req.url === '/index.html') {
    const html = `
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ExpressShop - Tu tienda online en 5 minutos</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: 'Arial', sans-serif;
            background: linear-gradient(135deg, #1a1a2e, #16213e, #0f3460);
            color: white;
            min-height: 100vh;
            padding: 20px;
        }
        .container { max-width: 1200px; margin: 0 auto; }
        
        header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 50px;
            padding-bottom: 20px;
            border-bottom: 1px solid #333;
            flex-wrap: wrap;
        }
        .logo {
            display: flex;
            align-items: center;
            gap: 10px;
        }
        .logo-icon {
            width: 40px;
            height: 40px;
            background: linear-gradient(45deg, #4f46e5, #7c3aed);
            border-radius: 8px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 20px;
        }
        .nav-links {
            display: flex;
            gap: 20px;
            flex-wrap: wrap;
        }
        .nav-links a {
            color: #ccc;
            text-decoration: none;
            padding: 10px 20px;
            border-radius: 20px;
            transition: all 0.3s;
        }
        .nav-links a:hover { color: white; }
        .btn-primary {
            background: linear-gradient(45deg, #4f46e5, #7c3aed);
            color: white !important;
        }
        .btn-primary:hover {
            background: linear-gradient(45deg, #4338ca, #6d28d9);
        }
        
        .hero {
            text-align: center;
            margin-bottom: 60px;
        }
        .hero h1 {
            font-size: clamp(32px, 8vw, 48px);
            margin: 20px 0;
            background: linear-gradient(45deg, #60a5fa, #a78bfa, #f472b6);
            -webkit-background-clip: text;
            background-clip: text;
            -webkit-text-fill-color: transparent;
            font-weight: bold;
        }
        .hero p {
            font-size: 20px;
            color: #ccc;
            max-width: 600px;
            margin: 0 auto 30px;
            line-height: 1.6;
        }
        .hero-buttons {
            display: flex;
            gap: 20px;
            justify-content: center;
            flex-wrap: wrap;
        }
        .btn {
            padding: 15px 30px;
            border-radius: 25px;
            text-decoration: none;
            font-size: 18px;
            font-weight: 600;
            transition: all 0.3s;
            display: inline-block;
        }
        .btn-hero {
            background: linear-gradient(45deg, #4f46e5, #7c3aed);
            color: white;
        }
        .btn-secondary {
            border: 2px solid #555;
            color: white;
        }
        .btn:hover {
            transform: translateY(-2px);
        }
        
        .stats {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 30px;
            margin-bottom: 60px;
            text-align: center;
        }
        .stat-number {
            font-size: 32px;
            font-weight: bold;
            color: white;
        }
        .stat-label {
            color: #999;
            margin-top: 5px;
        }
        
        .features {
            margin-bottom: 60px;
        }
        .features h2 {
            font-size: 36px;
            text-align: center;
            margin-bottom: 40px;
        }
        .features-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 30px;
        }
        .feature-card {
            background: rgba(255,255,255,0.05);
            padding: 30px;
            border-radius: 20px;
            border: 1px solid rgba(255,255,255,0.1);
            transition: transform 0.3s;
        }
        .feature-card:hover {
            transform: translateY(-5px);
        }
        .feature-icon {
            font-size: 24px;
            margin-bottom: 10px;
        }
        .feature-card h3 {
            font-size: 20px;
            margin: 10px 0;
        }
        .feature-card p {
            color: #ccc;
            line-height: 1.5;
        }
        
        .pricing {
            margin-bottom: 60px;
        }
        .pricing h2 {
            font-size: 36px;
            text-align: center;
            margin-bottom: 40px;
        }
        .pricing-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 30px;
            max-width: 1000px;
            margin: 0 auto;
        }
        .pricing-card {
            background: rgba(255,255,255,0.05);
            border: 1px solid rgba(255,255,255,0.1);
            border-radius: 20px;
            padding: 30px;
            text-align: center;
            position: relative;
            transition: transform 0.3s;
        }
        .pricing-card:hover {
            transform: scale(1.05);
        }
        .pricing-card.popular {
            border: 2px solid #4f46e5;
            transform: scale(1.05);
        }
        .pricing-card.popular::before {
            content: "MÁS POPULAR";
            position: absolute;
            top: -10px;
            left: 50%;
            transform: translateX(-50%);
            background: linear-gradient(45deg, #4f46e5, #7c3aed);
            color: white;
            padding: 5px 20px;
            border-radius: 20px;
            font-size: 12px;
            font-weight: bold;
        }
        .price {
            font-size: 48px;
            font-weight: bold;
            margin: 20px 0;
        }
        .price-small {
            font-size: 16px;
            color: #ccc;
        }
        .features-list {
            list-style: none;
            margin: 20px 0;
        }
        .features-list li {
            padding: 5px 0;
            color: #ccc;
        }
        .features-list li:before {
            content: "✓";
            color: #4ade80;
            margin-right: 10px;
        }
        
        .cta {
            text-align: center;
            padding: 60px 20px;
            background: rgba(0,0,0,0.3);
            border-radius: 20px;
            margin-bottom: 40px;
        }
        .cta h2 {
            font-size: 36px;
            margin-bottom: 20px;
        }
        .cta p {
            font-size: 18px;
            color: #ccc;
            margin-bottom: 30px;
        }
        
        footer {
            text-align: center;
            padding: 40px 0;
            border-top: 1px solid #333;
            color: #999;
        }
        .footer-links {
            margin-top: 20px;
            display: flex;
            justify-content: center;
            gap: 30px;
            flex-wrap: wrap;
        }
        .footer-links a {
            color: #ccc;
            text-decoration: none;
        }
        .footer-links a:hover {
            color: white;
        }

        @media (max-width: 768px) {
            .header { flex-direction: column; gap: 20px; }
            .hero-buttons { flex-direction: column; align-items: center; }
            .btn { width: 100%; max-width: 300px; text-align: center; }
        }
    </style>
</head>
<body>
    <div class="container">
        <header>
            <div class="logo">
                <div class="logo-icon">⚡</div>
                <h1 style="margin: 0; font-size: 24px; font-weight: bold;">ExpressShop</h1>
            </div>
            <nav class="nav-links">
                <a href="/test">Ver Demo</a>
                <a href="#pricing">Precios</a>
                <a href="/auth/login">Iniciar Sesión</a>
                <a href="/auth/register" class="btn-primary">Crear Tienda</a>
            </nav>
        </header>

        <section class="hero">
            <h1>Tu tienda online en 5 minutos</h1>
            <p>Crea tu tienda profesional sin conocimientos técnicos. Acepta pagos con Yappy, Nequi y Stripe.</p>
            <div class="hero-buttons">
                <a href="/auth/register" class="btn btn-hero">Crear mi tienda gratis →</a>
                <a href="/test" class="btn btn-secondary">Ver demo</a>
            </div>
        </section>

        <section class="stats">
            <div>
                <div class="stat-number">2,500+</div>
                <div class="stat-label">Tiendas activas</div>
            </div>
            <div>
                <div class="stat-number">$1.2M+</div>
                <div class="stat-label">En ventas procesadas</div>
            </div>
            <div>
                <div class="stat-number">98%</div>
                <div class="stat-label">Satisfacción del cliente</div>
            </div>
            <div>
                <div class="stat-number">24/7</div>
                <div class="stat-label">Soporte disponible</div>
            </div>
        </section>

        <section class="features">
            <h2>Todo lo que necesitas para vender online</h2>
            <div class="features-grid">
                <div class="feature-card">
                    <div class="feature-icon">⚡</div>
                    <h3>Listo en 5 minutos</h3>
                    <p>Configura tu tienda completa sin conocimientos técnicos</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">💳</div>
                    <h3>Pagos locales</h3>
                    <p>Acepta Yappy, Nequi y tarjetas internacionales con Stripe</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">📱</div>
                    <h3>Móvil primero</h3>
                    <p>Diseño optimizado para que tus clientes compren desde el celular</p>
                </div>
            </div>
        </section>

        <section class="pricing" id="pricing">
            <h2>Planes simples y transparentes</h2>
            <div class="pricing-grid">
                <div class="pricing-card">
                    <h3>Starter</h3>
                    <div class="price">$9<span class="price-small">/mes</span></div>
                    <ul class="features-list">
                        <li>Hasta 50 productos</li>
                        <li>1 tienda online</li>
                        <li>Pagos básicos</li>
                        <li>Soporte por email</li>
                    </ul>
                    <a href="/auth/register" class="btn btn-hero">Comenzar gratis</a>
                </div>
                
                <div class="pricing-card popular">
                    <h3>Pro</h3>
                    <div class="price">$19<span class="price-small">/mes</span></div>
                    <ul class="features-list">
                        <li>Hasta 500 productos</li>
                        <li>3 tiendas online</li>
                        <li>Todos los métodos de pago</li>
                        <li>Analytics avanzados</li>
                        <li>Soporte prioritario</li>
                    </ul>
                    <a href="/auth/register" class="btn btn-hero">Elegir Pro</a>
                </div>
                
                <div class="pricing-card">
                    <h3>Business</h3>
                    <div class="price">$39<span class="price-small">/mes</span></div>
                    <ul class="features-list">
                        <li>Productos ilimitados</li>
                        <li>Tiendas ilimitadas</li>
                        <li>API completa</li>
                        <li>Integraciones avanzadas</li>
                        <li>Soporte dedicado</li>
                    </ul>
                    <a href="/auth/register" class="btn btn-hero">Elegir Business</a>
                </div>
            </div>
        </section>

        <section class="cta">
            <h2>¿Listo para hacer crecer tu negocio?</h2>
            <p>Únete a miles de comerciantes que ya están vendiendo más con ExpressShop</p>
            <a href="/auth/register" class="btn btn-hero">Comenzar ahora - Es gratis →</a>
        </section>

        <footer>
            <p>&copy; 2024 ExpressShop. Todos los derechos reservados.</p>
            <div class="footer-links">
                <a href="/dashboard">Dashboard</a>
                <a href="/test">Demo</a>
                <a href="/auth/login">Login</a>
                <a href="/auth/register">Registro</a>
            </div>
        </footer>
    </div>

    <script>
        // Efectos de interacción
        document.addEventListener('DOMContentLoaded', function() {
            // Animación de entrada
            document.body.style.opacity = '0';
            document.body.style.transition = 'opacity 0.5s ease-in';
            setTimeout(() => {
                document.body.style.opacity = '1';
            }, 100);
            
            // Efecto hover para las cards
            const cards = document.querySelectorAll('.feature-card, .pricing-card');
            cards.forEach(card => {
                card.addEventListener('mouseenter', function() {
                    this.style.boxShadow = '0 20px 40px rgba(79, 70, 229, 0.3)';
                });
                card.addEventListener('mouseleave', function() {
                    this.style.boxShadow = 'none';
                });
            });
        });
    </script>
</body>
</html>`;
    res.end(html);
    
  } else if (req.url === '/test') {
    const html = `
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ExpressShop - Página de Prueba</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background-color: #fff;
            color: #000;
            padding: 20px;
            max-width: 800px;
            margin: 0 auto;
        }
        .header {
            background: linear-gradient(45deg, #4f46e5, #7c3aed);
            color: white;
            padding: 20px;
            border-radius: 10px;
            margin-bottom: 30px;
            text-align: center;
        }
        .info-box {
            background: #f5f5f5;
            padding: 20px;
            border-radius: 10px;
            border-left: 4px solid #4f46e5;
            margin: 20px 0;
        }
        .success {
            background: #d4edda;
            color: #155724;
            border-color: #28a745;
        }
        .back-button {
            display: inline-block;
            background: linear-gradient(45deg, #4f46e5, #7c3aed);
            color: white;
            padding: 10px 20px;
            text-decoration: none;
            border-radius: 5px;
            margin: 20px 0;
        }
        .time {
            font-weight: bold;
            color: #4f46e5;
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>✅ ExpressShop - Página de Prueba</h1>
    </div>
    
    <div class="info-box success">
        <h2>🎉 ¡Funcionando correctamente!</h2>
        <p>Si puedes ver este mensaje, el servidor está funcionando perfectamente.</p>
    </div>
    
    <div class="info-box">
        <h3>📋 Información del Sistema:</h3>
        <p><strong>Servidor:</strong> Node.js HTTP Server</p>
        <p><strong>Puerto:</strong> 3001</p>
        <p><strong>Hora actual:</strong> <span class="time">${new Date().toLocaleString()}</span></p>
        <p><strong>Status:</strong> ✅ Online</p>
    </div>
    
    <div class="info-box">
        <h3>🔗 Enlaces disponibles:</h3>
        <ul>
            <li><a href="/">← Volver a la homepage</a></li>
            <li><a href="http://localhost:3001">Página principal</a></li>
            <li><a href="http://localhost:3001/test">Esta página de prueba</a></li>
        </ul>
    </div>
    
    <a href="/" class="back-button">← Volver a ExpressShop</a>
    
    <script>
        // Actualizar la hora cada segundo
        setInterval(() => {
            document.querySelector('.time').textContent = new Date().toLocaleString();
        }, 1000);
    </script>
</body>
</html>`;
    res.end(html);
    
  } else {
    res.writeHead(404);
    res.end('<h1>404 - Página no encontrada</h1><p><a href="/">Volver a ExpressShop</a></p>');
  }
});

const PORT = 3001;
server.listen(PORT, () => {
  console.log(`🚀 ExpressShop servidor funcionando en:`);
  console.log(`   http://localhost:${PORT}`);
  console.log(`   http://127.0.0.1:${PORT}`);
  console.log(`📄 Páginas disponibles:`);
  console.log(`   / - Homepage con precios`);
  console.log(`   /test - Página de prueba`);
  console.log(`✅ Servidor listo para usar`);
});
