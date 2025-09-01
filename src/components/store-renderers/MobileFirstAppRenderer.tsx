import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ShoppingCart, Menu, Search, Heart, Home, User, Bell, Filter } from 'lucide-react'

interface MobileFirstAppRendererProps {
  store: any
  editMode?: boolean
  onTextEdit?: (id: string, text: string) => void
  onCartAdd?: (product: any) => void
}

export function MobileFirstAppRenderer({ 
  store, 
  editMode = false, 
  onTextEdit, 
  onCartAdd 
}: MobileFirstAppRendererProps) {
  
  const { schema, enriched_products, business_info } = store
  const colors = schema?.designTokens?.colors || {}
  const [activeTab, setActiveTab] = useState('home')
  const [cartCount, setCartCount] = useState(0)

  const handleAddToCart = (product: any) => {
    setCartCount(prev => prev + 1)
    onCartAdd?.(product)
  }

  return (
    <div 
      className="mobile-first-app max-w-sm mx-auto min-h-screen relative overflow-hidden"
      style={{ background: colors.background || '#ffffff' }}
    >
      {/* ===== STATUS BAR ===== */}
      <div className="bg-black text-white px-4 py-2 flex justify-between items-center text-xs">
        <div className="flex items-center gap-1">
          <div className="flex gap-1">
            <div className="w-1 h-1 bg-white rounded-full"></div>
            <div className="w-1 h-1 bg-white rounded-full"></div>
            <div className="w-1 h-1 bg-white rounded-full"></div>
            <div className="w-1 h-1 bg-white/50 rounded-full"></div>
          </div>
          <span className="ml-2">Carrier</span>
        </div>
        <div className="text-center font-medium">9:41</div>
        <div className="flex items-center gap-1">
          <span>100%</span>
          <div className="w-6 h-3 border border-white rounded-sm">
            <div className="w-full h-full bg-green-500 rounded-sm"></div>
          </div>
        </div>
      </div>

      {/* ===== APP HEADER ===== */}
      <header 
        className="px-4 py-6 text-white relative overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${colors.primary || '#6366f1'}, ${colors.secondary || '#8b5cf6'})` }}
      >
        <div className="flex items-center justify-between mb-6">
          <button className="p-2">
            <Menu className="w-6 h-6" />
          </button>
          <h1 className="text-lg font-bold">
            {business_info?.name || 'Mi App'}
          </h1>
          <button className="relative p-2">
            <Bell className="w-6 h-6" />
            <div className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></div>
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <input
            type="text"
            placeholder="Buscar productos..."
            className="w-full px-4 py-3 pl-12 rounded-full bg-white/20 backdrop-blur-sm text-white placeholder-white/70 focus:outline-none focus:bg-white/30 transition-colors"
          />
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/70" />
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-4 right-4 w-16 h-16 bg-white/10 rounded-full"></div>
        <div className="absolute bottom-4 left-4 w-8 h-8 bg-white/5 rounded-full"></div>
      </header>

      {/* ===== QUICK ACTIONS ===== */}
      <section className="px-4 py-6">
        <div className="grid grid-cols-4 gap-4">
          {[
            { icon: '🔥', label: 'Ofertas', color: colors.accent || '#ef4444' },
            { icon: '⭐', label: 'Popular', color: colors.primary || '#6366f1' },
            { icon: '🚚', label: 'Express', color: '#10b981' },
            { icon: '🎁', label: 'Nuevos', color: '#f59e0b' }
          ].map((action, index) => (
            <motion.button
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="aspect-square rounded-2xl flex flex-col items-center justify-center text-white shadow-lg"
              style={{ backgroundColor: action.color }}
            >
              <div className="text-2xl mb-1">{action.icon}</div>
              <div className="text-xs font-medium">{action.label}</div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* ===== FEATURED PRODUCT CARD ===== */}
      <section className="px-4 mb-6">
        <h2 className="text-lg font-bold mb-4" style={{ color: colors.text }}>
          Producto Destacado
        </h2>
        {enriched_products && enriched_products[0] && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-3xl overflow-hidden shadow-xl"
            style={{ backgroundColor: colors.surface || '#f8fafc' }}
          >
            {/* Product Image */}
            <div className="h-48 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
              <div className="text-center">
                <div className="text-4xl mb-2">📱</div>
                <p className="text-sm text-gray-600 font-medium">{enriched_products[0].name}</p>
              </div>
            </div>
            
            <div className="p-6">
              <h3 className="font-bold text-xl mb-2">{enriched_products[0].name}</h3>
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                {enriched_products[0].description}
              </p>
              
              <div className="flex items-center justify-between">
                <div className="text-2xl font-bold" style={{ color: colors.primary }}>
                  ${enriched_products[0].price}
                </div>
                <div className="flex gap-2">
                  <button className="p-3 bg-gray-100 rounded-full">
                    <Heart className="w-5 h-5 text-gray-600" />
                  </button>
                  <button
                    onClick={() => handleAddToCart(enriched_products[0])}
                    className="px-6 py-3 rounded-full text-white font-semibold"
                    style={{ backgroundColor: colors.accent || '#ef4444' }}
                  >
                    Agregar
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </section>

      {/* ===== PRODUCT LIST ===== */}
      <section className="px-4 pb-24">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold" style={{ color: colors.text }}>
            Todos los Productos
          </h2>
          <button className="p-2">
            <Filter className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        <div className="space-y-4">
          {enriched_products?.map((product: any, index: number) => (
            <motion.div
              key={product.id || index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex gap-4 bg-white rounded-2xl p-4 shadow-sm border"
            >
              {/* Product Image */}
              <div className="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center flex-shrink-0">
                <div className="text-2xl">
                  {['🎧', '👕', '⌚', '🔌', '📚'][index % 5]}
                </div>
              </div>

              {/* Product Info */}
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-900 truncate">{product.name}</h3>
                <p className="text-sm text-gray-600 line-clamp-2 mt-1">
                  {product.description}
                </p>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-lg font-bold" style={{ color: colors.primary }}>
                    ${product.price}
                  </span>
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="px-4 py-2 rounded-full text-sm font-semibold text-white"
                    style={{ backgroundColor: colors.accent || '#ef4444' }}
                  >
                    Agregar
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===== BOTTOM NAVIGATION ===== */}
      <nav className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-sm bg-white border-t border-gray-200">
        <div className="flex items-center">
          {[
            { id: 'home', icon: Home, label: 'Inicio' },
            { id: 'search', icon: Search, label: 'Buscar' },
            { id: 'cart', icon: ShoppingCart, label: 'Carrito', badge: cartCount },
            { id: 'profile', icon: User, label: 'Perfil' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex flex-col items-center py-3 px-2 ${
                activeTab === tab.id ? 'text-current' : 'text-gray-400'
              }`}
              style={{ color: activeTab === tab.id ? colors.primary : undefined }}
            >
              <div className="relative">
                <tab.icon className="w-6 h-6 mb-1" />
                {tab.badge && tab.badge > 0 && (
                  <span className="absolute -top-2 -right-2 w-4 h-4 bg-red-500 rounded-full text-xs text-white flex items-center justify-center font-bold">
                    {tab.badge}
                  </span>
                )}
              </div>
              <span className="text-xs font-medium">{tab.label}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* ===== FLOATING ACTION BUTTON ===== */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 200 }}
        className="fixed bottom-20 right-4 w-14 h-14 rounded-full shadow-2xl flex items-center justify-center text-white"
        style={{ backgroundColor: colors.accent || '#ef4444' }}
      >
        <ShoppingCart className="w-6 h-6" />
      </motion.button>

      {/* ===== PULL TO REFRESH INDICATOR ===== */}
      <div className="absolute top-20 left-1/2 transform -translate-x-1/2 opacity-0">
        <div className="w-8 h-8 border-2 border-gray-300 border-t-blue-500 rounded-full animate-spin"></div>
      </div>

      {/* ===== APP SPECIFIC STYLES ===== */}
      <style jsx>{`
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        
        /* Custom scrollbar for mobile */
        ::-webkit-scrollbar {
          width: 2px;
        }
        
        ::-webkit-scrollbar-track {
          background: transparent;
        }
        
        ::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 1px;
        }
      `}</style>
    </div>
  )
}
