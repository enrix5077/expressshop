'use client'

import { useState, useRef, useEffect } from 'react'
import Image from 'next/image'
import { motion, useMotionValue, useTransform } from 'framer-motion'
import { Eye } from 'lucide-react'
// import { ProductQuickView } from './ProductQuickView'

type Product = {
  id: number
  name: string
  price: number
  images: string[]
  description: string
  specs?: string[]
}

export function ProductCard({ product, onAddToCart }: { 
  product: Product
  onAddToCart: (product: Product) => void 
}) {
  const [showQuickView, setShowQuickView] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Tilt 3D suave (solo desktop)
  const cardRef = useRef<HTMLDivElement>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateX = useTransform(my, [-50, 50], [8, -8])
  const rotateY = useTransform(mx, [-50, 50], [-8, 8])

  function onMove(e: React.MouseEvent) {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    mx.set(e.clientX - (rect.left + rect.width / 2))
    my.set(e.clientY - (rect.top + rect.height / 2))
  }

  function onLeave() {
    mx.set(0)
    my.set(0)
  }

  return (
    <>
      <motion.div
        ref={cardRef}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ rotateX, rotateY }}
        className="group relative rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 shadow-xl ring-1 ring-white/5 overflow-hidden hover:ring-violet-500/30 transition-all duration-300"
        whileHover={{ scale: 1.02 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        {/* Fondo grid holograma */}
        <div className="pointer-events-none absolute inset-0 [background:radial-gradient(60%_40%_at_50%_0%,rgba(139,92,246,.15),transparent),repeating-linear-gradient(0deg,transparent_0,transparent_14px,rgba(147,197,253,.06)_15px,transparent_16px)]" />

        {/* Imagen del producto */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover transition-all duration-500 group-hover:scale-110"
            sizes="(min-width: 1024px) 400px, 100vw"
            priority={false}
          />
          
          {/* Efecto neón en hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-violet-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Overlay hover (desktop) */}
          <button
            onClick={() => setShowQuickView(true)}
            className="hidden md:flex absolute inset-0 items-center justify-center bg-slate-900/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300 focus:outline-none focus:opacity-100"
            aria-label={`Ver detalles de ${product.name}`}
          >
            <motion.span 
              className="inline-flex items-center gap-2 rounded-full bg-violet-600/90 px-4 py-2 text-white shadow-[0_0_30px_theme(colors.violet.500/70)] ring-1 ring-white/10 backdrop-blur-sm"
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              <Eye size={18} /> 
              <span className="font-medium">Ver detalles</span>
            </motion.span>
          </button>
        </div>

        {/* Información del producto */}
        <div className="p-4 relative z-10">
          <h3 className="text-slate-100 font-semibold text-lg group-hover:text-violet-200 transition-colors">
            {product.name}
          </h3>
          <p className="mt-1 line-clamp-2 text-slate-400 text-sm leading-relaxed">
            {product.description}
          </p>
          
          <div className="mt-4 flex items-center justify-between">
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              ${mounted ? product.price.toLocaleString() : product.price}
            </span>
            
            {/* Botón móvil */}
            <button
              onClick={() => setShowQuickView(true)}
              className="md:hidden rounded-lg bg-gradient-to-r from-violet-600 to-purple-600 px-4 py-2 text-white text-sm font-medium shadow-lg hover:shadow-violet-500/25 transition-all duration-300"
            >
              Ver detalles
            </button>
          </div>
        </div>

        {/* Borde neón animado */}
        <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="absolute inset-[-2px] rounded-2xl bg-[conic-gradient(from_180deg_at_50%_50%,rgba(139,92,246,.3),rgba(59,130,246,.3),rgba(139,92,246,.3))] blur-sm" />
        </div>
      </motion.div>

      {/* MODAL AVANZADO CON CARRUSEL */}
      {showQuickView && (
        <div 
          className="fixed inset-0 bg-black/90 z-[9999] flex items-center justify-center p-4 transition-opacity duration-300"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowQuickView(false);
          }}
          style={{
            animation: 'fadeIn 0.3s ease-out'
          }}
        >
          <div 
            className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto transform transition-all duration-300"
            style={{
              animation: 'scaleIn 0.3s ease-out'
            }}
          >
            {/* HEADER CON BOTÓN CERRAR */}
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">
                {product.name}
              </h2>
              <button 
                onClick={() => setShowQuickView(false)}
                className="w-10 h-10 bg-red-100 hover:bg-red-200 rounded-full flex items-center justify-center transition-colors"
              >
                <span className="text-2xl text-red-600">×</span>
              </button>
            </div>

            {/* CARRUSEL DE IMÁGENES */}
            <div className="relative">
              <div className="h-96 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center relative overflow-hidden rounded-lg">
                {/* Imagen actual */}
                {product.images && product.images.length > 0 ? (
                  <img
                    src={product.images[currentImageIndex] || product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-contain transition-all duration-300"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const parent = target.parentElement;
                      if (parent && !parent.querySelector('.emoji-fallback-modal')) {
                        parent.innerHTML = `
                          <div class="emoji-fallback-modal w-full h-full flex items-center justify-center">
                            <div class="text-center text-gray-600">
                              <div class="text-6xl mb-4">📱</div>
                              <div class="text-xl font-medium">${product.name}</div>
                            </div>
                          </div>
                        `;
                      }
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-center text-gray-600">
                      <div className="text-6xl mb-4">📱</div>
                      <div className="text-xl font-medium">{product.name}</div>
                    </div>
                  </div>
                )}

                {/* Navegación del carrusel */}
                {product.images && product.images.length > 1 && (
                  <>
                    <button 
                      onClick={() => setCurrentImageIndex(prev => prev > 0 ? prev - 1 : product.images.length - 1)}
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center transition-all"
                    >
                      <span className="text-white text-2xl">‹</span>
                    </button>
                    <button 
                      onClick={() => setCurrentImageIndex(prev => prev < product.images.length - 1 ? prev + 1 : 0)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center transition-all"
                    >
                      <span className="text-white text-2xl">›</span>
                    </button>
                  </>
                )}
              </div>

              {/* Indicadores de imagen */}
              {product.images && product.images.length > 1 && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center space-x-3 bg-black/70 px-4 py-2 rounded-full">
                  <span className="text-white text-sm font-medium">
                    {currentImageIndex + 1} / {product.images.length}
                  </span>
                  <div className="flex space-x-2">
                    {product.images.map((_: string, index: number) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`w-2 h-2 rounded-full transition-all ${
                          currentImageIndex === index ? 'bg-white' : 'bg-white/50'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* CONTENIDO DEL PRODUCTO */}
            <div className="p-6 space-y-6">
              {/* PRECIO DESTACADO */}
              <div className="text-center py-4 bg-gradient-to-r from-violet-500/10 to-purple-500/10 rounded-xl">
                <div className="text-4xl font-bold text-violet-600 mb-2">
                  ${mounted ? product.price.toLocaleString() : product.price}
                </div>
                <div className="text-sm text-gray-600">Precio especial</div>
              </div>

              {/* DESCRIPCIÓN */}
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Descripción
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {product.description || 'Producto de alta calidad disponible en nuestra tienda.'}
                </p>
              </div>

              {/* ESPECIFICACIONES */}
              {product.specs && product.specs.length > 0 && (
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    Especificaciones
                  </h3>
                  <ul className="space-y-2">
                    {product.specs.map((spec, index) => (
                      <li key={index} className="flex items-start space-x-2 text-gray-700">
                        <span className="text-violet-500 font-bold">•</span>
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* INFO EXTRA */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-sm text-gray-600 mb-1">Disponibilidad</div>
                  <div className="text-green-600 font-semibold">
                    ✅ En stock
                  </div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-sm text-gray-600 mb-1">Calificación</div>
                  <div className="flex items-center">
                    <span className="text-yellow-400 mr-1">★★★★★</span>
                    <span className="text-sm text-gray-600">(4.8)</span>
                  </div>
                </div>
              </div>

              {/* BOTÓN AGREGAR AL CARRITO */}
              <div className="pt-4">
                <button 
                  onClick={() => {
                    onAddToCart(product);
                    setShowQuickView(false);
                  }}
                  className="w-full bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white py-4 px-6 rounded-xl font-bold text-lg transition-all transform hover:scale-105"
                >
                  🛒 Agregar al Carrito
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CSS PARA ANIMACIONES */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9) translateY(20px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
      `}</style>
    </>
  )
}
