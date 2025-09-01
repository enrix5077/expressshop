'use client'

import { Fragment } from 'react'
import { CartItem } from '@/hooks/useCart'

interface CartModalProps {
  isOpen: boolean
  onClose: () => void
  cart: {
    items: CartItem[]
    total: number
    count: number
  }
  updateQuantity: (productId: string, quantity: number) => void
  removeFromCart: (productId: string) => void
  clearCart: () => void
  onCheckout: () => void
  theme: any
}

export default function CartModal({ 
  isOpen, 
  onClose, 
  cart, 
  updateQuantity, 
  removeFromCart, 
  clearCart, 
  onCheckout,
  theme 
}: CartModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className={`relative w-full max-w-md mx-4 ${theme.cardBg} rounded-2xl border border-white/20 backdrop-blur-xl ${theme.neonEffect} max-h-[90vh] overflow-hidden`}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/20">
          <h2 className={`text-2xl font-bold ${theme.text}`}>
            🛒 Carrito ({cart.count})
          </h2>
          <button 
            onClick={onClose}
            className={`p-2 rounded-lg ${theme.text} hover:bg-white/10 transition-all`}
          >
            ✕
          </button>
        </div>

        {/* Cart Items */}
        <div className="p-6 max-h-96 overflow-y-auto">
          {cart.items.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4 opacity-50">🛒</div>
              <p className={`${theme.text} opacity-70 mb-4`}>Tu carrito está vacío</p>
              <button 
                onClick={onClose}
                className="px-4 py-2 rounded-lg font-medium text-white transition-all hover:scale-105"
                style={{ backgroundColor: theme.accent }}
              >
                Seguir Comprando
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.items.map((item) => (
                <div key={item.id} className={`flex items-center space-x-4 p-4 rounded-xl ${theme.headerBg} border border-white/10`}>
                  <img 
                    src={item.image_url || 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=80&h=80&fit=crop'} 
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  
                  <div className="flex-1 min-w-0">
                    <h4 className={`font-medium ${theme.text} truncate`}>{item.name}</h4>
                    <p className={`text-sm opacity-70 ${theme.text}`}>${item.price}</p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center space-x-2">
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className={`w-8 h-8 rounded-full ${theme.headerBg} ${theme.text} border border-white/20 hover:bg-white/10 transition-all`}
                    >
                      −
                    </button>
                    <span className={`w-8 text-center ${theme.text} font-medium`}>{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className={`w-8 h-8 rounded-full ${theme.headerBg} ${theme.text} border border-white/20 hover:bg-white/10 transition-all`}
                    >
                      +
                    </button>
                  </div>

                  {/* Remove Button */}
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="p-2 text-red-400 hover:text-red-300 transition-all"
                    title="Eliminar producto"
                  >
                    🗑️
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.items.length > 0 && (
          <div className="p-6 border-t border-white/20">
            <div className={`flex items-center justify-between mb-4 text-xl font-bold ${theme.text}`}>
              <span>Total:</span>
              <span style={{ color: theme.accent }}>${cart.total.toFixed(2)}</span>
            </div>

            <div className="space-y-3">
              <button 
                onClick={onCheckout}
                className={`w-full py-3 rounded-xl font-semibold text-white text-lg transition-all hover:scale-105 ${theme.neonEffect}`}
                style={{ backgroundColor: theme.accent }}
              >
                💳 Proceder al Pago
              </button>
              
              <div className="flex space-x-3">
                <button 
                  onClick={onClose}
                  className={`flex-1 py-2 rounded-lg ${theme.text} border border-white/20 hover:bg-white/10 transition-all`}
                >
                  Seguir Comprando
                </button>
                
                <button 
                  onClick={clearCart}
                  className="flex-1 py-2 rounded-lg text-red-400 border border-red-400/20 hover:bg-red-400/10 transition-all"
                >
                  Vaciar Carrito
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
