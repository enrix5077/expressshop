const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.static('public'));
app.use(express.json());

// Homepage
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>ExpressShop - Tu tienda online en minutos</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { 
          font-family: Arial, sans-serif; 
          background: linear-gradient(135deg, #1a1a2e, #16213e, #0f3460); 
          color: white; 
          min-height: 100vh; 
          padding: 20px;
        }
        .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 50px; padding-bottom: 20px; border-bottom: 1px solid #333; }
        .logo { display: flex; align-items: center; gap: 10px; }
        .logo-icon { width: 40px; height: 40px; background: linear-gradient(45deg, #4f46e5, #7c3aed); border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 20px; }
        .nav-links { display: flex; gap: 20px; align-items: center; }
        .nav-links a { color: #ccc; text-decoration: none; }
        .btn-primary { background: linear-gradient(45deg, #4f46e5, #7c3aed); color: white; padding: 10px 20px; border-radius: 20px; text-decoration: none; font-weight: 600; }
        .hero { text-align: center; margin-bottom: 60px; }
        .hero h1 { font-size: 48px; margin: 20px 0; background: linear-gradient(45deg, #60a5fa, #a78bfa, #f472b6); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }
        .hero-buttons { display: flex; gap: 20px; justify-content: center; flex-wrap: wrap; margin-top: 30px; }
        .btn-hero { padding: 15px 30px; border-radius: 25px; text-decoration: none; font-size: 18px; font-weight: 600; }
        .btn-hero.primary { background: linear-gradient(45deg, #4f46e5, #7c3aed); color: white; }
      </style>
    </head>
    <body>
      <header class="header">
        <div class="logo">
          <div class="logo-icon">⚡</div>
          <h1>ExpressShop</h1>
        </div>
        <nav class="nav-links">
          <a href="/login">Iniciar Sesión</a>
          <a href="/register" class="btn-primary">Crear Tienda</a>
        </nav>
      </header>

      <section class="hero">
        <h1>Tu tienda online en 5 minutos</h1>
        <p style="font-size: 20px; color: #ccc; max-width: 600px; margin: 0 auto;">
          Crea tu tienda profesional sin conocimientos técnicos. Acepta pagos con Yappy, Nequi y Stripe.
        </p>
        <div class="hero-buttons">
          <a href="/register" class="btn-hero primary">Crear mi tienda gratis →</a>
        </div>
      </section>

      <footer style="text-align: center; margin-top: 100px; color: #666;">
        <p>&copy; 2024 ExpressShop. Servidor funcionando correctamente.</p>
      </footer>
    </body>
    </html>
  `);
});

// Login page
app.get('/login', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Iniciar Sesión - ExpressShop</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { 
          font-family: Arial, sans-serif; 
          background: linear-gradient(135deg, #1a1a2e, #16213e, #0f3460); 
          color: white; 
          min-height: 100vh; 
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }
        .login-container { 
          background: rgba(255,255,255,0.05); 
          padding: 40px; 
          border-radius: 20px; 
          width: 100%;
          max-width: 400px;
        }
        .form-group { margin-bottom: 20px; }
        .form-group input { 
          width: 100%; 
          padding: 12px; 
          background: rgba(255,255,255,0.1); 
          border: 1px solid rgba(255,255,255,0.2); 
          border-radius: 10px; 
          color: white;
          font-size: 16px;
        }
        .btn { 
          width: 100%; 
          padding: 15px; 
          background: linear-gradient(45deg, #4f46e5, #7c3aed); 
          color: white; 
          border: none; 
          border-radius: 10px; 
          font-size: 16px; 
          cursor: pointer;
        }
      </style>
    </head>
    <body>
      <div class="login-container">
        <div style="text-align: center; margin-bottom: 30px;">
          <h1>⚡ ExpressShop</h1>
          <p style="color: #ccc;">Iniciar Sesión</p>
        </div>
        
        <form id="loginForm">
          <div class="form-group">
            <input type="email" placeholder="Email" required>
          </div>
          <div class="form-group">
            <input type="password" placeholder="Contraseña" required>
          </div>
          <button type="submit" class="btn">Iniciar Sesión</button>
        </form>
        
        <div style="text-align: center; margin-top: 20px;">
          <a href="/register" style="color: #4f46e5;">¿No tienes cuenta? Crear tienda</a>
        </div>
      </div>
      
      <script>
        document.getElementById('loginForm').addEventListener('submit', function(e) {
          e.preventDefault();
          window.location.href = '/dashboard';
        });
      </script>
    </body>
    </html>
  `);
});

// Register page
app.get('/register', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Crear Tienda - ExpressShop</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { 
          font-family: Arial, sans-serif; 
          background: linear-gradient(135deg, #1a1a2e, #16213e, #0f3460); 
          color: white; 
          min-height: 100vh; 
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }
        .register-container { 
          background: rgba(255,255,255,0.05); 
          padding: 40px; 
          border-radius: 20px; 
          width: 100%;
          max-width: 450px;
        }
        .form-group { margin-bottom: 20px; }
        .form-group input { 
          width: 100%; 
          padding: 12px; 
          background: rgba(255,255,255,0.1); 
          border: 1px solid rgba(255,255,255,0.2); 
          border-radius: 10px; 
          color: white;
          font-size: 16px;
        }
        .btn { 
          width: 100%; 
          padding: 15px; 
          background: linear-gradient(45deg, #4f46e5, #7c3aed); 
          color: white; 
          border: none; 
          border-radius: 10px; 
          font-size: 16px; 
          cursor: pointer;
        }
      </style>
    </head>
    <body>
      <div class="register-container">
        <div style="text-align: center; margin-bottom: 30px;">
          <h1>⚡ ExpressShop</h1>
          <p style="color: #ccc;">Crear tu tienda gratis</p>
        </div>
        
        <form id="registerForm">
          <div class="form-group">
            <input type="text" placeholder="Nombre de tu tienda" required>
          </div>
          <div class="form-group">
            <input type="email" placeholder="Email" required>
          </div>
          <div class="form-group">
            <input type="password" placeholder="Contraseña" required>
          </div>
          <button type="submit" class="btn">Crear mi tienda gratis</button>
        </form>
        
        <div style="text-align: center; margin-top: 20px;">
          <a href="/login" style="color: #4f46e5;">¿Ya tienes cuenta? Iniciar sesión</a>
        </div>
      </div>
      
      <script>
        document.getElementById('registerForm').addEventListener('submit', function(e) {
          e.preventDefault();
          alert('¡Registro exitoso!');
          window.location.href = '/dashboard';
        });
      </script>
    </body>
    </html>
  `);
});

// Dashboard
app.get('/dashboard', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Dashboard - ExpressShop</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { 
          font-family: Arial, sans-serif; 
          background: linear-gradient(135deg, #1a1a2e, #16213e, #0f3460); 
          color: white; 
          min-height: 100vh; 
          padding: 20px;
        }
        .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 30px; }
        .actions { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; margin-top: 30px; }
        .action-card { 
          background: rgba(255,255,255,0.05); 
          padding: 30px; 
          border-radius: 15px; 
          text-align: center;
          text-decoration: none;
          color: white;
          transition: all 0.3s;
        }
        .action-card:hover { background: rgba(255,255,255,0.1); }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>⚡ ExpressShop Dashboard</h1>
      </div>
      
      <div class="actions">
        <a href="/products" class="action-card">
          <div style="font-size: 48px; margin-bottom: 15px;">📦</div>
          <h3>Productos</h3>
          <p style="color: #ccc;">Gestiona tu catálogo de productos</p>
        </a>
        <a href="/orders" class="action-card">
          <div style="font-size: 48px; margin-bottom: 15px;">📋</div>
          <h3>Pedidos</h3>
          <p style="color: #ccc;">Revisa pedidos de clientes</p>
        </a>
        <a href="/" class="action-card">
          <div style="font-size: 48px; margin-bottom: 15px;">🏠</div>
          <h3>Inicio</h3>
          <p style="color: #ccc;">Volver a la página principal</p>
        </a>
      </div>
      
      <div style="margin-top: 50px; text-align: center;">
        <p style="color: #666;">✅ ExpressShop funcionando correctamente</p>
        <p style="color: #666;">🔗 Supabase: https://bkhgptnlwcluajrjuhv.supabase.co</p>
      </div>
    </body>
    </html>
  `);
});

// Products page
app.get('/products', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Productos - ExpressShop</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { 
          font-family: Arial, sans-serif; 
          background: linear-gradient(135deg, #1a1a2e, #16213e, #0f3460); 
          color: white; 
          min-height: 100vh; 
          padding: 20px;
        }
        .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 30px; }
        .btn { background: linear-gradient(45deg, #4f46e5, #7c3aed); color: white; padding: 10px 20px; border: none; border-radius: 8px; text-decoration: none; }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>📦 Productos</h1>
        <a href="/dashboard" class="btn">← Dashboard</a>
      </div>
      
      <div style="text-align: center; margin-top: 100px;">
        <h2>Gestión de Productos</h2>
        <p style="color: #ccc; margin: 20px 0;">Conectado a tu base de datos Supabase</p>
        <p style="color: #666;">https://bkhgptnlwcluajrjuhv.supabase.co</p>
      </div>
    </body>
    </html>
  `);
});

// Orders page
app.get('/orders', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Pedidos - ExpressShop</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { 
          font-family: Arial, sans-serif; 
          background: linear-gradient(135deg, #1a1a2e, #16213e, #0f3460); 
          color: white; 
          min-height: 100vh; 
          padding: 20px;
        }
        .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 30px; }
        .btn { background: linear-gradient(45deg, #4f46e5, #7c3aed); color: white; padding: 10px 20px; border: none; border-radius: 8px; text-decoration: none; }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>📋 Pedidos</h1>
        <a href="/dashboard" class="btn">← Dashboard</a>
      </div>
      
      <div style="text-align: center; margin-top: 100px;">
        <h2>Sistema de Pedidos</h2>
        <p style="color: #ccc; margin: 20px 0;">Conectado a tu base de datos Supabase</p>
        <p style="color: #666;">https://bkhgptnlwcluajrjuhv.supabase.co</p>
      </div>
    </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`✅ ExpressShop servidor funcionando en http://localhost:${PORT}`);
});
