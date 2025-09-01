'use client'

import { useState, useEffect } from 'react'
import { PayPalScriptProvider, PayPalButtons } from '@paypal/react-paypal-js'

interface PayPalPaymentProps {
  orderId: string
  amount: number
  customerInfo: {
    name: string
    email: string
    phone: string
  }
  onSuccess: (data: any) => void
  onError: (error: string) => void
  onBack: () => void
}

export default function PayPalPayment({
  orderId,
  amount,
  customerInfo,
  onSuccess,
  onError,
  onBack
}: PayPalPaymentProps) {
  const [loading, setLoading] = useState(false)
  const [paypalOrderId, setPaypalOrderId] = useState<string | null>(null)

  const clientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || 'demo_paypal_client_id'

  const createOrder = async () => {
    setLoading(true)
    
    try {
      const response = await fetch('/api/paypal/create-order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          orderId,
          amount,
          customerInfo
        })
      })

      const data = await response.json()

      if (data.success) {
        setPaypalOrderId(data.paypalOrderId)
        return data.paypalOrderId
      } else {
        throw new Error(data.error || 'Error creando orden PayPal')
      }
    } catch (error) {
      console.error('❌ Error creando orden PayPal:', error)
      onError('Error creando orden PayPal: ' + (error instanceof Error ? error.message : String(error)))
      return null
    } finally {
      setLoading(false)
    }
  }

  const onApprove = async (data: any) => {
    try {
      console.log('✅ Pago PayPal aprobado:', data)
      onSuccess({
        paypalOrderId: data.orderID,
        payerId: data.payerID,
        orderId: orderId
      })
    } catch (error) {
      console.error('❌ Error procesando aprobación PayPal:', error)
      onError('Error procesando pago PayPal')
    }
  }

  const onErrorHandler = (error: any) => {
    console.error('❌ Error PayPal:', error)
    onError('Error en el pago PayPal: ' + (error.message || 'Error desconocido'))
  }

  const onCancel = (data: any) => {
    console.log('⏹️ Pago PayPal cancelado:', data)
    onBack()
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <div className="text-6xl mb-4">🌐</div>
        <h3 className="text-2xl font-bold text-white mb-2">
          Pago con PayPal
        </h3>
        <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 rounded-lg p-4 mb-4">
          <p className="text-blue-400 font-semibold">
            🌍 Aceptado mundialmente
          </p>
          <p className="text-gray-300 text-sm">
            ~3.5% comisión - Pago seguro y confiable
          </p>
        </div>
      </div>

      {/* Información del Pago */}
      <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
        <h4 className="font-semibold text-white mb-3">📋 Resumen del Pedido</h4>
        <div className="space-y-2 text-gray-300">
          <div className="flex justify-between">
            <span>Pedido:</span>
            <span className="font-mono">#{orderId}</span>
          </div>
          <div className="flex justify-between">
            <span>Total:</span>
            <span className="font-bold text-blue-400">${amount.toFixed(2)} USD</span>
          </div>
          <div className="flex justify-between">
            <span>Cliente:</span>
            <span>{customerInfo.name}</span>
          </div>
          <div className="flex justify-between">
            <span>Email:</span>
            <span>{customerInfo.email}</span>
          </div>
        </div>
      </div>

      {/* Instrucciones */}
      <div className="bg-blue-900/30 border border-blue-500/50 rounded-lg p-4">
        <h4 className="font-semibold text-blue-400 mb-2">💡 Instrucciones</h4>
        <ol className="text-gray-300 text-sm space-y-1">
          <li>1. Haz clic en el botón de PayPal abajo</li>
          <li>2. Inicia sesión en tu cuenta PayPal</li>
          <li>3. Confirma el pago</li>
          <li>4. Regresarás automáticamente a la tienda</li>
        </ol>
      </div>

      {/* PayPal Buttons */}
      {clientId !== 'demo_paypal_client_id' ? (
        <div className="bg-white rounded-lg p-4">
          <PayPalScriptProvider 
            options={{
              clientId: clientId,
              currency: 'USD',
              intent: 'capture'
            }}
          >
            <PayPalButtons
              style={{
                layout: 'vertical',
                color: 'blue',
                shape: 'rect',
                label: 'paypal'
              }}
              disabled={loading}
              createOrder={createOrder}
              onApprove={onApprove}
              onError={onErrorHandler}
              onCancel={onCancel}
            />
          </PayPalScriptProvider>
        </div>
      ) : (
        /* Demo Mode */
        <div className="space-y-3">
          <div className="bg-yellow-900/30 border border-yellow-500/50 rounded-lg p-4">
            <h4 className="font-semibold text-yellow-400 mb-2">⚠️ Modo Demo</h4>
            <p className="text-gray-300 text-sm">
              Para activar PayPal real, necesitas configurar tu Client ID en las variables de entorno.
            </p>
          </div>
          
          <button
            onClick={() => {
              setTimeout(() => {
                onSuccess({
                  paypalOrderId: 'DEMO_ORDER_' + Date.now(),
                  payerId: 'DEMO_PAYER',
                  orderId: orderId
                })
              }, 2000)
            }}
            disabled={loading}
            className={`w-full py-4 px-6 rounded-lg font-bold text-lg transition-all ${
              loading
                ? 'bg-gray-600 cursor-not-allowed text-gray-400'
                : 'bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white hover:scale-105'
            }`}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                Procesando pago demo...
              </span>
            ) : (
              '🌐 Pagar con PayPal (Demo)'
            )}
          </button>
        </div>
      )}

      {/* Back Button */}
      <button
        onClick={onBack}
        disabled={loading}
        className="w-full py-3 px-6 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-all"
      >
        ← Volver
      </button>

      {/* Footer Info */}
      <div className="text-center text-gray-400 text-xs">
        <p>🔒 Pago procesado de forma segura por PayPal</p>
        <p>💳 Acepta tarjetas de crédito, débito y saldo PayPal</p>
      </div>
    </div>
  )
}
