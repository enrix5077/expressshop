import React, { useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ShoppingCart, ArrowDown, Quote, Play, Volume2 } from 'lucide-react'

interface StoryTellingRendererProps {
  store: any
  editMode?: boolean
  onTextEdit?: (id: string, text: string) => void
  onCartAdd?: (product: any) => void
}

export function StoryTellingRenderer({ 
  store, 
  editMode = false, 
  onTextEdit, 
  onCartAdd 
}: StoryTellingRendererProps) {
  
  const { schema, enriched_products, business_info } = store
  const colors = schema?.designTokens?.colors || {}
  const [currentChapter, setCurrentChapter] = useState(0)
  const { scrollYProgress } = useScroll()
  
  const chapters = [
    { title: "Nuestro Comienzo", icon: "🌟" },
    { title: "La Misión", icon: "🎯" },
    { title: "Nuestros Productos", icon: "📦" },
    { title: "Tu Historia", icon: "💝" }
  ]

  const handleAddToCart = (product: any) => {
    onCartAdd?.(product)
  }

  return (
    <div 
      className="story-telling min-h-screen relative"
      style={{ background: colors.background || '#0a0a0a', color: colors.text || '#ffffff' }}
    >
      {/* ===== PROGRESS INDICATOR ===== */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 z-50 origin-left"
        style={{ 
          backgroundColor: colors.accent || '#ff6b6b',
          scaleX: scrollYProgress
        }}
      />

      {/* ===== CHAPTER NAVIGATION ===== */}
      <nav className="fixed left-6 top-1/2 transform -translate-y-1/2 z-40 hidden lg:block">
        <div className="space-y-4">
          {chapters.map((chapter, index) => (
            <button
              key={index}
              onClick={() => {
                setCurrentChapter(index)
                document.getElementById(`chapter-${index}`)?.scrollIntoView({ behavior: 'smooth' })
              }}
              className={`block w-3 h-3 rounded-full transition-all duration-300 ${
                currentChapter === index ? 'scale-150' : 'opacity-50 hover:opacity-75'
              }`}
              style={{ backgroundColor: colors.accent || '#ff6b6b' }}
            />
          ))}
        </div>
      </nav>

      {/* ===== CHAPTER 1: HERO STORY ===== */}
      <section 
        id="chapter-0"
        className="min-h-screen flex items-center justify-center relative overflow-hidden"
      >
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div 
            className="w-full h-full opacity-20"
            style={{
              background: `radial-gradient(circle at 20% 50%, ${colors.primary || '#667eea'} 0%, transparent 50%), 
                          radial-gradient(circle at 80% 50%, ${colors.secondary || '#764ba2'} 0%, transparent 50%)`
            }}
          />
          
          {/* Floating Elements */}
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-white/10 rounded-full"
              initial={{ 
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                scale: Math.random() * 0.5 + 0.5
              }}
              animate={{ 
                y: [0, -200, 0],
                opacity: [0.1, 0.8, 0.1]
              }}
              transition={{ 
                duration: 4 + Math.random() * 4, 
                repeat: Infinity, 
                delay: Math.random() * 2 
              }}
            />
          ))}
        </div>

        <div className="relative z-10 text-center max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          >
            <div className="text-8xl mb-8">🌟</div>
            
            <h1 className="text-6xl md:text-8xl font-bold mb-8 leading-tight">
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 1 }}
                className="bg-gradient-to-r from-white via-gray-200 to-white bg-clip-text text-transparent"
              >
                Érase una vez...
              </motion.span>
            </h1>
            
            <motion.p 
              className="text-2xl md:text-3xl text-gray-300 mb-12 leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
            >
              Una historia de pasión, calidad y el sueño de crear algo extraordinario
            </motion.p>

            <motion.button
              className="group px-12 py-6 border-2 border-white/30 text-white rounded-full text-xl font-semibold hover:bg-white/10 transition-all duration-500 backdrop-blur-sm"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.5 }}
              onClick={() => document.getElementById('chapter-1')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <span className="flex items-center gap-3">
                Comenzar la Historia
                <ArrowDown className="w-6 h-6 group-hover:translate-y-1 transition-transform" />
              </span>
            </motion.button>
          </motion.div>
        </div>

        {/* Story Audio Control */}
        <motion.button
          className="fixed bottom-8 right-8 w-16 h-16 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <Volume2 className="w-6 h-6" />
        </motion.button>
      </section>

      {/* ===== CHAPTER 2: THE MISSION ===== */}
      <section 
        id="chapter-1"
        className="min-h-screen flex items-center py-20 relative"
        style={{ backgroundColor: colors.surface || '#1a1a1a' }}
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <div className="text-6xl mb-8">🎯</div>
              <h2 className="text-5xl font-bold mb-8 leading-tight">
                Nuestra Misión
              </h2>
              <div className="space-y-6 text-lg text-gray-300 leading-relaxed">
                <p>
                  En <strong className="text-white">{business_info?.name || 'nuestra empresa'}</strong>, 
                  creemos que cada producto cuenta una historia única.
                </p>
                <p>
                  Nos dedicamos a seleccionar cuidadosamente cada artículo, 
                  no solo por su calidad excepcional, sino por la historia que puede 
                  contar en tu vida.
                </p>
                <p>
                  {business_info?.description || 'Nuestra pasión es crear conexiones auténticas entre nuestros productos y nuestros clientes.'}
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3 }}
              className="relative"
            >
              {/* Story Timeline */}
              <div className="space-y-8">
                {[
                  { year: "2020", event: "Nació la idea" },
                  { year: "2021", event: "Primeros productos" },
                  { year: "2022", event: "Clientes felices" },
                  { year: "2024", event: "Tu historia comienza" }
                ].map((milestone, index) => (
                  <motion.div
                    key={milestone.year}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 }}
                    className="flex items-center gap-6"
                  >
                    <div 
                      className="w-16 h-16 rounded-full flex items-center justify-center text-white font-bold text-lg"
                      style={{ backgroundColor: colors.accent || '#ff6b6b' }}
                    >
                      {milestone.year.slice(-2)}
                    </div>
                    <div>
                      <div className="text-2xl font-semibold text-white">
                        {milestone.year}
                      </div>
                      <div className="text-gray-400">
                        {milestone.event}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== CHAPTER 3: PRODUCT STORIES ===== */}
      <section 
        id="chapter-2"
        className="py-20 relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="text-6xl mb-8">📦</div>
            <h2 className="text-5xl font-bold mb-8">
              Cada Producto, Una Historia
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Descubre las historias detrás de nuestros productos más queridos
            </p>
          </motion.div>

          {/* Product Story Cards */}
          <div className="space-y-20">
            {enriched_products?.slice(0, 3).map((product, index) => (
              <motion.div
                key={product.id || index}
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.3 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <div className="relative">
                    {/* Quote Icon */}
                    <Quote 
                      className="absolute -top-6 -left-6 w-12 h-12 opacity-20"
                      style={{ color: colors.accent }}
                    />
                    
                    <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10">
                      <h3 className="text-3xl font-bold mb-6 text-white">
                        {product.name}
                      </h3>
                      <p className="text-lg text-gray-300 leading-relaxed mb-8">
                        "{product.description} Esta pieza fue cuidadosamente seleccionada 
                        por su calidad excepcional y su capacidad de transformar tu experiencia diaria."
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="text-4xl font-bold text-white">
                          ${product.price}
                        </div>
                        <button
                          onClick={() => handleAddToCart(product)}
                          className="group px-8 py-4 rounded-full text-white font-semibold transition-all transform hover:scale-105"
                          style={{ backgroundColor: colors.accent || '#ff6b6b' }}
                        >
                          <span className="flex items-center gap-3">
                            Agregar a tu Historia
                            <ShoppingCart className="w-5 h-5 group-hover:scale-110 transition-transform" />
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                  <div className="aspect-square bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl flex items-center justify-center text-6xl relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent"></div>
                    <span className="relative z-10 text-white/60">
                      {product.name.charAt(0)}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CHAPTER 4: CUSTOMER STORIES ===== */}
      <section 
        id="chapter-3"
        className="py-20 relative"
        style={{ backgroundColor: colors.surface || '#1a1a1a' }}
      >
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="text-6xl mb-8">💝</div>
            <h2 className="text-5xl font-bold mb-8">
              Historias de Nuestros Clientes
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Las historias más hermosas son las que escriben juntos nuestros clientes y nuestros productos
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: "María González", story: "Este producto cambió completamente mi rutina diaria. La calidad es excepcional." },
              { name: "Carlos Ruiz", story: "Nunca había experimentado un servicio tan personalizado. Se nota que aman lo que hacen." },
              { name: "Ana Martín", story: "Cada detalle está cuidado. Realmente se siente como una experiencia premium." }
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 relative"
              >
                <Quote 
                  className="absolute top-4 right-4 w-8 h-8 opacity-30"
                  style={{ color: colors.accent }}
                />
                
                <p className="text-gray-300 leading-relaxed mb-6 text-lg">
                  "{testimonial.story}"
                </p>
                
                <div className="flex items-center gap-4">
                  <div 
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold"
                    style={{ backgroundColor: colors.accent || '#ff6b6b' }}
                  >
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-white font-semibold">{testimonial.name}</div>
                    <div className="text-gray-400 text-sm">Cliente verificado</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== EPILOGUE: START YOUR STORY ===== */}
      <section className="py-20 text-center relative overflow-hidden">
        <div className="absolute inset-0">
          <div 
            className="w-full h-full opacity-30"
            style={{
              background: `linear-gradient(135deg, ${colors.primary || '#667eea'}, ${colors.accent || '#ff6b6b'})`
            }}
          />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="text-8xl">✨</div>
            
            <h2 className="text-6xl font-bold text-white leading-tight">
              Tu Historia
              <br />
              Comienza Ahora
            </h2>
            
            <p className="text-2xl text-white/90 leading-relaxed max-w-2xl mx-auto">
              Cada gran historia tiene un comienzo. 
              ¿Cuál será el primer capítulo de la tuya?
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8">
              <button 
                className="px-12 py-6 bg-white text-gray-900 rounded-full text-xl font-bold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-2xl"
              >
                Comenzar mi Historia
              </button>
              
              <button className="group px-8 py-6 border-2 border-white text-white rounded-full text-xl font-semibold hover:bg-white/10 transition-all">
                <span className="flex items-center gap-3">
                  <Play className="w-6 h-6" />
                  Escuchar más historias
                </span>
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== FLOATING CART ===== */}
      <div className="fixed bottom-6 right-6 z-50">
        <motion.button
          className="w-16 h-16 rounded-full shadow-2xl flex items-center justify-center text-white"
          style={{ backgroundColor: colors.accent || '#ff6b6b' }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <ShoppingCart className="w-6 h-6" />
          <span className="absolute -top-2 -right-2 w-5 h-5 bg-white text-black text-xs rounded-full flex items-center justify-center font-bold">
            0
          </span>
        </motion.button>
      </div>
    </div>
  )
}
