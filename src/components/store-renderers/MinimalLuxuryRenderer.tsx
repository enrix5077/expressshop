import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  ShoppingBag, Heart, Star, Search, Menu, User, Plus, Minus,
  Sparkles, Crown, Diamond, Gem, Palette, Camera, ShoppingCart,
  ArrowRight, ChevronDown
} from 'lucide-react'
import { FUNCTIONAL_ICONS } from '@/lib/visual-assets-generator'

interface MinimalLuxuryRendererProps {
  store: any
  editMode?: boolean
  onTextEdit?: (id: string, text: string) => void
  onCartAdd?: (product: any) => void
}

export function MinimalLuxuryRenderer({ 
  store, 
  editMode = false, 
  onTextEdit, 
  onCartAdd 
}: MinimalLuxuryRendererProps) {
  
  const { schema, enriched_products, business_info } = store
  const colors = schema?.designTokens?.colors || {}
  const typography = schema?.designTokens?.typography || {}
  const uniqueContent = schema?.uniqueContent || {}
  const visualAssets = schema?.visualAssets || {}
  const [selectedProduct, setSelectedProduct] = useState(0)
  const [quantity, setQuantity] = useState(1)

  const styles = {
    background: colors.background,
    surface: colors.surface,
    primary: colors.primary,
    secondary: colors.secondary,
    accent: colors.accent,
    text: colors.text
  }

  const handleAddToCart = (product: any) => {
    onCartAdd?.({...product, quantity})
  }

  return (
    <div 
      className="min-h-screen"
      style={{ 
        background: visualAssets.heroBackground || styles.background,
        fontFamily: typography.primary,
        color: styles.text
      }}
    >
      {/* ===== MINIMAL HEADER ===== */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo minimal con icono dinámico */}
            <div className="flex items-center space-x-3">
              {visualAssets.primaryIcon && (
                <visualAssets.primaryIcon 
                  className="w-8 h-8" 
                  style={{ color: styles.primary }}
                />
              )}
              <div 
                className="text-2xl font-light tracking-widest"
                style={{ color: styles.primary }}
              >
                {business_info?.name || uniqueContent.businessName || 'LUJO'}
              </div>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-12 text-sm tracking-wider">
              <a href="#collection" className="hover:opacity-60 transition-opacity">COLECCIÓN</a>
              <a href="#about" className="hover:opacity-60 transition-opacity">NOSOTROS</a>
              <a href="#contact" className="hover:opacity-60 transition-opacity">CONTACTO</a>
            </nav>

            {/* Cart icon */}
            <button className="relative group">
              <ShoppingCart className="w-5 h-5 group-hover:opacity-60 transition-opacity" />
              <span className="absolute -top-2 -right-2 w-4 h-4 bg-black text-white text-xs rounded-full flex items-center justify-center">
                0
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* ===== HERO MINIMAL ===== */}
      <section className="h-screen flex items-center justify-center relative">
        <div className="text-center max-w-4xl mx-auto px-8">
          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="text-6xl md:text-8xl font-extralight mb-8 tracking-wider leading-tight"
            style={{ color: styles.text }}
          >
            {business_info?.name || 'MINIMAL'}
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
            className="text-lg md:text-xl font-light text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            {business_info?.description || 'Elegancia en su forma más pura. Descubre nuestra colección cuidadosamente curada.'}
          </motion.p>

          <motion.button
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.6, ease: "easeOut" }}
            className="px-8 py-3 border-2 text-sm font-medium tracking-wide hover:bg-black hover:text-white transition-all duration-300"
            style={{ 
              borderColor: styles.primary,
              color: styles.primary,
              fontFamily: typography.accent
            }}
            onClick={() => document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <span className="flex items-center gap-3">
              {uniqueContent.ctaText || 'EXPLORAR COLECCIÓN'}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </motion.button>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-6 h-6 text-gray-400" />
        </motion.div>
      </section>

      {/* ===== FEATURED PRODUCT ===== */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-8">
          {enriched_products && enriched_products.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              {/* Product Image */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="aspect-square bg-gray-50 flex items-center justify-center"
              >
                {enriched_products[selectedProduct]?.image_url ? (
                  <img 
                    src={enriched_products[selectedProduct].image_url}
                    alt={enriched_products[selectedProduct].name}
                    className="w-full h-full object-cover rounded-lg"
                    onError={(e) => {
                      e.currentTarget.src = visualAssets.productPlaceholder || `https://via.placeholder.com/400x400/${colors.primary?.replace('#', '')}/${colors.text?.replace('#', '')}?text=${encodeURIComponent(enriched_products[selectedProduct]?.name || 'Producto')}`
                    }}
                  />
                ) : (
                  <div className="text-center text-gray-400">
                    <div className="text-6xl mb-4">📦</div>
                    <p className="text-sm">{enriched_products[selectedProduct]?.name}</p>
                  </div>
                )}
              </motion.div>

              {/* Product Details */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.2 }}
                className="space-y-8"
              >
                <div>
                  <h2 className="text-4xl font-light mb-6 tracking-wide">
                    {enriched_products[selectedProduct]?.name}
                  </h2>
                  <p className="text-lg text-gray-600 leading-relaxed mb-8">
                    {enriched_products[selectedProduct]?.description}
                  </p>
                  <div className="text-3xl font-light tracking-wider">
                    ${enriched_products[selectedProduct]?.price}
                  </div>
                </div>

                {/* Quantity Selector */}
                <div className="space-y-4">
                  <label className="block text-sm tracking-wider text-gray-600">
                    CANTIDAD
                  </label>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-10 h-10 border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-12 text-center font-light text-lg">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-10 h-10 border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Add to Cart */}
                <button
                  onClick={() => handleAddToCart(enriched_products[selectedProduct])}
                  className="w-full py-4 bg-black text-white hover:bg-gray-900 transition-colors tracking-wider text-sm"
                >
                  AGREGAR AL CARRITO
                </button>

                {/* Additional Info */}
                <div className="pt-8 space-y-4 text-sm text-gray-600">
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span>Envío</span>
                    <span>Gratuito en pedidos +$100</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span>Devoluciones</span>
                    <span>30 días</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span>Garantía</span>
                    <span>2 años</span>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </div>
      </section>

      {/* ===== COLLECTION GRID ===== */}
      <section id="collection" className="py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl font-light mb-6 tracking-wider">
              COLECCIÓN
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Cada pieza es seleccionada cuidadosamente para ofrecer la máxima calidad y elegancia.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
            {enriched_products?.map((product: any, index: number) => (
              <motion.div
                key={product.id || index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="group cursor-pointer"
                onClick={() => setSelectedProduct(index)}
              >
                {/* Product Image */}
                <div className="aspect-square bg-white mb-6 flex items-center justify-center group-hover:bg-gray-50 transition-colors">
                  <div className="text-center text-gray-400">
                    <div className="text-4xl mb-2">📦</div>
                    <p className="text-xs">{product.name}</p>
                  </div>
                </div>

                {/* Product Info */}
                <div className="text-center space-y-3">
                  <h3 className="font-light text-lg tracking-wide group-hover:opacity-60 transition-opacity">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed line-clamp-2">
                    {product.description}
                  </p>
                  <div className="text-lg font-light tracking-wider">
                    ${product.price}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ABOUT SECTION ===== */}
      <section id="about" className="py-32">
        <div className="max-w-4xl mx-auto px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-5xl font-light tracking-wider mb-12">
              NUESTRA FILOSOFÍA
            </h2>
            <p className="text-lg text-gray-600 leading-loose">
              Creemos que la verdadera elegancia reside en la simplicidad. Cada producto en nuestra colección 
              ha sido seleccionado por su calidad excepcional, diseño atemporal y capacidad de enriquecer 
              la vida cotidiana.
            </p>
            <p className="text-lg text-gray-600 leading-loose">
              No seguimos tendencias; creamos piezas que trascienden el tiempo y se convierten en 
              compañeros fieles en tu viaje hacia lo extraordinario.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== NEWSLETTER ===== */}
      <section className="py-32 bg-black text-white">
        <div className="max-w-4xl mx-auto px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-4xl font-light tracking-wider">
              MANTENTE INFORMADO
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Sé el primero en conocer nuestras nuevas colecciones y ofertas exclusivas.
            </p>
            <div className="flex max-w-md mx-auto">
              <input
                type="email"
                placeholder="tu@email.com"
                className="flex-1 px-6 py-4 bg-transparent border border-white/30 text-white placeholder-gray-400 focus:outline-none focus:border-white/60"
              />
              <button className="px-8 py-4 bg-white text-black hover:bg-gray-100 transition-colors tracking-wider text-sm">
                SUSCRIBIRSE
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== MINIMAL FOOTER ===== */}
      <footer className="py-16 border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
            <div>
              <h3 className="text-2xl font-light mb-6 tracking-wider">
                {business_info?.name || 'LUXURY'}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Elegancia atemporal para el mundo moderno.
              </p>
            </div>
            
            <div>
              <h4 className="font-light tracking-wider mb-6">CONTACTO</h4>
              <div className="space-y-2 text-gray-600">
                <p>+1 (555) 123-4567</p>
                <p>info@luxury.com</p>
                <p>123 Fashion St, NY</p>
              </div>
            </div>
            
            <div>
              <h4 className="font-light tracking-wider mb-6">SÍGUENOS</h4>
              <div className="flex justify-center md:justify-start gap-6">
                <a href="#" className="text-gray-600 hover:text-black transition-colors">Instagram</a>
                <a href="#" className="text-gray-600 hover:text-black transition-colors">Pinterest</a>
                <a href="#" className="text-gray-600 hover:text-black transition-colors">Facebook</a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-100 mt-12 pt-8 text-center text-gray-500 text-sm">
            © 2024 {business_info?.name} • Vende fácil, sueña grande 💙
          </div>
        </div>
      </footer>
    </div>
  )
}
