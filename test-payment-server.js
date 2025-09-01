const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
  const url = req.url;
  
  if (url === '/tienda' || url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>ExpressShop - Test de Pagos</title>
  <script src="https://js.stripe.com/v3/"></script>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { 
      font-family: 'Segoe UI', Arial, sans-serif; 
      background: linear-gradient(135deg, #0a0a23, #1a1a2e, #16213e); 
      color: white; 
      min-height: 100vh; 
    }
    .container { max-width: 1200px; margin: 0 auto; padding: 20px; }
    .header { 
      background: rgba(0,0,0,0.3); 
      backdrop-filter: blur(10px); 
      padding: 20px; 
      margin-bottom: 40px; 
      border-radius: 20px; 
      border: 1px solid rgba(255,255,255,0.1); 
    }
    .header-content { 
      display: flex; 
      justify-content: space-between; 
      align-items: center; 
    }
    .store-info { display: flex; align-items: center; gap: 15px; }
    .store-icon { 
      width: 60px; 
      height: 60px; 
      background: linear-gradient(45deg, #00ff88, #00ccff); 
      border-radius: 15px; 
      display: flex; 
      align-items: center; 
      justify-content: center; 
      font-size: 30px; 
      box-shadow: 0 0 30px rgba(0,255,136,0.3); 
    }
    .cart-btn { 
      position: relative; 
      background: rgba(0,255,136,0.2); 
      border: 1px solid rgba(0,255,136,0.5); 
      color: white; 
      padding: 15px 20px; 
      border-radius: 15px; 
      cursor: pointer; 
      font-size: 20px; 
      transition: all 0.3s; 
    }
    .cart-btn:hover { transform: scale(1.05); box-shadow: 0 0 20px rgba(0,255,136,0.5); }
    .cart-count { 
      position: absolute; 
      top: -5px; 
      right: -5px; 
      background: #ff0080; 
      color: white; 
      border-radius: 50%; 
      width: 25px; 
      height: 25px; 
      display: flex; 
      align-items: center; 
      justify-content: center; 
      font-size: 12px; 
      font-weight: bold; 
    }
    .products-grid { 
      display: grid; 
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); 
      gap: 30px; 
      margin: 40px 0; 
    }
    .product-card { 
      background: rgba(255,255,255,0.05); 
      border-radius: 20px; 
      padding: 25px; 
      border: 1px solid rgba(255,255,255,0.1); 
      transition: all 0.3s; 
    }
    .product-card:hover { 
      transform: translateY(-5px); 
      background: rgba(255,255,255,0.1); 
      box-shadow: 0 10px 30px rgba(0,255,136,0.2); 
    }
    .product-image { 
      width: 100%; 
      height: 200px; 
      background: linear-gradient(45deg, #00ff88, #00ccff); 
      border-radius: 15px; 
      margin-bottom: 20px; 
      display: flex; 
      align-items: center; 
      justify-content: center; 
      font-size: 50px; 
    }
    .product-name { font-size: 20px; font-weight: bold; margin-bottom: 10px; }
    .product-price { 
      font-size: 24px; 
      font-weight: bold; 
      color: #00ff88; 
      margin-bottom: 15px; 
    }
    .add-btn { 
      background: linear-gradient(45deg, #00ff88, #00ccff); 
      color: black; 
      border: none; 
      padding: 12px 25px; 
      border-radius: 10px; 
      font-weight: bold; 
      cursor: pointer; 
      width: 100%; 
      transition: all 0.3s; 
    }
    .add-btn:hover { transform: scale(1.05); }
    .modal { 
      display: none; 
      position: fixed; 
      top: 0; 
      left: 0; 
      width: 100%; 
      height: 100%; 
      background: rgba(0,0,0,0.8); 
      backdrop-filter: blur(10px); 
      z-index: 1000; 
    }
    .modal-content { 
      position: absolute; 
      top: 50%; 
      left: 50%; 
      transform: translate(-50%, -50%); 
      background: linear-gradient(135deg, #1a1a2e, #16213e); 
      border-radius: 20px; 
      padding: 30px; 
      border: 1px solid rgba(255,255,255,0.2); 
      max-width: 500px; 
      width: 90%; 
      max-height: 80vh; 
      overflow-y: auto; 
    }
    .modal-header { 
      display: flex; 
      justify-content: space-between; 
      align-items: center; 
      margin-bottom: 25px; 
      padding-bottom: 15px; 
      border-bottom: 1px solid rgba(255,255,255,0.2); 
    }
    .close-btn { 
      background: none; 
      border: none; 
      color: white; 
      font-size: 24px; 
      cursor: pointer; 
    }
    .cart-item { 
      display: flex; 
      justify-content: space-between; 
      align-items: center; 
      padding: 15px 0; 
      border-bottom: 1px solid rgba(255,255,255,0.1); 
    }
    .cart-total { 
      font-size: 24px; 
      font-weight: bold; 
      color: #00ff88; 
      text-align: center; 
      margin: 20px 0; 
    }
    .checkout-btn { 
      background: linear-gradient(45deg, #00ff88, #00ccff); 
      color: black; 
      border: none; 
      padding: 15px 30px; 
      border-radius: 15px; 
      font-weight: bold; 
      cursor: pointer; 
      width: 100%; 
      font-size: 18px; 
      margin: 20px 0; 
    }
    .checkout-form { 
      display: grid; 
      gap: 15px; 
      margin-top: 20px; 
    }
    .form-group { display: flex; flex-direction: column; }
    .form-group label { margin-bottom: 5px; font-weight: bold; }
    .form-group input, .form-group textarea, .form-group select { 
      padding: 12px; 
      border-radius: 10px; 
      border: 1px solid rgba(255,255,255,0.3); 
      background: rgba(255,255,255,0.1); 
      color: white; 
    }
    .form-group input::placeholder, .form-group textarea::placeholder { color: #ccc; }
    .payment-methods { 
      display: grid; 
      grid-template-columns: repeat(3, 1fr); 
      gap: 10px; 
      margin: 20px 0; 
    }
    .payment-method { 
      padding: 15px; 
      border: 2px solid rgba(255,255,255,0.2); 
      border-radius: 10px; 
      text-align: center; 
      cursor: pointer; 
      transition: all 0.3s; 
    }
    .payment-method.selected { 
      border-color: #00ff88; 
      background: rgba(0,255,136,0.1); 
    }
    .stripe-element { 
      padding: 15px; 
      border-radius: 10px; 
      border: 1px solid rgba(255,255,255,0.3); 
      background: rgba(255,255,255,0.1); 
      margin: 20px 0; 
    }
    .success-message { 
      text-align: center; 
      padding: 40px; 
      background: rgba(0,255,136,0.1); 
      border-radius: 15px; 
      border: 1px solid rgba(0,255,136,0.3); 
    }
  </style>
</head>
<body>
  <div class="container">
    <!-- Header -->
    <div class="header">
      <div class="header-content">
        <div class="store-info">
          <div class="store-icon">⚡</div>
          <div>
            <h1>ExpressShop Demo</h1>
            <p>Test del Sistema de Pagos Completo</p>
          </div>
        </div>
        <button class="cart-btn" onclick="openCart()">
          🛒
          <span class="cart-count" id="cartCount">0</span>
        </button>
      </div>
    </div>

    <!-- Products -->
    <div class="products-grid">
      <div class="product-card">
        <div class="product-image">📱</div>
        <div class="product-name">iPhone 15 Pro</div>
        <div class="product-price">$999.00</div>
        <button class="add-btn" onclick="addToCart('iphone', 'iPhone 15 Pro', 999)">
          ✨ Agregar al Carrito
        </button>
      </div>

      <div class="product-card">
        <div class="product-image">💻</div>
        <div class="product-name">MacBook Air M3</div>
        <div class="product-price">$1,299.00</div>
        <button class="add-btn" onclick="addToCart('macbook', 'MacBook Air M3', 1299)">
          ✨ Agregar al Carrito
        </button>
      </div>

      <div class="product-card">
        <div class="product-image">🎧</div>
        <div class="product-name">AirPods Pro</div>
        <div class="product-price">$249.00</div>
        <button class="add-btn" onclick="addToCart('airpods', 'AirPods Pro', 249)">
          ✨ Agregar al Carrito
        </button>
      </div>

      <div class="product-card">
        <div class="product-image">⌚</div>
        <div class="product-name">Apple Watch Ultra</div>
        <div class="product-price">$799.00</div>
        <button class="add-btn" onclick="addToCart('watch', 'Apple Watch Ultra', 799)">
          ✨ Agregar al Carrito
        </button>
      </div>
    </div>
  </div>

  <!-- Cart Modal -->
  <div id="cartModal" class="modal">
    <div class="modal-content">
      <div class="modal-header">
        <h2>🛒 Tu Carrito</h2>
        <button class="close-btn" onclick="closeCart()">✕</button>
      </div>
      <div id="cartItems"></div>
      <div class="cart-total" id="cartTotal">Total: $0.00</div>
      <button class="checkout-btn" onclick="openCheckout()">💳 Proceder al Pago</button>
    </div>
  </div>

  <!-- Checkout Modal -->
  <div id="checkoutModal" class="modal">
    <div class="modal-content">
      <div class="modal-header">
        <h2>💳 Checkout</h2>
        <button class="close-btn" onclick="closeCheckout()">✕</button>
      </div>
      
      <div id="checkoutStep1">
        <h3>👤 Información del Cliente</h3>
        <form class="checkout-form">
          <div class="form-group">
            <label>Nombre Completo *</label>
            <input type="text" id="customerName" required placeholder="Tu nombre completo">
          </div>
          <div class="form-group">
            <label>Email *</label>
            <input type="email" id="customerEmail" required placeholder="tu@email.com">
          </div>
          <div class="form-group">
            <label>Teléfono *</label>
            <input type="tel" id="customerPhone" required placeholder="+507 6000-0000">
          </div>
          <div class="form-group">
            <label>Dirección *</label>
            <textarea id="customerAddress" required placeholder="Dirección completa"></textarea>
          </div>
          
          <h3 style="margin-top: 20px;">💳 Método de Pago</h3>
          <div class="payment-methods">
            <div class="payment-method selected" onclick="selectPayment('card')" data-method="card">
              <div style="font-size: 30px;">💳</div>
              <div>Tarjeta</div>
            </div>
            <div class="payment-method" onclick="selectPayment('yappy')" data-method="yappy">
              <div style="font-size: 30px;">📱</div>
              <div>Yappy</div>
            </div>
            <div class="payment-method" onclick="selectPayment('cash')" data-method="cash">
              <div style="font-size: 30px;">💵</div>
              <div>Efectivo</div>
            </div>
          </div>
          
          <button type="button" class="checkout-btn" onclick="processCheckout()">
            🚀 Continuar
          </button>
        </form>
      </div>

      <div id="checkoutStep2" style="display: none;">
        <h3>💳 Procesar Pago con Tarjeta</h3>
        <div class="stripe-element" id="stripe-element">
          <p>💳 Usa estos datos de prueba:</p>
          <p><strong>Tarjeta:</strong> 4242 4242 4242 4242</p>
          <p><strong>Fecha:</strong> 12/34</p>
          <p><strong>CVC:</strong> 123</p>
          <p><strong>ZIP:</strong> 12345</p>
        </div>
        
        <button class="checkout-btn" onclick="simulatePayment()">
          🚀 Confirmar Pago
        </button>
        
        <button style="background: rgba(255,255,255,0.1); margin-top: 10px;" class="checkout-btn" onclick="backToInfo()">
          ← Volver
        </button>
      </div>

      <div id="successStep" style="display: none;">
        <div class="success-message">
          <div style="font-size: 60px; margin-bottom: 20px;">🎉</div>
          <h3>¡Pago Procesado Exitosamente!</h3>
          <p style="margin: 20px 0;">Pedido #<span id="orderNumber"></span> confirmado</p>
          <p>📧 Recibirás un email de confirmación</p>
          <button class="checkout-btn" onclick="closeSuccess()">
            ✨ Continuar Comprando
          </button>
        </div>
      </div>
    </div>
  </div>

  <script>
    let cart = [];
    let selectedPaymentMethod = 'card';
    let currentOrderId = null;

    function addToCart(id, name, price) {
      const existingItem = cart.find(item => item.id === id);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        cart.push({ id, name, price, quantity: 1 });
      }
      updateCartUI();
      
      // Efecto visual
      event.target.style.transform = 'scale(0.95)';
      setTimeout(() => {
        event.target.style.transform = 'scale(1)';
      }, 150);
    }

    function updateCartUI() {
      const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
      document.getElementById('cartCount').textContent = cartCount;
      
      const cartItems = document.getElementById('cartItems');
      const cartTotal = document.getElementById('cartTotal');
      
      if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; padding: 40px; color: #ccc;">Tu carrito está vacío</p>';
        cartTotal.textContent = 'Total: $0.00';
        return;
      }
      
      let html = '';
      let total = 0;
      
      cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        html += \`
          <div class="cart-item">
            <div>
              <div style="font-weight: bold;">\${item.name}</div>
              <div style="color: #ccc;">$\${item.price} x \${item.quantity}</div>
            </div>
            <div style="display: flex; align-items: center; gap: 10px;">
              <button onclick="changeQuantity('\${item.id}', -1)" style="background: rgba(255,255,255,0.1); border: none; color: white; padding: 5px 10px; border-radius: 5px; cursor: pointer;">-</button>
              <span>\${item.quantity}</span>
              <button onclick="changeQuantity('\${item.id}', 1)" style="background: rgba(255,255,255,0.1); border: none; color: white; padding: 5px 10px; border-radius: 5px; cursor: pointer;">+</button>
              <button onclick="removeFromCart('\${item.id}')" style="background: rgba(255,0,0,0.2); border: none; color: #ff6b6b; padding: 5px 10px; border-radius: 5px; cursor: pointer;">🗑️</button>
            </div>
          </div>
        \`;
      });
      
      cartItems.innerHTML = html;
      cartTotal.textContent = \`Total: $\${total.toFixed(2)}\`;
    }

    function changeQuantity(id, change) {
      const item = cart.find(item => item.id === id);
      if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
          removeFromCart(id);
        } else {
          updateCartUI();
        }
      }
    }

    function removeFromCart(id) {
      cart = cart.filter(item => item.id !== id);
      updateCartUI();
    }

    function openCart() {
      updateCartUI();
      document.getElementById('cartModal').style.display = 'block';
    }

    function closeCart() {
      document.getElementById('cartModal').style.display = 'none';
    }

    function openCheckout() {
      if (cart.length === 0) {
        alert('Tu carrito está vacío');
        return;
      }
      closeCart();
      document.getElementById('checkoutModal').style.display = 'block';
      document.getElementById('checkoutStep1').style.display = 'block';
      document.getElementById('checkoutStep2').style.display = 'none';
      document.getElementById('successStep').style.display = 'none';
    }

    function closeCheckout() {
      document.getElementById('checkoutModal').style.display = 'none';
    }

    function selectPayment(method) {
      selectedPaymentMethod = method;
      document.querySelectorAll('.payment-method').forEach(el => {
        el.classList.remove('selected');
      });
      document.querySelector(\`[data-method="\${method}"]\`).classList.add('selected');
    }

    function processCheckout() {
      const name = document.getElementById('customerName').value;
      const email = document.getElementById('customerEmail').value;
      const phone = document.getElementById('customerPhone').value;
      const address = document.getElementById('customerAddress').value;

      if (!name || !email || !phone || !address) {
        alert('Por favor completa todos los campos requeridos');
        return;
      }

      // Simular creación de orden
      currentOrderId = 'ORD-' + Math.random().toString(36).substr(2, 9).toUpperCase();

      if (selectedPaymentMethod === 'card') {
        // Mostrar paso de pago con tarjeta
        document.getElementById('checkoutStep1').style.display = 'none';
        document.getElementById('checkoutStep2').style.display = 'block';
      } else {
        // Completar directamente para otros métodos
        completeOrder();
      }
    }

    function backToInfo() {
      document.getElementById('checkoutStep1').style.display = 'block';
      document.getElementById('checkoutStep2').style.display = 'none';
    }

    function simulatePayment() {
      // Simular procesamiento de pago
      document.querySelector('#checkoutStep2 .checkout-btn').textContent = '⏳ Procesando...';
      
      setTimeout(() => {
        completeOrder();
      }, 2000);
    }

    function completeOrder() {
      document.getElementById('orderNumber').textContent = currentOrderId;
      document.getElementById('checkoutStep1').style.display = 'none';
      document.getElementById('checkoutStep2').style.display = 'none';
      document.getElementById('successStep').style.display = 'block';
      
      // Limpiar carrito
      cart = [];
      updateCartUI();
    }

    function closeSuccess() {
      closeCheckout();
      // Reset form
      document.getElementById('checkoutStep1').style.display = 'block';
      document.getElementById('successStep').style.display = 'none';
      document.querySelector('#checkoutStep2 .checkout-btn').textContent = '🚀 Confirmar Pago';
    }

    // Cerrar modales al hacer clic fuera
    window.onclick = function(event) {
      const cartModal = document.getElementById('cartModal');
      const checkoutModal = document.getElementById('checkoutModal');
      
      if (event.target === cartModal) {
        closeCart();
      }
      if (event.target === checkoutModal) {
        closeCheckout();
      }
    }
  </script>
</body>
</html>`);
  }
});

server.listen(3000, () => {
  console.log('🎯 SERVIDOR DE PRUEBA DE PAGOS CORRIENDO');
  console.log('📍 URL: http://localhost:3000');
  console.log('');
  console.log('🧪 INSTRUCCIONES DE PRUEBA:');
  console.log('1. Agrega productos al carrito');
  console.log('2. Haz clic en el carrito (🛒)');
  console.log('3. Procede al checkout');
  console.log('4. Llena la información del cliente');
  console.log('5. Selecciona método de pago:');
  console.log('   - 💳 Tarjeta: Simula Stripe Elements');
  console.log('   - 📱 Yappy: Completa directamente');
  console.log('   - 💵 Efectivo: Completa directamente');
  console.log('6. ¡Prueba el flujo completo!');
  console.log('');
  console.log('✨ ¡Listo para probar el sistema de pagos!');
});

server.on('error', (err) => {
  console.error('❌ Error del servidor:', err);
});
