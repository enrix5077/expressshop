const http = require('http');
const url = require('url');

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  
  // Configurar CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  if (pathname === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Test PayPal - ExpressShop</title>
  <script src="https://www.paypal.com/sdk/js?client-id=AVVoOQFCKAb_7HRQyjnhYTaZw1fRjbR5Kd4mSd2oSQMqWxn-ghK1EDU5CRCIFB1lhomdoY1C80ttLHVm&currency=USD&intent=capture"></script>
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
      background: linear-gradient(45deg, #60a5fa, #a78bfa);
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
    #paypal-button-container {
      margin-top: 30px;
    }
    .status {
      margin-top: 20px;
      padding: 15px;
      border-radius: 10px;
      display: none;
    }
    .success {
      background: rgba(34, 197, 94, 0.2);
      border: 1px solid #22c55e;
      color: #4ade80;
    }
    .error {
      background: rgba(239, 68, 68, 0.2);
      border: 1px solid #ef4444;
      color: #f87171;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>🛒 Test PayPal</h1>
    <p>Prueba la integración de PayPal para ExpressShop</p>
    
    <div class="product">
      <h3>📱 iPhone 15 Pro</h3>
      <p>Smartphone premium con cámara avanzada</p>
      <div class="price">$999.99 USD</div>
    </div>
    
    <div id="paypal-button-container"></div>
    
    <div id="status" class="status"></div>
  </div>

  <script>
    paypal.Buttons({
      createOrder: function(data, actions) {
        return actions.order.create({
          purchase_units: [{
            amount: {
              value: '999.99',
              currency_code: 'USD'
            },
            description: 'iPhone 15 Pro - ExpressShop Test'
          }]
        });
      },
      onApprove: function(data, actions) {
        return actions.order.capture().then(function(details) {
          console.log('✅ Pago completado:', details);
          document.getElementById('status').className = 'status success';
          document.getElementById('status').style.display = 'block';
          document.getElementById('status').innerHTML = 
            '🎉 <strong>¡Pago Exitoso!</strong><br>' +
            'Transacción ID: ' + details.id + '<br>' +
            'Pagador: ' + details.payer.name.given_name + ' ' + details.payer.name.surname;
        });
      },
      onError: function(err) {
        console.error('❌ Error en pago:', err);
        document.getElementById('status').className = 'status error';
        document.getElementById('status').style.display = 'block';
        document.getElementById('status').innerHTML = '❌ Error en el pago: ' + err.message;
      },
      onCancel: function(data) {
        console.log('⚠️ Pago cancelado:', data);
        document.getElementById('status').className = 'status error';
        document.getElementById('status').style.display = 'block';
        document.getElementById('status').innerHTML = '⚠️ Pago cancelado por el usuario';
      }
    }).render('#paypal-button-container');
  </script>
</body>
</html>`);
    return;
  }
  
  // 404 para otras rutas
  res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end('Página no encontrada');
});

server.listen(3000, () => {
  console.log('🔥 ExpressShop Test PayPal ejecutándose en http://localhost:3000');
  console.log('💳 PayPal Sandbox configurado y listo para probar');
  console.log('');
  console.log('📋 Para probar:');
  console.log('1. Ve a http://localhost:3000');
  console.log('2. Haz clic en el botón PayPal');
  console.log('3. Usa credenciales de PayPal Sandbox');
  console.log('');
  console.log('🚀 ¡Presiona Ctrl+C para detener el servidor!');
});
