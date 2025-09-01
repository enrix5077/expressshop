const http = require('http');
const url = require('url');

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  
  if (pathname === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Test WhatsApp Business - ExpressShop</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { 
      font-family: 'Segoe UI', Arial, sans-serif; 
      background: linear-gradient(135deg, #1a1a2e, #16213e, #0f3460); 
      color: white; 
      min-height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
    }
    .container {
      background: rgba(255,255,255,0.1);
      padding: 40px;
      border-radius: 20px;
      border: 1px solid rgba(255,255,255,0.2);
      max-width: 500px;
      width: 100%;
      text-align: center;
    }
    h1 {
      font-size: 32px;
      margin-bottom: 20px;
      background: linear-gradient(45deg, #25d366, #128c7e);
      -webkit-background-clip: text;
      background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .product {
      background: rgba(255,255,255,0.05);
      padding: 20px;
      border-radius: 15px;
      margin: 20px 0;
      border: 1px solid rgba(255,255,255,0.1);
    }
    .price {
      font-size: 24px;
      font-weight: bold;
      color: #4ade80;
      margin: 10px 0;
    }
    .btn {
      background: linear-gradient(45deg, #25d366, #128c7e);
      color: white;
      padding: 15px 30px;
      border-radius: 25px;
      text-decoration: none;
      margin: 10px;
      display: inline-block;
      font-weight: 600;
      transition: all 0.3s;
      border: none;
      cursor: pointer;
      font-size: 16px;
    }
    .btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(37, 211, 102, 0.4);
    }
    .btn-secondary {
      background: rgba(255,255,255,0.1);
      border: 1px solid rgba(255,255,255,0.2);
    }
    .message-preview {
      background: rgba(37, 211, 102, 0.1);
      border: 1px solid #25d366;
      padding: 20px;
      border-radius: 15px;
      margin: 20px 0;
      text-align: left;
      font-family: monospace;
      font-size: 14px;
      line-height: 1.6;
    }
    .status {
      margin-top: 20px;
      padding: 15px;
      border-radius: 10px;
      display: none;
    }
    .success {
      background: rgba(37, 211, 102, 0.2);
      border: 1px solid #25d366;
      color: #4ade80;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>📱 Test WhatsApp Business</h1>
    <p>Prueba la integración de WhatsApp para ExpressShop</p>
    
    <div class="product">
      <h3>📱 iPhone 15 Pro</h3>
      <p>Smartphone premium con cámara avanzada</p>
      <div class="price">$999.99 USD</div>
    </div>

    <div class="message-preview">
      <strong>📩 Mensaje que se enviará:</strong><br><br>
      🛒 <strong>Nuevo Pedido - ExpressShop</strong><br><br>
      📋 <strong>Productos:</strong><br>
      • iPhone 15 Pro × 1 - $999.99<br><br>
      💰 <strong>Total:</strong> $999.99<br>
      📍 <strong>Envío:</strong> [Dirección cliente]<br>
      📞 <strong>Cliente:</strong> [Nombre] - [Teléfono]<br><br>
      ¡Confirma tu pedido para coordinar pago y entrega! 🚀
    </div>
    
    <button onclick="openWhatsApp()" class="btn">
      📱 Enviar por WhatsApp
    </button>
    
    <button onclick="copyMessage()" class="btn btn-secondary">
      📋 Copiar Mensaje
    </button>
    
    <div id="status" class="status"></div>

    <div style="margin-top: 30px; font-size: 14px; color: #ccc;">
      <strong>📞 WhatsApp Configurado:</strong> +507 6020-9991
    </div>
  </div>

  <script>
    function openWhatsApp() {
      const whatsappNumber = '50760209991';
      const message = encodeURIComponent(
        '🛒 *Nuevo Pedido - ExpressShop*\\n\\n' +
        '📋 *Productos:*\\n' +
        '• iPhone 15 Pro × 1 - $999.99\\n\\n' +
        '💰 *Total:* $999.99\\n' +
        '📍 *Envío:* San Miguelito, Panamá\\n' +
        '📞 *Cliente:* Juan Pérez - +507-1234-5678\\n\\n' +
        '¡Confirma tu pedido para coordinar pago y entrega! 🚀'
      );
      
      const whatsappUrl = \`https://wa.me/\${whatsappNumber}?text=\${message}\`;
      window.open(whatsappUrl, '_blank');
      
      document.getElementById('status').className = 'status success';
      document.getElementById('status').style.display = 'block';
      document.getElementById('status').innerHTML = '✅ ¡WhatsApp abierto! Revisa si se envió correctamente.';
    }

    function copyMessage() {
      const message = 
        '🛒 *Nuevo Pedido - ExpressShop*\\n\\n' +
        '📋 *Productos:*\\n' +
        '• iPhone 15 Pro × 1 - $999.99\\n\\n' +
        '💰 *Total:* $999.99\\n' +
        '📍 *Envío:* San Miguelito, Panamá\\n' +
        '📞 *Cliente:* Juan Pérez - +507-1234-5678\\n\\n' +
        '¡Confirma tu pedido para coordinar pago y entrega! 🚀';
      
      navigator.clipboard.writeText(message).then(() => {
        document.getElementById('status').className = 'status success';
        document.getElementById('status').style.display = 'block';
        document.getElementById('status').innerHTML = '📋 ¡Mensaje copiado al portapapeles!';
      });
    }
  </script>
</body>
</html>`);
    return;
  }
  
  res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end('Página no encontrada');
});

server.listen(3001, () => {
  console.log('📱 Test WhatsApp Business ejecutándose en http://localhost:3001');
  console.log('💬 WhatsApp configurado: +507 6020-9991');
  console.log('');
  console.log('📋 Para probar:');
  console.log('1. Ve a http://localhost:3001');
  console.log('2. Haz clic en "Enviar por WhatsApp"');
  console.log('3. Verifica que abre WhatsApp con mensaje');
  console.log('');
  console.log('🚀 ¡Presiona Ctrl+C para detener!');
});
