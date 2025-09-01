import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingCart, ChevronLeft, ChevronRight, Play, Pause, Volume2 } from 'lucide-react'

interface ImmersiveFullscreenRendererProps {
  store: any
  editMode?: boolean
  onTextEdit?: (id: string, text: string) => void
  onCartAdd?: (product: any) => void
}

export function ImmersiveFullscreenRenderer({ 
  store, 
  editMode = false, 
  onTextEdit, 
  onCartAdd 
}: ImmersiveFullscreenRendererProps) {
  
  const { schema, enriched_products, business_info } = store
  const colors = schema?.designTokens?.colors || {}
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)

  // Auto-slide functionality
  useEffect(() => {
    if (!isPlaying || !enriched_products?.length) return
    
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % enriched_products.length)
    }, 5000)
    
    return () => clearInterval(timer)
  }, [isPlaying, enriched_products?.length])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % (enriched_products?.length || 1))
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + (enriched_products?.length || 1)) % (enriched_products?.length || 1))
  }

  const handleAddToCart = (product: any) => {
    onCartAdd?.(product)
  }

  if (!enriched_products?.length) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Cargando experiencia inmersiva...</h1>
        </div>
      </div>
    )
  }

  const currentProduct = enriched_products[currentSlide]

  return (
    <div className="immersive-fullscreen h-screen overflow-hidden relative">
      {/* ===== FULLSCREEN PRODUCT SLIDES ===== */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="absolute inset-0 flex items-center justify-center"
          style={{
            background: `linear-gradient(135deg, ${colors.primary || '#000'}, ${colors.secondary || '#333'})`
          }}
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="w-full h-full bg-gradient-to-br from-white via-transparent to-white"></div>
            {/* Geometric Pattern */}
            <div className="absolute inset-0">
              {[...Array(50)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-white rounded-full"
                  style={{
                    top: `${Math.random() * 100}%`,
                    left: `${Math.random() * 100}%`
                  }}
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.3, 0.8, 0.3]
                  }}
                  transition={{
                    duration: 3 + Math.random() * 2,
                    repeat: Infinity,
                    delay: Math.random() * 2
                  }}
                />
              ))}
            </div>
          </div>

          {/* Product Content */}
          <div className="relative z-10 max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              {/* Product Visualization */}
              <motion.div
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="relative"
              >
                <div className="aspect-square bg-white/10 backdrop-blur-md rounded-3xl flex items-center justify-center border border-white/20 shadow-2xl">
                  <div className="text-center text-white">
                    <div className="text-8xl mb-6">
                      {['🎧', '📱', '💍', '👟', '🎮'][currentSlide % 5]}
                    </div>
                    <p className="text-2xl font-light">{currentProduct.name}</p>
                  </div>
                </div>
                
                {/* Floating Price Tag */}
                <motion.div
                  initial={{ scale: 0, rotate: -45 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.8, type: "spring", stiffness: 200 }}
                  className="absolute -top-8 -right-8 bg-white text-black px-6 py-3 rounded-2xl shadow-xl transform rotate-12"
                >
                  <div className="text-3xl font-bold">${currentProduct.price}</div>
                </motion.div>
              </motion.div>

              {/* Product Info */}
              <motion.div
                initial={{ x: 100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="space-y-8 text-white"
              >
                <div>
                  <motion.h1 
                    className="text-6xl lg:text-7xl font-bold mb-6 leading-tight"
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.7 }}
                  >
                    {currentProduct.name}
                  </motion.h1>
                  
                  <motion.p 
                    className="text-2xl text-white/80 leading-relaxed mb-8"
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.9 }}
                  >
                    {currentProduct.description}
                  </motion.p>
                </div>

                {/* Features */}
                <motion.div
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1.1 }}
                  className="space-y-4"
                >
                  {[
                    "✨ Calidad premium garantizada",
                    "🚀 Entrega express disponible", 
                    "🔒 Compra 100% segura"
                  ].map((feature, index) => (
                    <motion.div
                      key={index}
                      initial={{ x: -30, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 1.3 + index * 0.2 }}
                      className="flex items-center gap-3 text-lg"
                    >
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                      {feature}
                    </motion.div>
                  ))}
                </motion.div>

                {/* Action Buttons */}
                <motion.div
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1.5 }}
                  className="flex gap-6"
                >
                  <button
                    onClick={() => handleAddToCart(currentProduct)}
                    className="group px-12 py-6 bg-white text-black rounded-full text-xl font-bold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-2xl"
                  >
                    <span className="flex items-center gap-3">
                      <ShoppingCart className="w-6 h-6 group-hover:scale-110 transition-transform" />
                      Agregar al Carrito
                    </span>
                  </button>
                  
                  <button className="px-8 py-6 border-2 border-white text-white rounded-full text-xl font-semibold hover:bg-white/10 transition-all">
                    Ver Detalles
                  </button>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* ===== NAVIGATION CONTROLS ===== */}
      <div className="absolute inset-y-0 left-6 flex items-center z-20">
        <button
          onClick={prevSlide}
          className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all shadow-xl"
        >
          <ChevronLeft className="w-8 h-8" />
        </button>
      </div>

      <div className="absolute inset-y-0 right-6 flex items-center z-20">
        <button
          onClick={nextSlide}
          className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all shadow-xl"
        >
          <ChevronRight className="w-8 h-8" />
        </button>
      </div>

      {/* ===== TOP CONTROLS ===== */}
      <div className="absolute top-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="flex items-center gap-6">
          {/* Logo */}
          <div className="text-white text-2xl font-bold">
            {business_info?.name || 'Immersive Store'}
          </div>
        </div>
      </div>

      <div className="absolute top-8 right-8 z-20">
        <div className="flex items-center gap-4">
          {/* Play/Pause */}
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all"
          >
            {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
          </button>
          
          {/* Sound Toggle */}
          <button className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all">
            <Volume2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* ===== BOTTOM INDICATORS & INFO ===== */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="flex items-center gap-3">
          {enriched_products.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentSlide 
                  ? 'w-8 bg-white' 
                  : 'w-2 bg-white/40 hover:bg-white/60'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 left-8 z-20 text-white">
        <div className="text-sm opacity-80">
          {currentSlide + 1} / {enriched_products.length}
        </div>
        <div className="text-lg font-semibold">
          {business_info?.name || 'Tienda Inmersiva'}
        </div>
      </div>

      <div className="absolute bottom-8 right-8 z-20">
        <button className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all shadow-xl">
          <ShoppingCart className="w-6 h-6" />
          <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 rounded-full text-xs flex items-center justify-center font-bold">
            0
          </span>
        </button>
      </div>

      {/* ===== AMBIENT EFFECTS ===== */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Gradient Overlays */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black/20 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/20 to-transparent"></div>
        <div className="absolute top-0 bottom-0 left-0 w-32 bg-gradient-to-r from-black/10 to-transparent"></div>
        <div className="absolute top-0 bottom-0 right-0 w-32 bg-gradient-to-l from-black/10 to-transparent"></div>
      </div>

      {/* ===== QUICK INFO OVERLAY ===== */}
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute bottom-24 left-8 bg-white/10 backdrop-blur-md rounded-2xl p-6 text-white max-w-xs"
        >
          <div className="text-sm opacity-80 mb-2">Producto destacado</div>
          <div className="font-semibold text-lg mb-2">{currentProduct.name}</div>
          <div className="text-2xl font-bold mb-3">${currentProduct.price}</div>
          <div className="flex items-center gap-2 text-sm">
            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            Disponible ahora
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
