'use client'

import { useState } from 'react'
import { CartItem } from '@/hooks/useCart'
import { supabase } from '@/lib/supabase'
// import StripePayment from './StripePayment' // Removed - using Payoneer instead
import PayPalPayment from './PayPalPayment'
import WhatsAppPayment from './WhatsAppPayment'

interface CheckoutModalProps {
  isOpen: boolean
  onClose: () => void
  cart: {
    items: CartItem[]
    total: number
    count: number
  }
  clearCart: () => void
  theme: any
}

interface CustomerInfo {
  name: string
  email: string
  phone: string
  address: string
  city: string
  notes: string
}

export default function CheckoutModal({ 
  isOpen, 
  onClose, 
  cart, 
  clearCart, 
  theme 
}: CheckoutModalProps) {
  const [customerInfo, setCustomerInfo] = useState<CustomerInfo>({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    notes: ''
  })
  const [paymentMethod, setPaymentMethod] = useState('paypal')
  const [processing, setProcessing] = useState(false)
  const [currentStep, setCurrentStep] = useState<'info' | 'payment'>('info')
  const [orderId, setOrderId] = useState<string | null>(null)
  const [clientSecret, setClientSecret] = useState<string | null>(null)

  if (!isOpen) return null

  const handleInfoSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setProcessing(true)

    try {
      // Obtener el usuario actual
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        console.error('Usuario no autenticado')
        setProcessing(false)
        return
      }
      
      // Crear order en Supabase
      const orderData = {
        store_id: user.id,
        customer_name: customerInfo.name,
        customer_email: customerInfo.email,
        customer_phone: customerInfo.phone,
        shipping_address: `${customerInfo.address}, ${customerInfo.city}`,
        total_amount: cart.total,
        status: 'pending',
        payment_method: paymentMethod,
        notes: customerInfo.notes
      }

      const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert(orderData)
        .select()
        .single()

      if (orderError) throw orderError

      // Crear order items
      const orderItems = cart.items.map(item => ({
        order_id: order.id,
        product_id: item.id,
        quantity: item.quantity,
        unit_price: item.price,
        total_price: item.price * item.quantity
      }))

      const { error: itemsError } = await supabase
        .from('order_items')
        .insert(orderItems)

      if (itemsError) throw itemsError

      setOrderId(order.id)

      // Procesar según método de pago seleccionado
      if (paymentMethod === 'card') {
        const response = await fetch('/api/create-payment-intent', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            amount: cart.total,
            currency: 'usd',
            orderId: order.id,
            customerEmail: customerInfo.email
          })
        })

        const { clientSecret: secret, error: paymentError } = await response.json()

        if (paymentError) {
          throw new Error(paymentError)
        }

        setClientSecret(secret)
        setCurrentStep('payment')
      } else if (paymentMethod === 'paypal' || paymentMethod === 'whatsapp') {
        // Para PayPal y WhatsApp, ir al paso de pago
        setCurrentStep('payment')
      } else {
        // Para otros métodos de pago (efectivo), completar directamente
        clearCart()
        onClose()
        alert(`🎉 ¡Pedido #${order.id} creado exitosamente!\n\n📧 Recibirás un email de confirmación en ${customerInfo.email}`)
      }
      
    } catch (error) {
      console.error('Error procesando pedido:', error)
      alert('❌ Error al procesar el pedido. Inténtalo de nuevo.')
    } finally {
      setProcessing(false)
    }
  }

  const handlePaymentSuccess = () => {
    clearCart()
    onClose()
    alert(`🎉 ¡Pago procesado exitosamente!\n\nPedido #${orderId} confirmado.\n📧 Recibirás un email de confirmación.`)
  }

  const handlePaymentError = (error: string) => {
    alert(`❌ Error en el pago: ${error}`)
  }

  const updateCustomerInfo = (field: keyof CustomerInfo, value: string) => {
    setCustomerInfo(prev => ({ ...prev, [field]: value }))
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className={`relative w-full max-w-2xl ${theme.cardBg} rounded-2xl border border-white/20 backdrop-blur-xl ${theme.neonEffect} max-h-[90vh] overflow-hidden`}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/20">
          <h2 className={`text-2xl font-bold ${theme.text}`}>
            💳 Checkout - Total: ${cart.total.toFixed(2)}
          </h2>
          <button 
            onClick={onClose}
            className={`p-2 rounded-lg ${theme.text} hover:bg-white/10 transition-all`}
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="p-6 max-h-[70vh] overflow-y-auto">
          {currentStep === 'info' ? (
            <form onSubmit={handleInfoSubmit} className="space-y-6">
            {/* Customer Information */}
            <div>
              <h3 className={`text-lg font-semibold ${theme.text} mb-4`}>👤 Información del Cliente</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className={`block ${theme.text} font-medium mb-2`}>Nombre Completo *</label>
                  <input
                    type="text"
                    required
                    value={customerInfo.name}
                    onChange={(e) => updateCustomerInfo('name', e.target.value)}
                    className={`w-full px-4 py-3 ${theme.headerBg} border border-white/20 rounded-xl ${theme.text} placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-opacity-50`}
                    placeholder="Tu nombre completo"
                  />
                </div>
                
                <div>
                  <label className={`block ${theme.text} font-medium mb-2`}>Email *</label>
                  <input
                    type="email"
                    required
                    value={customerInfo.email}
                    onChange={(e) => updateCustomerInfo('email', e.target.value)}
                    className={`w-full px-4 py-3 ${theme.headerBg} border border-white/20 rounded-xl ${theme.text} placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-opacity-50`}
                    placeholder="tu@email.com"
                  />
                </div>

                <div>
                  <label className={`block ${theme.text} font-medium mb-2`}>Teléfono *</label>
                  <input
                    type="tel"
                    required
                    value={customerInfo.phone}
                    onChange={(e) => updateCustomerInfo('phone', e.target.value)}
                    className={`w-full px-4 py-3 ${theme.headerBg} border border-white/20 rounded-xl ${theme.text} placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-opacity-50`}
                    placeholder="+507 6000-0000"
                  />
                </div>

                <div>
                  <label className={`block ${theme.text} font-medium mb-2`}>Ciudad *</label>
                  <input
                    type="text"
                    required
                    value={customerInfo.city}
                    onChange={(e) => updateCustomerInfo('city', e.target.value)}
                    className={`w-full px-4 py-3 ${theme.headerBg} border border-white/20 rounded-xl ${theme.text} placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-opacity-50`}
                    placeholder="Ciudad de Panamá"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className={`block ${theme.text} font-medium mb-2`}>Dirección de Entrega *</label>
                <textarea
                  required
                  value={customerInfo.address}
                  onChange={(e) => updateCustomerInfo('address', e.target.value)}
                  rows={3}
                  className={`w-full px-4 py-3 ${theme.headerBg} border border-white/20 rounded-xl ${theme.text} placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-opacity-50 resize-none`}
                  placeholder="Dirección completa para la entrega"
                />
              </div>

              <div>
                <label className={`block ${theme.text} font-medium mb-2`}>Notas del Pedido</label>
                <textarea
                  value={customerInfo.notes}
                  onChange={(e) => updateCustomerInfo('notes', e.target.value)}
                  rows={2}
                  className={`w-full px-4 py-3 ${theme.headerBg} border border-white/20 rounded-xl ${theme.text} placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-opacity-50 resize-none`}
                  placeholder="Instrucciones especiales (opcional)"
                />
              </div>
            </div>

            {/* Payment Method */}
            <div>
              <h3 className={`text-lg font-semibold ${theme.text} mb-4`}>💳 Método de Pago</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { id: 'paypal', name: 'PayPal', icon: '🌐', desc: '~3.5%' },
                  { id: 'whatsapp', name: 'WhatsApp', icon: '📱', desc: '0%' },
                  { id: 'card', name: 'Tarjeta', icon: '💳', desc: '~2.9%' },
                  { id: 'cash', name: 'Efectivo', icon: '💵', desc: '0%' }
                ].map((method) => (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => setPaymentMethod(method.id)}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      paymentMethod === method.id
                        ? `border-white/50 ${theme.headerBg}`
                        : 'border-white/20 hover:border-white/30'
                    }`}
                  >
                    <div className="text-2xl mb-2">{method.icon}</div>
                    <div className={`text-sm font-semibold ${theme.text}`}>{method.name}</div>
                    <div className={`text-xs opacity-75 ${theme.text}`}>{method.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Order Summary */}
            <div className={`p-4 ${theme.headerBg} rounded-xl border border-white/20`}>
              <h3 className={`text-lg font-semibold ${theme.text} mb-3`}>📋 Resumen del Pedido</h3>
              <div className="space-y-2">
                {cart.items.map((item) => (
                  <div key={item.id} className={`flex justify-between text-sm ${theme.text}`}>
                    <span>{item.name} x{item.quantity}</span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
                <div className={`border-t border-white/20 pt-2 flex justify-between font-bold ${theme.text}`}>
                  <span>Total:</span>
                  <span style={{ color: theme.accent }}>${cart.total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-4">
              <button 
                type="button"
                onClick={onClose}
                className={`flex-1 py-3 rounded-xl ${theme.text} border border-white/20 hover:bg-white/10 transition-all`}
              >
                ← Volver al Carrito
              </button>
              
              <button 
                type="submit"
                disabled={processing}
                className={`flex-1 py-3 rounded-xl font-semibold text-white transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed ${theme.neonEffect}`}
                style={{ backgroundColor: theme.accent }}
              >
                {processing ? (
                  <>⏳ Procesando...</>
                ) : (
                  <>🚀 Confirmar Pedido</>
                )}
              </button>
            </div>
            </form>
          ) : (
            // Payment Step
            <div className="space-y-6">
              <h3 className={`text-lg font-semibold ${theme.text} mb-4`}>
                💳 Procesar Pago - {paymentMethod === 'paypal' ? 'PayPal' : paymentMethod === 'whatsapp' ? 'WhatsApp Business' : paymentMethod === 'card' ? 'Tarjeta' : 'Efectivo'}
              </h3>
              
              {paymentMethod === 'card' && clientSecret && orderId && (
                <div className="p-4 bg-yellow-100 rounded-lg">
                  <p className="text-yellow-800">Pagos con tarjeta serán implementados con Payoneer próximamente.</p>
                </div>
              )}

              {paymentMethod === 'paypal' && orderId && (
                <PayPalPayment
                  orderId={orderId}
                  amount={cart.total}
                  customerInfo={customerInfo}
                  onSuccess={handlePaymentSuccess}
                  onError={handlePaymentError}
                  onBack={() => setCurrentStep('info')}
                />
              )}

              {paymentMethod === 'whatsapp' && orderId && (
                <WhatsAppPayment
                  orderId={orderId}
                  amount={cart.total}
                  customerInfo={customerInfo}
                  cart={cart}
                  onSuccess={handlePaymentSuccess}
                  onError={handlePaymentError}
                  onBack={() => setCurrentStep('info')}
                />
              )}

              {paymentMethod !== 'whatsapp' && paymentMethod !== 'paypal' && (
                <button 
                  onClick={() => setCurrentStep('info')}
                  className={`w-full py-3 rounded-xl ${theme.text} border border-white/20 hover:bg-white/10 transition-all`}
                >
                  ← Volver a Información
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
