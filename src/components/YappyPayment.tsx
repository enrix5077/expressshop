'use client'

import { useState, useEffect } from 'react'

interface YappyPaymentProps {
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

export default function YappyPayment({
  orderId,
  amount,
  customerInfo,
  onSuccess,
  onError,
  onBack
}: YappyPaymentProps) {
  const [loading, setLoading] = useState(false)
  const [yappyToken, setYappyToken] = useState<string | null>(null)

  useEffect(() => {
    // Cargar script de Yappy
    const script = document.createElement('script')
    script.src = process.env.NEXT_PUBLIC_YAPPY_CDN_URL || 'https://bt-cdn-uat.yappycloud.com/v1/cdn/web-component-btn-yappy.js'
    script.async = true
    document.head.appendChild(script)

    // Validar comercio al montar componente
    validateMerchant()

    return () => {
      document.head.removeChild(script)
    }
  }, [])

  const validateMerchant = async () => {
    try {
      const response = await fetch('/api/yappy/validate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        }
      })

      const data = await response.json()

      if (data.success) {
        setYappyToken(data.token)
      } else {
        onError('Error validando comercio Yappy')
      }
    } catch (error) {
      console.error('❌ Error validando Yappy:', error)
      onError('Error de conexión con Yappy')
    }
  }

  const initiateYappyPayment = async () => {
    if (!yappyToken) {
      onError('Token de Yappy no disponible')
      return
    }

    setLoading(true)

    try {
      // Crear orden en Yappy
      const response = await fetch('/api/yappy/create-order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          orderId,
          amount,
          customerInfo,
          token: yappyToken
        })
      })

      const data = await response.json()

      if (data.success) {
        // Redirigir a Yappy para completar el pago
        window.location.href = data.paymentUrl
      } else {
        onError('Error creando orden en Yappy: ' + data.error)
        setLoading(false)
      }

    } catch (error) {
      console.error('❌ Error iniciando pago Yappy:', error)
      onError('Error de conexión al procesar pago')
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <div className="text-6xl mb-4">📱</div>
        <h3 className="text-2xl font-bold text-white mb-2">
          Pago con Yappy
        </h3>
        <div className="bg-gradient-to-r from-green-500/20 to-blue-500/20 border border-green-500/30 rounded-lg p-4 mb-4">
          <p className="text-green-400 font-semibold">
            ✨ Solo 1% de comisión + ITBMS
          </p>
          <p className="text-gray-300 text-sm">
            El método de pago más económico de Panamá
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
            <span className="font-bold text-green-400">${amount.toFixed(2)}</span>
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
          <li>1. Haz clic en "Pagar con Yappy"</li>
          <li>2. Serás redirigido a la app de Yappy</li>
          <li>3. Confirma el pago en tu teléfono</li>
          <li>4. Regresarás automáticamente a la tienda</li>
        </ol>
      </div>

      {/* Estado del Token */}
      {!yappyToken && (
        <div className="text-center text-yellow-400">
          ⏳ Validando comercio Yappy...
        </div>
      )}

      {/* Botones */}
      <div className="space-y-3">
        <button
          onClick={initiateYappyPayment}
          disabled={loading || !yappyToken}
          className={`w-full py-4 px-6 rounded-lg font-bold text-lg transition-all ${
            loading || !yappyToken
              ? 'bg-gray-600 cursor-not-allowed text-gray-400'
              : 'bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white hover:scale-105'
          }`}
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              Creando orden en Yappy...
            </span>
          ) : (
            '📱 Pagar con Yappy'
          )}
        </button>

        <button
          onClick={onBack}
          disabled={loading}
          className="w-full py-3 px-6 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-all"
        >
          ← Volver
        </button>
      </div>

      {/* Footer Info */}
      <div className="text-center text-gray-400 text-xs">
        <p>🔒 Pago procesado de forma segura por Banco General</p>
        <p>🇵🇦 Hecho en Panamá para panameños</p>
      </div>
    </div>
  )
}
