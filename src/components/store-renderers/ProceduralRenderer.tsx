import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  ShoppingBag, Heart, Star, Search, Menu, User, Plus, Minus,
  Sparkles, Crown, Diamond, Gem, Palette, Camera, Smartphone,
  Laptop, Zap, Shield, ArrowRight, ChevronDown, ShoppingCart
} from 'lucide-react'

interface ProceduralRendererProps {
  store: any
  editMode?: boolean
  onTextEdit?: (id: string, text: string) => void
  onCartAdd?: (product: any) => void
}

export function ProceduralRenderer({ 
  store, 
  editMode = false, 
  onTextEdit, 
  onCartAdd 
}: ProceduralRendererProps) {
  
  const { schema, enriched_products, business_info } = store
  const proceduralData = schema?.proceduralData || {}
  const colors = schema?.designTokens?.colors || {}
  const typography = schema?.designTokens?.typography || {}
  
  const [selectedProduct, setSelectedProduct] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  // 🎨 ESTILOS PROCEDURALES DINÁMICOS
  const dynamicStyles = {
    background: proceduralData.styling?.colorScheme?.gradients?.[0] || colors.background,
    primary: colors.primary || proceduralData.styling?.colorScheme?.primary || '#3b82f6',
    secondary: colors.secondary || proceduralData.styling?.colorScheme?.secondary || '#8b5cf6',
    accent: colors.accent || proceduralData.styling?.colorScheme?.accent || '#06b6d4',
    text: colors.text || '#1f2937'
  }

  // 🔄 AUTO-ROTATE IMAGES
  useEffect(() => {
    if (enriched_products?.[selectedProduct]?.images?.length > 1) {
      const interval = setInterval(() => {
        setCurrentImageIndex(prev => 
          (prev + 1) % enriched_products[selectedProduct].images.length
        )
      }, 4000)
      return () => clearInterval(interval)
    }
  }, [selectedProduct, enriched_products])

  if (!enriched_products || enriched_products.length === 0) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🏪</div>
          <h2 className="text-2xl font-bold text-gray-700">Cargando tienda...</h2>
        </div>
      </div>
    )
  }

  // 📱 LAYOUT PROCEDURAL POR INDUSTRIA
  const renderLayout = () => {
    const layout = proceduralData.layout?.structure || 'grid'
    const industry = business_info?.industry?.toLowerCase() || 'tecnología'
    
    switch (layout) {
      case 'minimal':
        return renderMinimalLayout()
      case 'immersive':
        return renderImmersiveLayout()
      case 'magazine':
        return renderMagazineLayout()
      case 'masonry':
        return renderMasonryLayout()
      default:
        return renderGridLayout()
    }
  }

  // 🎯 LAYOUT MINIMAL LUXURY
  const renderMinimalLayout = () => (
    <div 
      className="min-h-screen"
      style={{ 
        background: dynamicStyles.background,
        fontFamily: typography.primary,
        color: dynamicStyles.text
      }}
    >
      {/* Header Minimal */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              {proceduralData.assets?.icons?.[0] && (
                <div className="w-8 h-8" style={{ color: dynamicStyles.primary }}>
                  <Gem className="w-full h-full" />
                </div>
              )}
              <div 
                className="text-3xl font-light tracking-widest"
                style={{ color: dynamicStyles.primary }}
              >
                {business_info?.name || 'BOUTIQUE'}
              </div>
            </div>
            
            <div className="flex items-center space-x-6">
              <Search className="w-5 h-5 text-gray-600" />
              <Heart className="w-5 h-5 text-gray-600" />
              <ShoppingCart className="w-5 h-5 text-gray-600" />
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="pt-24 pb-16 px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-[80vh]">
            
            {/* Product Image */}
            <motion.div
              key={currentImageIndex}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="aspect-square bg-gray-50 rounded-2xl overflow-hidden"
            >
              {enriched_products[selectedProduct]?.image_url ? (
                <img 
                  src={enriched_products[selectedProduct].image_url}
                  alt={enriched_products[selectedProduct].name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = `https://via.placeholder.com/800x800/${dynamicStyles.primary.replace('#', '')}/${dynamicStyles.text.replace('#', '')}?text=${encodeURIComponent(enriched_products[selectedProduct]?.name || 'Producto')}`
                  }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
                  <div className="text-center">
                    <div className="text-6xl mb-4" style={{ color: dynamicStyles.primary }}>
                      <Gem className="w-16 h-16 mx-auto" />
                    </div>
                    <p className="text-xl font-light">{enriched_products[selectedProduct]?.name}</p>
                  </div>
                </div>
              )}
            </motion.div>

            {/* Product Details */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-8"
            >
              <div>
                <motion.h1 
                  className="text-5xl font-light mb-6 tracking-wide"
                  style={{ color: dynamicStyles.primary }}
                >
                  {enriched_products[selectedProduct]?.name}
                </motion.h1>
                
                <p className="text-xl text-gray-600 leading-relaxed mb-8">
                  {enriched_products[selectedProduct]?.description}
                </p>
                
                <div className="text-4xl font-light mb-8" style={{ color: dynamicStyles.accent }}>
                  ${enriched_products[selectedProduct]?.price}
                </div>
              </div>

              {/* Quantity & Add to Cart */}
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <span className="text-lg">Cantidad:</span>
                  <div className="flex items-center border rounded-lg">
                    <button 
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-3 hover:bg-gray-50 transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="px-6 py-3 font-medium">{quantity}</span>
                    <button 
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-3 hover:bg-gray-50 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onCartAdd?.({...enriched_products[selectedProduct], quantity})}
                  className="w-full py-4 px-8 text-white font-medium text-lg rounded-xl transition-all duration-300 hover:shadow-xl"
                  style={{ 
                    background: `linear-gradient(135deg, ${dynamicStyles.primary}, ${dynamicStyles.secondary})` 
                  }}
                >
                  Agregar al Carrito
                </motion.button>
              </div>
            </motion.div>
          </div>

          {/* Product Navigation */}
          {enriched_products.length > 1 && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-16"
            >
              <h3 className="text-2xl font-light mb-8 text-center">Más Productos</h3>
              <div className="flex justify-center space-x-6 overflow-x-auto pb-4">
                {enriched_products.map((product: any, index: number) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    onClick={() => setSelectedProduct(index)}
                    className={`flex-shrink-0 w-24 h-24 rounded-xl cursor-pointer transition-all ${
                      selectedProduct === index ? 'ring-4' : 'opacity-60 hover:opacity-100'
                    }`}
                    style={{ 
                      ringColor: selectedProduct === index ? dynamicStyles.primary : 'transparent' 
                    }}
                  >
                    <img
                      src={product.image_url || `https://via.placeholder.com/200x200/${dynamicStyles.primary.replace('#', '')}?text=${encodeURIComponent(product.name)}`}
                      alt={product.name}
                      className="w-full h-full object-cover rounded-xl"
                      onError={(e) => {
                        e.currentTarget.src = `https://via.placeholder.com/200x200/${dynamicStyles.primary.replace('#', '')}?text=${encodeURIComponent(product.name)}`
                      }}
                    />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </motion.section>
    </div>
  )

  // 🚀 LAYOUT IMMERSIVE
  const renderImmersiveLayout = () => (
    <div 
      className="min-h-screen relative overflow-hidden"
      style={{ 
        background: `linear-gradient(135deg, ${dynamicStyles.primary}20, ${dynamicStyles.secondary}30)`,
        fontFamily: typography.primary
      }}
    >
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/50 to-transparent"></div>
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, ${dynamicStyles.accent} 0%, transparent 50%),
                           radial-gradient(circle at 75% 75%, ${dynamicStyles.primary} 0%, transparent 50%)`
        }}
      ></div>

      {/* Header */}
      <header className="relative z-10 p-8">
        <nav className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10" style={{ color: 'white' }}>
              <Zap className="w-full h-full" />
            </div>
            <div className="text-white text-2xl font-bold tracking-wide">
              {business_info?.name || 'GAMING STORE'}
            </div>
          </div>
          
          <div className="flex items-center space-x-6 text-white">
            <Search className="w-6 h-6" />
            <User className="w-6 h-6" />
            <ShoppingCart className="w-6 h-6" />
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <div className="relative z-10 px-8 py-16">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-center mb-16"
          >
            <h1 className="text-6xl font-bold text-white mb-6">
              {proceduralData.content?.headlines?.[0] || `Bienvenido a ${business_info?.name}`}
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              {proceduralData.content?.descriptions?.[0] || 'Descubre productos únicos y de calidad premium'}
            </p>
          </motion.div>

          {/* Products Grid Immersive */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {enriched_products.map((product: any, index: number) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-white/10 backdrop-blur-md rounded-2xl overflow-hidden border border-white/20 hover:border-white/40 transition-all duration-300"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={product.image_url || `https://source.unsplash.com/400x400/?${product.name.replace(/\s+/g, '+')},gaming`}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                    onError={(e) => {
                      e.currentTarget.src = `https://via.placeholder.com/400x400/${dynamicStyles.accent.replace('#', '')}/ffffff?text=${encodeURIComponent(product.name)}`
                    }}
                  />
                </div>
                
                <div className="p-6">
                  <h3 className="text-white text-xl font-semibold mb-2">{product.name}</h3>
                  <p className="text-gray-300 text-sm mb-4 line-clamp-2">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-white">${product.price}</span>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => onCartAdd?.(product)}
                      className="px-6 py-2 rounded-lg text-white font-medium transition-all"
                      style={{ 
                        background: `linear-gradient(135deg, ${dynamicStyles.primary}, ${dynamicStyles.accent})` 
                      }}
                    >
                      Comprar
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )

  // 📰 LAYOUT MAGAZINE
  const renderMagazineLayout = () => (
    <div 
      className="min-h-screen bg-white"
      style={{ fontFamily: typography.primary }}
    >
      {/* Magazine Header */}
      <header className="border-b border-gray-200 bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div style={{ color: dynamicStyles.primary }}>
                <Crown className="w-8 h-8" />
              </div>
              <div>
                <div className="text-2xl font-serif font-bold" style={{ color: dynamicStyles.primary }}>
                  {business_info?.name || 'FASHION MAGAZINE'}
                </div>
                <div className="text-sm text-gray-500">Premium Collection</div>
              </div>
            </div>
            
            <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
              <a href="#" className="text-gray-700 hover:text-gray-900">NUEVA COLECCIÓN</a>
              <a href="#" className="text-gray-700 hover:text-gray-900">TENDENCIAS</a>
              <a href="#" className="text-gray-700 hover:text-gray-900">LOOKBOOK</a>
              <div className="flex items-center space-x-4 ml-6">
                <Search className="w-5 h-5 text-gray-600" />
                <ShoppingCart className="w-5 h-5 text-gray-600" />
              </div>
            </nav>
          </div>
        </div>
      </header>

      {/* Magazine Layout */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Featured Article */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-sm font-medium tracking-wide text-gray-500 mb-4">
                COLECCIÓN DESTACADA
              </div>
              <h1 className="text-5xl font-serif mb-6" style={{ color: dynamicStyles.primary }}>
                {proceduralData.content?.headlines?.[0] || 'Elegancia Atemporal'}
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                {proceduralData.content?.descriptions?.[0] || 'Descubre piezas únicas que definen tu estilo personal con la máxima expresión de lujo y sofisticación.'}
              </p>
              <motion.button
                whileHover={{ scale: 1.02 }}
                className="px-8 py-3 border-2 font-medium transition-all hover:bg-black hover:text-white"
                style={{ borderColor: dynamicStyles.primary, color: dynamicStyles.primary }}
              >
                EXPLORAR COLECCIÓN
              </motion.button>
            </div>
            
            <div className="aspect-[4/5] overflow-hidden rounded-lg">
              <img
                src={enriched_products[0]?.image_url || `https://source.unsplash.com/600x750/?fashion,luxury`}
                alt="Featured"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = `https://via.placeholder.com/600x750/f3f4f6/1f2937?text=Featured+Collection`
                }}
              />
            </div>
          </div>
        </motion.section>

        {/* Products Grid Magazine Style */}
        <section>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {enriched_products.map((product: any, index: number) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group cursor-pointer"
                onClick={() => setSelectedProduct(index)}
              >
                <div className="aspect-[3/4] overflow-hidden bg-gray-100 mb-4">
                  <img
                    src={product.image_url || `https://source.unsplash.com/400x533/?fashion,${product.name.replace(/\s+/g, '+')}`}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      e.currentTarget.src = `https://via.placeholder.com/400x533/${dynamicStyles.primary.replace('#', '')}/ffffff?text=${encodeURIComponent(product.name)}`
                    }}
                  />
                </div>
                
                <div className="space-y-2">
                  <h3 className="font-serif text-xl group-hover:text-gray-600 transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-2">{product.description}</p>
                  <div className="font-medium" style={{ color: dynamicStyles.primary }}>
                    ${product.price}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>
      </main>
    </div>
  )

  // 🧱 LAYOUT MASONRY
  const renderMasonryLayout = () => (
    <div className="min-h-screen bg-gray-50" style={{ fontFamily: typography.primary }}>
      {/* Masonry Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Palette className="w-8 h-8" style={{ color: dynamicStyles.primary }} />
              <div className="text-2xl font-bold" style={{ color: dynamicStyles.primary }}>
                {business_info?.name || 'ART GALLERY'}
              </div>
            </div>
            
            <div className="flex items-center space-x-6">
              <Search className="w-5 h-5 text-gray-600" />
              <Heart className="w-5 h-5 text-gray-600" />
              <ShoppingCart className="w-5 h-5 text-gray-600" />
            </div>
          </div>
        </div>
      </header>

      {/* Masonry Grid */}
      <main className="max-w-6xl mx-auto px-6 py-12">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          {enriched_products.map((product: any, index: number) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="break-inside-avoid bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 mb-6"
            >
              <div className={`${index % 3 === 0 ? 'aspect-square' : index % 3 === 1 ? 'aspect-[3/4]' : 'aspect-[4/3]'} overflow-hidden`}>
                <img
                  src={product.image_url || `https://source.unsplash.com/600x600/?art,${product.name.replace(/\s+/g, '+')}`}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    e.currentTarget.src = `https://via.placeholder.com/600x600/${dynamicStyles.primary.replace('#', '')}/ffffff?text=${encodeURIComponent(product.name)}`
                  }}
                />
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{product.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold" style={{ color: dynamicStyles.primary }}>
                    ${product.price}
                  </span>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => onCartAdd?.(product)}
                    className="px-4 py-2 rounded-lg text-white text-sm font-medium"
                    style={{ 
                      background: `linear-gradient(135deg, ${dynamicStyles.primary}, ${dynamicStyles.accent})` 
                    }}
                  >
                    Agregar
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </main>
    </div>
  )

  // ⚡ LAYOUT GRID DEFAULT - VERSIÓN COMPLETA
  const renderGridLayout = () => (
    <div className="min-h-screen bg-gray-50" style={{ fontFamily: typography.primary }}>
      {/* HEADER COMPLETO */}
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto">
          {/* Top Bar */}
          <div className="border-b border-gray-100 px-6 py-2">
            <div className="flex items-center justify-between text-sm text-gray-600">
              <div>✨ Envío gratis en compras sobre $50</div>
              <div className="flex items-center space-x-4">
                <span>📞 Atención al cliente</span>
                <span>📧 Contacto</span>
              </div>
            </div>
          </div>
          
          {/* Main Header */}
          <div className="px-6 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center" 
                     style={{ background: `linear-gradient(135deg, ${dynamicStyles.primary}, ${dynamicStyles.accent})` }}>
                  <ShoppingBag className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-3xl font-bold" style={{ color: dynamicStyles.primary }}>
                    {business_info?.name || 'PREMIUM STORE'}
                  </div>
                  <div className="text-sm text-gray-600">{business_info?.description || 'Tu tienda de confianza'}</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-6">
                <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <Search className="w-5 h-5 text-gray-600" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <Heart className="w-5 h-5 text-gray-600" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-full transition-colors relative">
                  <ShoppingCart className="w-5 h-5 text-gray-600" />
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">0</span>
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <User className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>
          </div>
          
          {/* Navigation */}
          <div className="border-t border-gray-100 px-6 py-4">
            <nav className="flex items-center space-x-8">
              <a href="#" className="text-gray-700 hover:text-gray-900 font-medium transition-colors">Inicio</a>
              <a href="#" className="text-gray-700 hover:text-gray-900 font-medium transition-colors">Productos</a>
              <a href="#" className="text-gray-700 hover:text-gray-900 font-medium transition-colors">Ofertas</a>
              <a href="#" className="text-gray-700 hover:text-gray-900 font-medium transition-colors">Nosotros</a>
              <a href="#" className="text-gray-700 hover:text-gray-900 font-medium transition-colors">Contacto</a>
            </nav>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative h-96 overflow-hidden">
        <div className="absolute inset-0"
             style={{ 
               background: `linear-gradient(135deg, ${dynamicStyles.primary}20, ${dynamicStyles.accent}20)` 
             }}>
        </div>
        <img
          src={`https://source.unsplash.com/1920x600/?${business_info?.industry || 'store'},business,modern&sig=${Date.now()}`}
          alt="Hero"
          className="w-full h-full object-cover opacity-60"
          onError={(e) => {
            e.currentTarget.style.display = 'none'
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center text-center">
          <div className="max-w-4xl mx-auto px-6">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-6xl font-bold text-white mb-6"
            >
              Bienvenido a {business_info?.name}
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-white/90 mb-8"
            >
              {business_info?.description || 'Los mejores productos para ti'}
            </motion.p>
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="px-8 py-4 bg-white text-gray-900 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors"
            >
              Ver Productos
            </motion.button>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <main className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Nuestros Productos</h2>
          <p className="text-xl text-gray-600">Descubre nuestra selección premium</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {enriched_products.map((product: any, index: number) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              <div className="aspect-square overflow-hidden relative group">
                <img
                  src={product.image_url || `https://source.unsplash.com/400x400/?product,${product.name.replace(/\s+/g, '+')}&sig=${Date.now() + index}`}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    e.currentTarget.src = `https://via.placeholder.com/400x400/${dynamicStyles.primary.replace('#', '')}/ffffff?text=${encodeURIComponent(product.name)}`
                  }}
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button className="bg-white text-gray-900 px-4 py-2 rounded-lg font-medium">
                    Vista rápida
                  </button>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-lg font-semibold mb-2 text-gray-900">{product.name}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-bold" style={{ color: dynamicStyles.primary }}>
                    ${product.price}
                  </span>
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onCartAdd?.(product)}
                  className="w-full py-3 rounded-lg text-white font-medium text-center"
                  style={{ 
                    background: `linear-gradient(135deg, ${dynamicStyles.primary}, ${dynamicStyles.accent})` 
                  }}
                >
                  Agregar al carrito
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </main>

      {/* FOOTER COMPLETO */}
      <footer className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 rounded-full flex items-center justify-center"
                     style={{ background: `linear-gradient(135deg, ${dynamicStyles.primary}, ${dynamicStyles.accent})` }}>
                  <ShoppingBag className="w-5 h-5 text-white" />
                </div>
                <span className="text-2xl font-bold">{business_info?.name}</span>
              </div>
              <p className="text-gray-400 mb-6">
                {business_info?.description || 'Tu tienda de confianza con los mejores productos'}
              </p>
              <div className="flex space-x-4">
                <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors cursor-pointer">
                  <span className="text-sm">📧</span>
                </div>
                <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors cursor-pointer">
                  <span className="text-sm">📱</span>
                </div>
                <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors cursor-pointer">
                  <span className="text-sm">📷</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold mb-6">Enlaces rápidos</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Inicio</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Productos</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Ofertas</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Nosotros</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Blog</a></li>
              </ul>
            </div>

            {/* Customer Service */}
            <div>
              <h3 className="text-lg font-semibold mb-6">Atención al cliente</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Contacto</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Preguntas frecuentes</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Envíos</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Devoluciones</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Soporte</a></li>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h3 className="text-lg font-semibold mb-6">Newsletter</h3>
              <p className="text-gray-400 mb-4">Suscríbete para recibir ofertas exclusivas</p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Tu email"
                  className="flex-1 px-4 py-2 rounded-l-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-gray-600"
                />
                <button
                  className="px-6 py-2 rounded-r-lg text-white font-medium"
                  style={{ background: dynamicStyles.primary }}
                >
                  Suscribir
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800">
          <div className="max-w-7xl mx-auto px-6 py-6">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="text-gray-400 text-sm mb-4 md:mb-0">
                © 2024 {business_info?.name} • Vende fácil, sueña grande 💙
              </div>
              <div className="flex items-center space-x-6 text-sm text-gray-400">
                <a href="#" className="hover:text-white transition-colors">Política de privacidad</a>
                <a href="#" className="hover:text-white transition-colors">Términos de servicio</a>
                <a href="#" className="hover:text-white transition-colors">Cookies</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )

  return renderLayout()
}

export default ProceduralRenderer
