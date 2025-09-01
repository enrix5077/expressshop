import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingCart, Play, ArrowRight, Star, Heart, Eye, Zap, Shield, Truck } from 'lucide-react'

interface SinglePageModernRendererProps {
  store: any
  editMode?: boolean
  onTextEdit?: (id: string, text: string) => void
  onCartAdd?: (product: any) => void
}

export function SinglePageModernRenderer({ 
  store, 
  editMode = false, 
  onTextEdit, 
  onCartAdd 
}: SinglePageModernRendererProps) {
  
  const { schema, enriched_products, business_info } = store
  const colors = schema?.designTokens?.colors || {}
  const [activeProductIndex, setActiveProductIndex] = useState(0)
  const [cartCount, setCartCount] = useState(0)

  const handleAddToCart = (product: any) => {
    setCartCount(prev => prev + 1)
    onCartAdd?.(product)
    
    // Animación de éxito
    const button = document.getElementById(`add-cart-${product.id}`)
    if (button) {
      button.classList.add('animate-pulse')
      setTimeout(() => button.classList.remove('animate-pulse'), 500)
    }
  }

  return (
    <div 
      className="single-page-modern min-h-screen relative overflow-hidden"
      style={{ background: colors.background || '#0f0f23' }}
    >
      {/* Hero Section - Ultra Premium */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Premium Background with multiple gradients */}
        <div 
          className="absolute inset-0 opacity-95"
          style={{
            background: `radial-gradient(circle at 30% 20%, ${colors.primary || '#8B5CF6'} 0%, transparent 60%), 
                        radial-gradient(circle at 70% 80%, ${colors.secondary || '#3B82F6'} 0%, transparent 60%), 
                        linear-gradient(135deg, ${colors.accent || '#06B6D4'} 0%, ${colors.primary || '#8B5CF6'} 100%)`
          }}
        />
        
        {/* Advanced animated elements */}
        <div className="absolute inset-0">
          {/* Floating geometric shapes */}
          <div className="absolute top-20 left-20 w-32 h-32 bg-white/5 rounded-full blur-3xl animate-pulse" />
          <div className="absolute top-40 right-32 w-24 h-24 bg-white/10 rounded-lg rotate-45 blur-lg animate-bounce" />
          <div className="absolute bottom-32 left-1/4 w-40 h-40 bg-white/5 rounded-full blur-2xl animate-pulse" />
          <div className="absolute top-1/2 right-20 w-16 h-64 bg-white/5 rounded-full blur-xl animate-bounce" />
          
          {/* Grid pattern overlay */}
          <div className="absolute inset-0 opacity-5" 
               style={{backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '50px 50px'}} />
        </div>

        {/* Contenido del Hero */}
        <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <h1 className="text-7xl md:text-9xl font-black text-white mb-6 leading-tight">
              <span className="bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text text-transparent">
                {business_info?.name || 'FUTURE STORE'}
              </span>
            </h1>
            
            <motion.p 
              className="text-2xl md:text-3xl text-white/90 mb-12 font-light leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              {business_info?.description || 'Experiencia de compra del futuro'}
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-6 justify-center items-center"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <button 
                className="group px-12 py-6 bg-white text-gray-900 rounded-full text-xl font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-2xl"
                onClick={() => document.getElementById('products-section')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <span className="flex items-center gap-3">
                  Explorar Productos
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
              
              <button className="group px-8 py-6 border-2 border-white text-white rounded-full text-xl font-semibold hover:bg-white hover:text-gray-900 transition-all duration-300 transform hover:scale-105">
                <span className="flex items-center gap-3">
                  <Play className="w-6 h-6" />
                  Ver Demo
                </span>
              </button>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
          </div>
        </motion.div>
      </section>

      {/* ===== CARRUSEL HORIZONTAL DE PRODUCTOS ===== */}
      <section 
        id="products-section"
        className="py-20 relative"
        style={{ backgroundColor: colors.surface || '#1a1a2e' }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-black text-white mb-6">
              Productos Exclusivos
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Descubre nuestra colección cuidadosamente seleccionada
            </p>
          </motion.div>

          {/* Carrusel Horizontal */}
          <div className="relative">
            <div className="flex gap-8 overflow-x-auto pb-6 scrollbar-hide">
              {enriched_products?.map((product: any, index: number) => (
                <motion.div
                  key={product.id || index}
                  initial={{ opacity: 0, x: 100 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex-shrink-0 w-80 bg-white/10 backdrop-blur-md rounded-3xl overflow-hidden hover:bg-white/15 transition-all duration-500 group"
                  style={{ border: `1px solid ${colors.accent || '#f093fb'}40` }}
                >
                  <div className="relative h-64 overflow-hidden">
                    {product.images && product.images.length > 0 ? (
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                          e.currentTarget.nextElementSibling?.classList.remove('hidden');
                        }}
                      />
                    ) : null}
                    <div 
                      className={`${product.images && product.images.length > 0 ? 'hidden' : ''} w-full h-full bg-gradient-to-br from-purple-400 via-pink-400 to-blue-400 flex items-center justify-center group-hover:scale-110 transition-transform duration-700`}
                    >
                      <div className="text-center text-white">
                        <div className="text-4xl mb-2">🎁</div>
                        <span className="font-semibold text-sm px-2">
                          {product.name}
                        </span>
                      </div>
                    </div>
                    
                    {/* Overlay con acciones */}
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="flex gap-3">
                        <button className="p-3 bg-white/20 rounded-full text-white hover:bg-white/30 transition-colors">
                          <Eye className="w-5 h-5" />
                        </button>
                        <button className="p-3 bg-white/20 rounded-full text-white hover:bg-white/30 transition-colors">
                          <Heart className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="p-8">
                    <h3 className="text-2xl font-bold text-white mb-3">
                      {product.name}
                    </h3>
                    <p className="text-white/70 mb-6 line-clamp-2">
                      {product.description}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="text-3xl font-black text-white">
                        ${product.price}
                      </div>
                      <button 
                        id={`add-cart-${product.id}`}
                        onClick={() => handleAddToCart(product)}
                        className="group px-6 py-3 rounded-full font-bold text-white transition-all duration-300 transform hover:scale-105 shadow-xl"
                        style={{ backgroundColor: colors.accent || '#f093fb' }}
                      >
                        <span className="flex items-center gap-2">
                          <ShoppingCart className="w-5 h-5 group-hover:scale-110 transition-transform" />
                          Agregar
                        </span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIOS FLOTANTES ===== */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 to-blue-900/20"></div>
        
        <div className="relative max-w-6xl mx-auto px-6">
          <motion.h2 
            className="text-5xl font-black text-white text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Lo que dicen nuestros clientes
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((testimonial, index) => (
              <motion.div
                key={testimonial}
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="bg-white/10 backdrop-blur-md rounded-2xl p-8 hover:bg-white/15 transition-all duration-500"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <p className="text-white/90 text-lg mb-6 leading-relaxed">
                  "Increíble experiencia de compra. Los productos son exactamente como se describen."
                </p>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"></div>
                  <div>
                    <div className="text-white font-semibold">Cliente {testimonial}</div>
                    <div className="text-white/60 text-sm">Comprador verificado</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CONTACTO STICKY ===== */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
        {/* Carrito flotante */}
        <motion.button
          className="relative w-16 h-16 rounded-full shadow-2xl flex items-center justify-center text-white"
          style={{ backgroundColor: colors.accent || '#f093fb' }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <ShoppingCart className="w-6 h-6" />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full text-xs flex items-center justify-center font-bold">
              {cartCount}
            </span>
          )}
        </motion.button>

        {/* WhatsApp flotante */}
        <motion.button
          className="w-16 h-16 bg-green-500 rounded-full shadow-2xl flex items-center justify-center text-white hover:bg-green-600 transition-colors"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          💬
        </motion.button>
      </div>

      {/* Efectos de fondo adicionales */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-10 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  )
}
