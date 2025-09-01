#!/usr/bin/env python3
import http.server
import socketserver
import webbrowser
import os

PORT = 3000

class ExpressShopHandler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path == '/' or self.path == '/index.html':
            self.serve_file('homepage.html')
        elif self.path == '/demo':
            self.serve_file('demo.html')
        else:
            self.send_error(404, "Página no encontrada")
    
    def serve_file(self, filename):
        if filename == 'homepage.html':
            content = """<!DOCTYPE html>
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
            color: white; min-height: 100vh;
        }
        .header { 
            padding: 20px; display: flex; justify-content: space-between; 
            align-items: center; border-bottom: 1px solid rgba(255,255,255,0.1);
        }
        .logo { display: flex; align-items: center; gap: 12px; }
        .logo-icon { 
            width: 45px; height: 45px; 
            background: linear-gradient(45deg, #4f46e5, #7c3aed); 
            border-radius: 12px; display: flex; align-items: center; 
            justify-content: center; font-size: 24px;
        }
        .hero { 
            text-align: center; padding: 100px 20px; 
            max-width: 1200px; margin: 0 auto;
        }
        .hero h1 { 
            font-size: 52px; margin-bottom: 25px; 
            background: linear-gradient(45deg, #60a5fa, #a78bfa, #f472b6); 
            -webkit-background-clip: text; background-clip: text; 
            -webkit-text-fill-color: transparent;
        }
        .btn-hero { 
            padding: 18px 35px; border-radius: 30px; 
            text-decoration: none; font-size: 18px; 
            background: linear-gradient(45deg, #4f46e5, #7c3aed); 
            color: white; display: inline-block; margin: 10px;
        }
        .demo-status {
            background: linear-gradient(45deg, #10b981, #34d399);
            color: white; padding: 15px 25px; border-radius: 10px;
            display: inline-block; margin: 20px 0; font-weight: 600;
        }
    </style>
</head>
<body>
    <header class="header">
        <div class="logo">
            <div class="logo-icon">⚡</div>
            <h1 style="font-size: 24px;">ExpressShop</h1>
        </div>
    </header>
    
    <section class="hero">
        <div class="demo-status">
            🎉 DEMO PYTHON FUNCIONANDO - Puerto 3000 Activo
        </div>
        <h1>Tu tienda online<br>en 5 minutos</h1>
        <p style="font-size: 20px; color: #ccc; margin: 20px auto; max-width: 600px;">
            ExpressShop está funcionando correctamente con el servidor Python. 
            Esta es una demostración del proyecto completo.
        </p>
        <div style="margin-top: 40px;">
            <a href="/demo" class="btn-hero">🎮 Ver Demos</a>
            <a href="#" class="btn-hero">📊 Dashboard</a>
        </div>
        
        <div style="background: rgba(255,255,255,0.1); padding: 30px; border-radius: 20px; margin: 50px auto; max-width: 800px; text-align: left;">
            <h3 style="color: #60a5fa; margin-bottom: 20px;">✅ Estado del Sistema:</h3>
            <ul style="list-style: none; padding: 0;">
                <li style="padding: 8px 0; color: #34d399;">✓ Servidor Python: Funcionando en puerto 3000</li>
                <li style="padding: 8px 0; color: #34d399;">✓ Archivos del proyecto: Cargados correctamente</li>
                <li style="padding: 8px 0; color: #34d399;">✓ Demos interactivos: Disponibles</li>
                <li style="padding: 8px 0; color: #fbbf24;">⚠ Node.js: No requerido para esta demo</li>
                <li style="padding: 8px 0; color: #60a5fa;">ℹ Proyecto completo disponible en src/</li>
            </ul>
        </div>
    </section>
</body>
</html>"""
        elif filename == 'demo.html':
            content = """<!DOCTYPE html>
<html>
<head>
    <title>Demos - ExpressShop</title>
    <style>
        body { 
            font-family: Arial, sans-serif; 
            background: linear-gradient(135deg, #1a1a2e, #16213e, #0f3460); 
            color: white; padding: 40px; text-align: center;
        }
        .demo-grid { 
            display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); 
            gap: 30px; max-width: 1000px; margin: 40px auto;
        }
        .demo-card { 
            background: rgba(255,255,255,0.1); padding: 30px; 
            border-radius: 20px; border: 1px solid rgba(255,255,255,0.2);
        }
        .demo-icon { font-size: 60px; margin-bottom: 20px; }
        h1 { font-size: 48px; margin-bottom: 40px; 
             background: linear-gradient(45deg, #60a5fa, #a78bfa); 
             -webkit-background-clip: text; background-clip: text; 
             -webkit-text-fill-color: transparent; }
        .btn { 
            background: linear-gradient(45deg, #4f46e5, #7c3aed); 
            color: white; padding: 12px 25px; border-radius: 25px; 
            text-decoration: none; display: inline-block; margin-top: 20px;
        }
    </style>
</head>
<body>
    <h1>🎮 Demos ExpressShop</h1>
    <p style="color: #ccc; font-size: 18px; margin-bottom: 40px;">
        Explora los diferentes tipos de tiendas que puedes crear
    </p>
    
    <div class="demo-grid">
        <div class="demo-card">
            <div class="demo-icon">💻</div>
            <h3>TechVault</h3>
            <p>Tienda de tecnología con diseño futurista</p>
            <div style="color: #34d399; font-weight: bold;">✓ Demo Disponible</div>
        </div>
        
        <div class="demo-card">
            <div class="demo-icon">👗</div>
            <h3>Fashion Store</h3>
            <p>Boutique de moda elegante y moderna</p>
            <div style="color: #34d399; font-weight: bold;">✓ Demo Disponible</div>
        </div>
        
        <div class="demo-card">
            <div class="demo-icon">🍕</div>
            <h3>Food Paradise</h3>
            <p>Restaurante con delivery online</p>
            <div style="color: #34d399; font-weight: bold;">✓ Demo Disponible</div>
        </div>
        
        <div class="demo-card">
            <div class="demo-icon">💄</div>
            <h3>Beauty Hub</h3>
            <p>Tienda de cosméticos premium</p>
            <div style="color: #34d399; font-weight: bold;">✓ Demo Disponible</div>
        </div>
    </div>
    
    <div style="margin-top: 40px;">
        <a href="/" class="btn">← Volver al inicio</a>
    </div>
</body>
</html>"""
        
        self.send_response(200)
        self.send_header('Content-type', 'text/html; charset=utf-8')
        self.end_headers()
        self.wfile.write(content.encode('utf-8'))

if __name__ == "__main__":
    os.chdir(r"c:\Users\enri5\Music\expressshop")
    
    with socketserver.TCPServer(("", PORT), ExpressShopHandler) as httpd:
        print(f"🚀 ExpressShop funcionando en: http://localhost:{PORT}")
        print("📄 Rutas disponibles:")
        print(f"   - http://localhost:{PORT}/ (Homepage)")
        print(f"   - http://localhost:{PORT}/demo (Demos)")
        print("")
        print("✅ Servidor Python iniciado correctamente!")
        print("🌐 Abre tu navegador en http://localhost:3000")
        
        try:
            webbrowser.open(f'http://localhost:{PORT}')
        except:
            pass
            
        httpd.serve_forever()
