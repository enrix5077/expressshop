'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, X, ShoppingCart, Sparkles } from 'lucide-react'

type Product = {
  id: number
  name: string
  price: number
  images: string[]
  description: string
  specs?: string[]
}

export function ProductQuickView({
  open, 
  onOpenChange, 
  product,
  onAddToCart
}: { 
  open: boolean
  onOpenChange: (v: boolean) => void
  product: Product
  onAddToCart: (product: Product) => void
}) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const totalImages = product.images.length

  function nextImage() { 
    setCurrentImageIndex((i) => (i + 1) % totalImages)
  }
  
  function prevImage() { 
    setCurrentImageIndex((i) => (i - 1 + totalImages) % totalImages)
  }

  // Efectos de sonido y vibración
  function playHologramSound() {
    if (typeof window !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate(50) // Vibración sutil en móvil
    }
  }

  function handleAddToCart() {
    onAddToCart(product)
    playHologramSound()
    onOpenChange(false)
  }

  // Navegación con teclado
  useEffect(() => {
    if (!open) return

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextImage()
      if (e.key === 'ArrowLeft') prevImage()
      if (e.key === 'Escape') onOpenChange(false)
    }
    
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, totalImages])

  // Reset índice cuando se abre
  useEffect(() => {
    if (open) {
      setCurrentImageIndex(0)
      playHologramSound()
    }
  }, [open])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={() => onOpenChange(false)}
      />

      {/* Modal Content */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="relative w-full max-w-5xl max-h-[90vh] overflow-hidden"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 rounded-3xl [backdrop-filter:saturate(1.4)_blur(20px)] bg-slate-900/85 ring-1 ring-violet-400/30 shadow-[0_0_100px_-10px_rgba(139,92,246,.8)] overflow-hidden">
          
          {/* Borde neón animado */}
          <div className="pointer-events-none absolute inset-0 rounded-3xl">
            <motion.div 
              className="absolute inset-[-3px] rounded-3xl bg-[conic-gradient(from_180deg_at_50%_50%,rgba(139,92,246,.6),rgba(59,130,246,.6),rgba(236,72,153,.6),rgba(139,92,246,.6))] blur-sm"
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            />
          </div>

          {/* Galería de Imágenes */}
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentImageIndex}
                initial={{ opacity: 0, x: 50, scale: 1.1 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -50, scale: 0.9 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="relative aspect-square bg-gradient-to-br from-slate-800 to-slate-900"
              >
                <Image
                  src={product.images[currentImageIndex]}
                  alt={`${product.name} - Imagen ${currentImageIndex + 1}`}
                  fill
                  className="object-cover"
                  sizes="(min-width: 768px) 500px, 100vw"
                  priority
                />
                
                {/* Efecto holograma */}
                <div className="absolute inset-0 bg-gradient-to-t from-violet-600/10 via-transparent to-blue-600/10" />
                <div className="absolute inset-0 [background:repeating-linear-gradient(0deg,transparent_0,transparent_2px,rgba(139,92,246,.1)_3px,transparent_4px)] animate-pulse" />
              </motion.div>
            </AnimatePresence>

            {/* Controles de galería */}
            {totalImages > 1 && (
              <>
                <button 
                  onClick={prevImage}
                  aria-label="Imagen anterior"
                  className="absolute left-4 top-1/2 -translate-y-1/2 grid place-items-center rounded-full bg-slate-900/80 backdrop-blur-sm p-3 ring-1 ring-white/10 hover:bg-slate-800/90 hover:ring-violet-400/50 transition-all text-white shadow-lg"
                >
                  <ChevronLeft size={24} />
                </button>
                
                <button 
                  onClick={nextImage}
                  aria-label="Imagen siguiente"
                  className="absolute right-4 top-1/2 -translate-y-1/2 grid place-items-center rounded-full bg-slate-900/80 backdrop-blur-sm p-3 ring-1 ring-white/10 hover:bg-slate-800/90 hover:ring-violet-400/50 transition-all text-white shadow-lg"
                >
                  <ChevronRight size={24} />
                </button>

                {/* Indicadores */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {product.images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        index === currentImageIndex 
                          ? 'bg-violet-400 w-6 shadow-[0_0_10px_theme(colors.violet.400)]' 
                          : 'bg-white/30 hover:bg-white/50'
                      }`}
                      aria-label={`Ir a imagen ${index + 1}`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Información del Producto */}
          <div className="p-6 md:p-8 flex flex-col relative">
            {/* Botón cerrar */}
            <button
              onClick={() => onOpenChange(false)}
              aria-label="Cerrar vista rápida"
              className="absolute right-4 top-4 grid place-items-center rounded-full bg-slate-800/80 backdrop-blur-sm p-2 text-slate-300 hover:text-white hover:bg-slate-700/80 transition-all ring-1 ring-white/10"
            >
              <X size={20} />
            </button>

            {/* Título */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <h2 className="text-3xl font-bold text-slate-100 mb-2 pr-12 leading-tight">
                {product.name}
              </h2>
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="text-violet-400" size={16} />
                <span className="text-violet-300 text-sm font-medium">Premium Quality</span>
              </div>
            </motion.div>

            {/* Descripción */}
            <motion.p 
              className="text-slate-300 text-lg leading-relaxed mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {product.description}
            </motion.p>

            {/* Especificaciones */}
            {product.specs && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mb-8"
              >
                <h3 className="text-slate-200 font-semibold mb-3 text-lg">Características:</h3>
                <ul className="grid gap-2 text-slate-300">
                  {product.specs.map((spec, index) => (
                    <motion.li 
                      key={index}
                      className="flex items-start gap-3"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-gradient-to-r from-violet-400 to-blue-400 shadow-[0_0_6px_theme(colors.violet.400)]" />
                      <span>{spec}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            )}

            {/* Precio y CTA */}
            <motion.div
              className="mt-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-6 border-t border-slate-700/50"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <div className="text-4xl font-bold bg-gradient-to-r from-blue-400 via-cyan-400 to-violet-400 bg-clip-text text-transparent">
                ${product.price.toLocaleString()}
              </div>
              
              <motion.button
                onClick={handleAddToCart}
                className="inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-6 py-4 text-white font-semibold shadow-[0_0_40px_theme(colors.violet.500/60)] hover:shadow-[0_0_60px_theme(colors.violet.500/80)] ring-1 ring-white/10 transition-all duration-300 group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <ShoppingCart size={20} className="group-hover:scale-110 transition-transform" />
                <span>Agregar al carrito</span>
              </motion.button>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
