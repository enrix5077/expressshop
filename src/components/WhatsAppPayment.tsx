'use client'

import { useState } from 'react'

interface WhatsAppPaymentProps {
  orderId: string
  amount: number
  customerInfo: {
    name: string
    email: string
    phone: string
  }
  cart: {
    items: any[]
    total: number
  }
  onSuccess: (data: any) => void
  onError: (error: string) => void
  onBack: () => void
}

export default function WhatsAppPayment({
  orderId,
  amount,
  customerInfo,
  cart,
  onSuccess,
  onError,
  onBack
}: WhatsAppPaymentProps) {
  const [loading, setLoading] = useState(false)

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_BUSINESS_NUMBER || '+507-0000-0000'
  
  const generateWhatsAppMessage = () => {
    const items = cart.items.map(item => 
      `• ${item.name} x${item.quantity} - $${(item.price * item.quantity).toFixed(2)}`
    ).join('\n')
    
    const message = `🛒 *Nuevo Pedido ExpressShop*

📋 *Pedido:* #${orderId}
👤 *Cliente:* ${customerInfo.name}
📧 *Email:* ${customerInfo.email}
📱 *Teléfono:* ${customerInfo.phone}

🛍️ *Productos:*
${items}

💰 *Total:* $${amount.toFixed(2)}

✅ *Método de pago:* WhatsApp Business
📍 *Estado:* Pendiente de coordinación

Por favor confirma disponibilidad y método de pago preferido.`

    return encodeURIComponent(message)
  }

  const sendWhatsAppMessage = () => {
    setLoading(true)
    
    const message = generateWhatsAppMessage()
    const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}?text=${message}`
    
    // Abrir WhatsApp en nueva ventana
    window.open(whatsappUrl, '_blank')
    
    // Simular confirmación después de un delay
    setTimeout(() => {
      setLoading(false)
      onSuccess({
        method: 'whatsapp',
        orderId: orderId,
        whatsappNumber: whatsappNumber
      })
    }, 3000)
  }

  const copyOrderDetails = () => {
    const orderDetails = `Pedido ExpressShop #${orderId}
Cliente: ${customerInfo.name}
Email: ${customerInfo.email}
Teléfono: ${customerInfo.phone}
Total: $${amount.toFixed(2)}

Productos:
${cart.items.map(item => 
  `• ${item.name} x${item.quantity} - $${(item.price * item.quantity).toFixed(2)}`
).join('\n')}

WhatsApp: ${whatsappNumber}`

    navigator.clipboard.writeText(orderDetails).then(() => {
      alert('📋 Detalles del pedido copiados al portapapeles')
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <div className="text-6xl mb-4">📱</div>
        <h3 className="text-2xl font-bold text-white mb-2">
          Pedido vía WhatsApp Business
        </h3>
        <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-lg p-4 mb-4">
          <p className="text-green-400 font-semibold">
            💬 Contacto directo y personalizado
          </p>
          <p className="text-gray-300 text-sm">
            0% comisión - Coordina pago directamente
          </p>
        </div>
      </div>

      {/* Información del Pedido */}
      <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
        <h4 className="font-semibold text-white mb-3">📋 Resumen del Pedido</h4>
        <div className="space-y-2 text-gray-300">
          <div className="flex justify-between">
            <span>Pedido:</span>
            <span className="font-mono">#{orderId}</span>
          </div>
          <div className="flex justify-between">
            <span>Total:</span>
            <span className="font-bold text-green-400">${amount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span>Cliente:</span>
            <span>{customerInfo.name}</span>
          </div>
          <div className="flex justify-between">
            <span>WhatsApp:</span>
            <span className="font-mono">{whatsappNumber}</span>
          </div>
        </div>
      </div>

      {/* Productos */}
      <div className="bg-gray-800/30 rounded-lg p-4 border border-gray-600">
        <h4 className="font-semibold text-white mb-3">🛍️ Productos</h4>
        <div className="space-y-2">
          {cart.items.map((item, index) => (
            <div key={index} className="flex justify-between text-gray-300 text-sm">
              <span>{item.name} x{item.quantity}</span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <div className="border-t border-gray-600 pt-2 flex justify-between font-bold text-white">
            <span>Total:</span>
            <span className="text-green-400">${amount.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Instrucciones */}
      <div className="bg-green-900/30 border border-green-500/50 rounded-lg p-4">
        <h4 className="font-semibold text-green-400 mb-2">💡 ¿Cómo funciona?</h4>
        <ol className="text-gray-300 text-sm space-y-2">
          <li>1. 📱 Haz clic en "Enviar pedido por WhatsApp"</li>
          <li>2. 💬 Se abrirá WhatsApp con tu pedido listo</li>
          <li>3. 📞 Coordina método de pago (transferencia, efectivo, etc.)</li>
          <li>4. 🚚 Confirma dirección de entrega</li>
          <li>5. ✅ Recibe confirmación y seguimiento</li>
        </ol>
      </div>

      {/* Métodos de Pago Disponibles */}
      <div className="bg-blue-900/30 border border-blue-500/50 rounded-lg p-4">
        <h4 className="font-semibold text-blue-400 mb-2">💳 Métodos de pago coordinables</h4>
        <div className="grid grid-cols-2 gap-2 text-gray-300 text-sm">
          <div>🏦 Transferencia bancaria</div>
          <div>💵 Efectivo contra entrega</div>
          <div>📱 Yappy (si disponible)</div>
          <div>💳 Punto de venta móvil</div>
        </div>
      </div>

      {/* Botones de Acción */}
      <div className="space-y-3">
        <button
          onClick={sendWhatsAppMessage}
          disabled={loading}
          className={`w-full py-4 px-6 rounded-lg font-bold text-lg transition-all ${
            loading
              ? 'bg-gray-600 cursor-not-allowed text-gray-400'
              : 'bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white hover:scale-105'
          }`}
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              Abriendo WhatsApp...
            </span>
          ) : (
            '📱 Enviar Pedido por WhatsApp'
          )}
        </button>

        <button
          onClick={copyOrderDetails}
          className="w-full py-3 px-6 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-all"
        >
          📋 Copiar Detalles del Pedido
        </button>

        <button
          onClick={onBack}
          disabled={loading}
          className="w-full py-3 px-6 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-all"
        >
          ← Volver
        </button>
      </div>

      {/* Footer Info */}
      <div className="text-center text-gray-400 text-xs">
        <p>💬 Respuesta típica en menos de 1 hora</p>
        <p>🇵🇦 Atención personalizada en español</p>
        <p>📞 {whatsappNumber}</p>
      </div>
    </div>
  )
}
