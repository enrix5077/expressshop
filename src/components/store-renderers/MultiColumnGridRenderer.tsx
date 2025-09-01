import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ShoppingCart, Star, Eye, Heart, ArrowLeft, ArrowRight, Grid3X3, Zap } from 'lucide-react'

interface MultiColumnGridRendererProps {
  store: any
  editMode?: boolean
  onTextEdit?: (id: string, text: string) => void
  onCartAdd?: (product: any) => void
}

export function MultiColumnGridRenderer({ 
  store, 
  editMode = false, 
  onTextEdit, 
  onCartAdd 
}: MultiColumnGridRendererProps) {
  
  const { schema, enriched_products, business_info } = store
  const colors = schema?.designTokens?.colors || {}
  const [currentSlide, setCurrentSlide] = useState(0)
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = ['all', 'featured', 'new', 'sale']
  const slidesPerPage = 6

  const handleAddToCart = (product: any) => {
    onCartAdd?.(product)
  }

  return (
    <div 
      className="multi-column-grid min-h-screen"
      style={{ background: colors.background || '#f1f5f9' }}
    >
      {/* ===== COMPACT HEADER ===== */}
      <header 
        className="bg-white shadow-sm border-b sticky top-0 z-40"
        style={{ borderColor: colors.primary + '20' }}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <div 
                className="w-8 h-8 rounded flex items-center justify-center text-white font-bold"
                style={{ backgroundColor: colors.primary || '#0f172a' }}
              >
                <Grid3X3 className="w-4 h-4" />
              </div>
              <h1 className="text-xl font-bold" style={{ color: colors.text }}>
                {business_info?.name || 'Grid Store'}
              </h1>
            </div>

            <nav className="hidden md:flex items-center gap-8">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedCategory === cat ? 'text-white' : 'text-gray-600 hover:text-gray-900'
                  }`}
                  style={{ 
                    backgroundColor: selectedCategory === cat ? colors.primary : 'transparent'
                  }}
                >
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </button>
              ))}
            </nav>

            <button className="relative p-2">
              <ShoppingCart className="w-6 h-6 text-gray-700" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-xs text-white flex items-center justify-center">
                0
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* ===== HERO BANNER GRID ===== */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-96">
            {/* Main Banner */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="lg:col-span-2 rounded-2xl p-8 flex items-center justify-center text-center text-white relative overflow-hidden"
              style={{ 
                background: `linear-gradient(135deg, ${colors.primary || '#0f172a'}, ${colors.secondary || '#1e40af'})`
              }}
            >
              <div className="relative z-10">
                <h2 className="text-4xl lg:text-5xl font-bold mb-4">
                  {business_info?.name || 'Productos Increíbles'}
                </h2>
                <p className="text-xl mb-6 text-white/90">
                  {business_info?.description || 'Descubre nuestra selección premium'}
                </p>
                <button className="px-8 py-3 bg-white text-gray-900 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                  Explorar Ahora
                </button>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute top-4 right-4 w-16 h-16 border border-white/20 rounded-full"></div>
              <div className="absolute bottom-4 left-4 w-24 h-24 border border-white/10 rounded-full"></div>
            </motion.div>

            {/* Side Banners */}
            <div className="flex flex-col gap-6">
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="flex-1 bg-white rounded-2xl p-6 shadow-sm border flex items-center justify-center text-center"
              >
                <div>
                  <Zap className="w-8 h-8 mx-auto mb-3" style={{ color: colors.accent }} />
                  <h3 className="font-semibold text-lg mb-2">Envío Express</h3>
                  <p className="text-sm text-gray-600">24-48 horas</p>
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="flex-1 rounded-2xl p-6 text-white flex items-center justify-center text-center"
                style={{ backgroundColor: colors.accent || '#10b981' }}
              >
                <div>
                  <div className="text-2xl mb-2">🎯</div>
                  <h3 className="font-semibold text-lg mb-2">Ofertas</h3>
                  <p className="text-sm text-white/90">Hasta 50% OFF</p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PRODUCTS MASONRY GRID ===== */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4" style={{ color: colors.text }}>
              Productos Destacados
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explora nuestra cuidadosa selección de productos organizados para una experiencia de compra perfecta
            </p>
          </motion.div>

          {/* Masonry Grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
            {enriched_products?.map((product: any, index: number) => {
              const heights = ['h-48', 'h-56', 'h-64', 'h-72', 'h-80']
              const randomHeight = heights[index % heights.length]
              
              return (
                <motion.div
                  key={product.id || index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: (index % 4) * 0.1 }}
                  className="break-inside-avoid bg-white rounded-2xl shadow-sm border hover:shadow-lg transition-all duration-300 group overflow-hidden"
                >
                  {/* Product Image */}
                  <div 
                    className={`relative ${randomHeight} bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center overflow-hidden`}
                  >
                    <div className="text-center text-gray-500">
                      <div className="text-3xl mb-2">📦</div>
                      <p className="text-xs px-2">{product.name}</p>
                    </div>
                    
                    {/* Overlay Actions */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <div className="flex gap-3">
                        <button className="p-3 bg-white/90 rounded-full text-gray-700 hover:bg-white transition-colors">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-3 bg-white/90 rounded-full text-gray-700 hover:bg-white transition-colors">
                          <Heart className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-6">
                    <h3 className="font-semibold text-lg mb-2 line-clamp-2">
                      {product.name}
                    </h3>
                    
                    <div className="flex items-center gap-1 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 text-yellow-400 fill-current" />
                      ))}
                      <span className="text-xs text-gray-500 ml-1">(4.8)</span>
                    </div>
                    
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                      {product.description}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-2xl font-bold" style={{ color: colors.primary }}>
                          ${product.price}
                        </span>
                        {index % 3 === 0 && (
                          <span className="text-sm text-gray-500 line-through ml-2">
                            ${(product.price * 1.2).toFixed(2)}
                          </span>
                        )}
                      </div>
                      
                      <button
                        onClick={() => handleAddToCart(product)}
                        className="px-4 py-2 rounded-lg font-semibold text-white transition-all transform hover:scale-105"
                        style={{ backgroundColor: colors.accent || '#10b981' }}
                      >
                        <span className="flex items-center gap-2">
                          <ShoppingCart className="w-4 h-4" />
                          <span className="hidden sm:inline">Agregar</span>
                        </span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <button 
              className="px-8 py-3 border-2 rounded-lg font-semibold transition-colors hover:text-white"
              style={{ 
                borderColor: colors.primary,
                color: colors.primary
              }}
              onMouseEnter={(e) => (e.target as HTMLButtonElement).style.backgroundColor = colors.primary}
              onMouseLeave={(e) => (e.target as HTMLButtonElement).style.backgroundColor = 'transparent'}
            >
              Ver más productos
            </button>
          </div>
        </div>
      </section>

      {/* ===== CATEGORIES GRID ===== */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center mb-12"
          >
            Explora por Categorías
          </motion.h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {['Electrónicos', 'Ropa', 'Hogar', 'Deportes'].map((category, index) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="aspect-square rounded-2xl p-6 text-center flex flex-col items-center justify-center cursor-pointer hover:transform hover:scale-105 transition-all shadow-sm border"
                style={{ backgroundColor: colors.surface || '#f8fafc' }}
              >
                <div className="text-4xl mb-4">
                  {['📱', '👕', '🏠', '⚽'][index]}
                </div>
                <h3 className="font-semibold text-lg" style={{ color: colors.text }}>
                  {category}
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  {Math.floor(Math.random() * 50 + 10)} productos
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS SLIDER ===== */}
      <section className="py-16" style={{ backgroundColor: colors.surface || '#f8fafc' }}>
        <div className="max-w-5xl mx-auto px-4">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center mb-12"
          >
            Lo que dicen nuestros clientes
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((testimonial, index) => (
              <motion.div
                key={testimonial}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="bg-white p-8 rounded-2xl shadow-sm border"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <p className="text-gray-700 mb-6 leading-relaxed">
                  "Excelente servicio y productos de calidad. La experiencia de compra fue perfecta."
                </p>
                
                <div className="flex items-center gap-4">
                  <div 
                    className="w-10 h-10 rounded-full"
                    style={{ backgroundColor: colors.primary }}
                  ></div>
                  <div>
                    <div className="font-semibold">Cliente {testimonial}</div>
                    <div className="text-sm text-gray-500">Comprador verificado</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">{business_info?.name}</h3>
              <p className="text-gray-400 mb-4">
                Tu tienda de confianza con los mejores productos.
              </p>
              <div className="flex gap-4">
                <div className="w-8 h-8 bg-blue-600 rounded"></div>
                <div className="w-8 h-8 bg-green-600 rounded"></div>
                <div className="w-8 h-8 bg-pink-600 rounded"></div>
              </div>
            </div>
            
            {['Productos', 'Ayuda', 'Empresa'].map((section) => (
              <div key={section}>
                <h4 className="text-lg font-semibold mb-4">{section}</h4>
                <ul className="space-y-2">
                  {['Opción 1', 'Opción 2', 'Opción 3'].map((item) => (
                    <li key={item}>
                      <a href="#" className="text-gray-400 hover:text-white transition-colors">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>© 2024 {business_info?.name} • Vende fácil, sueña grande 💙</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
