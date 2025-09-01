import React, { useState, useRef, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ShoppingCart, Play, Volume2, ArrowDown, Star, Award, Users, Target } from 'lucide-react'

interface BrandExperienceRendererProps {
  store: any
  editMode?: boolean
  onTextEdit?: (id: string, text: string) => void
  onCartAdd?: (product: any) => void
}

export function BrandExperienceRenderer({ 
  store, 
  editMode = false, 
  onTextEdit, 
  onCartAdd 
}: BrandExperienceRendererProps) {
  
  const { schema, enriched_products, business_info } = store
  const colors = schema?.designTokens?.colors || {}
  const [currentExperience, setCurrentExperience] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ container: containerRef })
  
  const experiences = [
    { title: "Nuestra Historia", icon: "🏛️", description: "Descubre cómo comenzó todo" },
    { title: "Nuestros Valores", icon: "💎", description: "Los principios que nos guían" },
    { title: "La Experiencia", icon: "✨", description: "Vive la diferencia" },
    { title: "Nuestro Futuro", icon: "🚀", description: "Hacia donde vamos" }
  ]

  const handleAddToCart = (product: any) => {
    onCartAdd?.(product)
  }

  return (
    <div 
      className="brand-experience min-h-screen relative overflow-hidden"
      style={{ background: colors.background || '#0a0a0a', color: colors.text || '#ffffff' }}
      ref={containerRef}
    >
      {/* ===== IMMERSIVE HERO BRAND STORY ===== */}
      <section className="h-screen flex items-center justify-center relative">
        {/* Animated Brand Background */}
        <div className="absolute inset-0">
          <div 
            className="w-full h-full opacity-30"
            style={{
              background: `radial-gradient(circle at 30% 20%, ${colors.primary || '#3b82f6'}, transparent 50%),
                          radial-gradient(circle at 70% 80%, ${colors.secondary || '#8b5cf6'}, transparent 50%),
                          radial-gradient(circle at 50% 50%, ${colors.accent || '#06d6a0'}, transparent 70%)`
            }}
          />
          
          {/* Brand Constellation */}
          <div className="absolute inset-0">
            {[...Array(100)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-white rounded-full"
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`
                }}
                animate={{
                  scale: [0.5, 1.5, 0.5],
                  opacity: [0.3, 0.9, 0.3]
                }}
                transition={{
                  duration: 3 + Math.random() * 4,
                  repeat: Infinity,
                  delay: Math.random() * 2
                }}
              />
            ))}
          </div>
        </div>

        <div className="relative z-10 text-center max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          >
            {/* Brand Logo/Symbol */}
            <motion.div 
              className="w-32 h-32 mx-auto mb-8 rounded-full flex items-center justify-center text-6xl font-black shadow-2xl"
              style={{ backgroundColor: colors.primary, color: 'white' }}
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 6, repeat: Infinity }}
            >
              {business_info?.name?.charAt(0) || 'B'}
            </motion.div>
            
            <h1 className="text-7xl md:text-9xl font-black mb-8 leading-tight">
              <motion.span
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 1 }}
                className="bg-gradient-to-r from-white via-gray-200 to-white bg-clip-text text-transparent"
              >
                {business_info?.name || 'BRAND'}
              </motion.span>
            </h1>
            
            <motion.p 
              className="text-3xl md:text-4xl text-gray-300 mb-12 font-light leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
            >
              {business_info?.description || 'Más que productos, creamos experiencias inolvidables'}
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-8 justify-center items-center"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5 }}
            >
              <button 
                className="group px-16 py-6 bg-white text-black rounded-full text-2xl font-bold hover:bg-gray-100 transition-all duration-500 transform hover:scale-105 shadow-2xl"
                onClick={() => document.getElementById('brand-story')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <span className="flex items-center gap-4">
                  Descubre Nuestra Historia
                  <ArrowDown className="w-6 h-6 group-hover:translate-y-1 transition-transform" />
                </span>
              </button>
              
              <button className="group px-12 py-6 border-2 border-white text-white rounded-full text-2xl font-semibold hover:bg-white hover:text-black transition-all duration-500 transform hover:scale-105">
                <span className="flex items-center gap-4">
                  <Play className="w-6 h-6" />
                  Ver Video Corporativo
                </span>
              </button>
            </motion.div>
          </motion.div>
        </div>

        {/* Brand Stats Floating */}
        <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2 }}
            className="flex gap-12 text-center"
          >
            {[
              { number: "50K+", label: "Clientes Felices" },
              { number: "15", label: "Años de Experiencia" },
              { number: "99%", label: "Satisfacción" }
            ].map((stat, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-md rounded-2xl px-8 py-6">
                <div className="text-4xl font-black text-white mb-2">{stat.number}</div>
                <div className="text-sm text-gray-300">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== BRAND STORY TIMELINE ===== */}
      <section 
        id="brand-story"
        className="py-24 relative"
        style={{ backgroundColor: colors.surface || '#111111' }}
      >
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-6xl font-black mb-8 text-white">
              Nuestra Historia
            </h2>
            <p className="text-2xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Cada gran marca tiene una historia. Esta es la nuestra.
            </p>
          </motion.div>

          <div className="space-y-20">
            {[
              { 
                year: "2010", 
                title: "El Comienzo", 
                story: "Todo comenzó con una idea simple pero poderosa: crear productos que realmente importan.",
                icon: "🌱"
              },
              { 
                year: "2015", 
                title: "Crecimiento", 
                story: "Expandimos nuestros horizontes, llegando a miles de clientes en todo el mundo.",
                icon: "🚀"
              },
              { 
                year: "2020", 
                title: "Innovación", 
                story: "Lideramos la transformación digital, creando experiencias únicas para nuestros clientes.",
                icon: "💡"
              },
              { 
                year: "2024", 
                title: "El Futuro", 
                story: "Continuamos innovando, siempre pensando en cómo mejorar la vida de nuestros clientes.",
                icon: "✨"
              }
            ].map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.3 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${
                  index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <div className="text-8xl mb-6">{milestone.icon}</div>
                  <div className="text-6xl font-black mb-4 text-white">{milestone.year}</div>
                  <h3 className="text-4xl font-bold mb-6" style={{ color: colors.accent }}>
                    {milestone.title}
                  </h3>
                  <p className="text-xl text-gray-300 leading-relaxed">
                    {milestone.story}
                  </p>
                </div>

                <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                  <div className="aspect-square bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent"></div>
                    <div className="text-9xl opacity-20 text-white">
                      {milestone.year}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== BRAND VALUES EXPERIENCE ===== */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-6xl font-black mb-8 text-white">
              Nuestros Valores
            </h2>
            <p className="text-2xl text-gray-400 max-w-3xl mx-auto">
              Los principios que guían cada decisión que tomamos
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { 
                icon: <Target className="w-16 h-16" />, 
                title: "Excelencia", 
                description: "Nunca nos conformamos con menos que la perfección" 
              },
              { 
                icon: <Users className="w-16 h-16" />, 
                title: "Comunidad", 
                description: "Construimos relaciones duraderas con nuestros clientes" 
              },
              { 
                icon: <Award className="w-16 h-16" />, 
                title: "Innovación", 
                description: "Siempre buscamos formas mejores de hacer las cosas" 
              },
              { 
                icon: <Star className="w-16 h-16" />, 
                title: "Autenticidad", 
                description: "Somos genuinos en cada interacción" 
              }
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 text-center hover:bg-white/10 transition-all duration-500 border border-white/10"
              >
                <div 
                  className="mb-8 mx-auto flex items-center justify-center"
                  style={{ color: colors.accent }}
                >
                  {value.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">
                  {value.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PRODUCT SHOWCASE WITH BRAND STORY ===== */}
      <section 
        className="py-24"
        style={{ backgroundColor: colors.surface || '#111111' }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-6xl font-black mb-8 text-white">
              Productos con Propósito
            </h2>
            <p className="text-2xl text-gray-400 max-w-3xl mx-auto">
              Cada producto cuenta la historia de nuestra marca
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {enriched_products?.map((product: any, index: number) => (
              <motion.div
                key={product.id || index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-white/5 backdrop-blur-sm rounded-3xl overflow-hidden border border-white/10 hover:bg-white/10 transition-all duration-500"
              >
                <div className="aspect-square bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center relative overflow-hidden">
                  <div className="text-6xl text-white/60">{product.name.charAt(0)}</div>
                  
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="text-center text-white">
                      <div className="text-xl font-bold mb-4">{product.name}</div>
                      <button 
                        className="px-6 py-3 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
                      >
                        Ver Historia del Producto
                      </button>
                    </div>
                  </div>
                </div>

                <div className="p-8">
                  <h3 className="text-2xl font-bold text-white mb-4">
                    {product.name}
                  </h3>
                  <p className="text-gray-300 mb-6 leading-relaxed">
                    {product.description}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="text-3xl font-black text-white">
                      ${product.price}
                    </div>
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="px-8 py-4 rounded-full text-black font-bold transition-all transform hover:scale-105 shadow-xl"
                      style={{ backgroundColor: colors.accent || '#06d6a0' }}
                    >
                      <span className="flex items-center gap-3">
                        Hacer Mío
                        <ShoppingCart className="w-5 h-5" />
                      </span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== BRAND MANIFESTO ===== */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <h2 className="text-6xl font-black text-white mb-8">
              Nuestro Manifesto
            </h2>
            
            <div className="text-3xl md:text-4xl text-gray-300 leading-relaxed space-y-8">
              <p>
                Creemos que cada producto debe contar una historia.
              </p>
              <p>
                Creemos en la calidad que trasciende el tiempo.
              </p>
              <p>
                Creemos en crear conexiones auténticas con nuestros clientes.
              </p>
              <p className="text-white font-bold">
                Y sobre todo, creemos en ti.
              </p>
            </div>

            <button 
              className="group px-16 py-6 bg-white text-black rounded-full text-2xl font-bold hover:bg-gray-100 transition-all duration-500 transform hover:scale-105 shadow-2xl"
            >
              <span className="flex items-center gap-4">
                Únete a Nuestra Historia
                <Star className="w-6 h-6 group-hover:scale-110 transition-transform" />
              </span>
            </button>
          </motion.div>
        </div>
      </section>

      {/* ===== FLOATING CONTROLS ===== */}
      <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-4">
        <button className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all shadow-2xl">
          <Volume2 className="w-6 h-6" />
        </button>
        
        <button className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all shadow-2xl">
          <ShoppingCart className="w-6 h-6" />
          <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 rounded-full text-xs flex items-center justify-center font-bold">
            0
          </span>
        </button>
      </div>
    </div>
  )
}
