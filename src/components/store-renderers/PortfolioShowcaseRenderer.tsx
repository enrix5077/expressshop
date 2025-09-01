import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ShoppingCart, ExternalLink, Camera, Award, Users } from 'lucide-react'

interface PortfolioShowcaseRendererProps {
  store: any
  editMode?: boolean
  onTextEdit?: (id: string, text: string) => void
  onCartAdd?: (product: any) => void
}

export function PortfolioShowcaseRenderer({ 
  store, 
  editMode = false, 
  onTextEdit, 
  onCartAdd 
}: PortfolioShowcaseRendererProps) {
  
  const { schema, enriched_products, business_info } = store
  const colors = schema?.designTokens?.colors || {}
  const [selectedWork, setSelectedWork] = useState(0)
  const [activeFilter, setActiveFilter] = useState('all')

  const portfolioItems = enriched_products?.map((product, index) => ({
    ...product,
    category: ['featured', 'recent', 'popular'][index % 3],
    image: `https://via.placeholder.com/600x400/666/fff?text=${encodeURIComponent(product.name)}`
  })) || []

  const filters = ['all', 'featured', 'recent', 'popular']

  const handleAddToCart = (product: any) => {
    onCartAdd?.(product)
  }

  return (
    <div 
      className="portfolio-showcase min-h-screen"
      style={{ background: colors.background || '#fafafa' }}
    >
      {/* ===== CREATIVE HEADER ===== */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background Grid */}
        <div className="absolute inset-0 opacity-5">
          <div className="grid grid-cols-12 grid-rows-12 w-full h-full">
            {[...Array(144)].map((_, i) => (
              <motion.div
                key={i}
                className="border border-gray-300"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.5, 0] }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity, 
                  delay: Math.random() * 4 
                }}
              />
            ))}
          </div>
        </div>

        <div className="relative z-10 text-center max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            {/* Creative Logo */}
            <div className="mb-8">
              <div 
                className="w-24 h-24 mx-auto rounded-full flex items-center justify-center text-3xl font-bold text-white shadow-2xl"
                style={{ backgroundColor: colors.primary || '#2563eb' }}
              >
                {business_info?.name?.charAt(0) || 'P'}
              </div>
            </div>

            <h1 className="text-6xl md:text-8xl font-bold mb-8 leading-tight">
              <span style={{ color: colors.text || '#1f2937' }}>
                {business_info?.name || 'Creative Portfolio'}
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 mb-12 leading-relaxed max-w-3xl mx-auto">
              {business_info?.description || 'Creamos experiencias únicas que inspiran y conectan con las personas'}
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <button 
                className="px-10 py-4 text-white rounded-full text-lg font-semibold transition-all transform hover:scale-105 shadow-xl"
                style={{ backgroundColor: colors.primary }}
                onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Ver Portfolio
              </button>
              
              <button className="group px-8 py-4 border-2 rounded-full text-lg font-semibold transition-all hover:bg-gray-50"
                      style={{ borderColor: colors.primary, color: colors.primary }}>
                <span className="flex items-center gap-3">
                  <ExternalLink className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  Contactar
                </span>
              </button>
            </div>
          </motion.div>
        </div>

        {/* Stats Cards */}
        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="flex gap-8"
          >
            {[
              { number: "150+", label: "Proyectos" },
              { number: "98%", label: "Satisfacción" },
              { number: "5", label: "Años" }
            ].map((stat, index) => (
              <div key={index} className="text-center bg-white rounded-lg px-6 py-4 shadow-lg border">
                <div className="text-2xl font-bold" style={{ color: colors.primary }}>
                  {stat.number}
                </div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </header>

      {/* ===== PORTFOLIO FILTERS ===== */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-6" style={{ color: colors.text }}>
              Nuestro Portfolio
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Cada proyecto es una historia única de creatividad e innovación
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-3 rounded-full font-semibold transition-all ${
                  activeFilter === filter 
                    ? 'text-white shadow-lg' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
                style={{ 
                  backgroundColor: activeFilter === filter ? colors.primary : 'transparent'
                }}
              >
                {filter.charAt(0).toUpperCase() + filter.slice(1)}
              </button>
            ))}
          </div>

          {/* Portfolio Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolioItems
              .filter(item => activeFilter === 'all' || item.category === activeFilter)
              .map((item, index) => (
                <motion.div
                  key={item.id || index}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
                >
                  {/* Project Image */}
                  <div className="aspect-[4/3] bg-gradient-to-br from-gray-100 to-gray-200 relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center text-gray-500 text-lg font-medium">
                      <Camera className="w-8 h-8 mb-2" />
                    </div>
                    
                    {/* Overlay on Hover */}
                    <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <div className="text-center text-white">
                        <div className="text-2xl font-bold mb-2">{item.name}</div>
                        <div className="text-sm mb-4 opacity-90">{item.category.toUpperCase()}</div>
                        <button 
                          className="px-6 py-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
                          onClick={() => setSelectedWork(index)}
                        >
                          Ver Detalles
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Project Info */}
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-xl font-semibold text-gray-900 line-clamp-1">
                        {item.name}
                      </h3>
                      <span 
                        className="px-2 py-1 text-xs font-medium rounded-full text-white"
                        style={{ backgroundColor: colors.accent || '#10b981' }}
                      >
                        {item.category.toUpperCase()}
                      </span>
                    </div>
                    
                    <p className="text-gray-600 mb-4 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="text-2xl font-bold" style={{ color: colors.primary }}>
                        ${item.price}
                      </div>
                      
                      <button
                        onClick={() => handleAddToCart(item)}
                        className="px-4 py-2 rounded-lg font-semibold text-white transition-all transform hover:scale-105"
                        style={{ backgroundColor: colors.accent || '#10b981' }}
                      >
                        <span className="flex items-center gap-2">
                          <ShoppingCart className="w-4 h-4" />
                          Adquirir
                        </span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURED PROJECT DETAIL ===== */}
      {portfolioItems[selectedWork] && (
        <section className="py-20" style={{ backgroundColor: colors.surface || '#f8fafc' }}>
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              {/* Project Showcase */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="aspect-video bg-gradient-to-br from-gray-200 to-gray-300 rounded-2xl flex items-center justify-center shadow-2xl">
                  <div className="text-center text-gray-600">
                    <Camera className="w-16 h-16 mx-auto mb-4" />
                    <p className="text-xl font-semibold">{portfolioItems[selectedWork].name}</p>
                  </div>
                </div>
                
                {/* Floating Elements */}
                <div className="absolute -top-6 -right-6 w-20 h-20 bg-white rounded-full shadow-xl flex items-center justify-center">
                  <Award className="w-8 h-8" style={{ color: colors.accent }} />
                </div>
              </motion.div>

              {/* Project Details */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <div className="space-y-6">
                  <div>
                    <span 
                      className="px-3 py-1 text-sm font-medium rounded-full text-white mb-4 inline-block"
                      style={{ backgroundColor: colors.primary }}
                    >
                      PROYECTO DESTACADO
                    </span>
                    <h3 className="text-4xl font-bold mb-4" style={{ color: colors.text }}>
                      {portfolioItems[selectedWork].name}
                    </h3>
                  </div>
                  
                  <p className="text-lg text-gray-600 leading-relaxed">
                    {portfolioItems[selectedWork].description} Este proyecto representa 
                    nuestra dedicación a la excelencia y la innovación en cada detalle.
                  </p>
                  
                  {/* Project Stats */}
                  <div className="grid grid-cols-3 gap-6 py-6">
                    {[
                      { label: "Duración", value: "3 meses" },
                      { label: "Cliente", value: "Satisfecho" },
                      { label: "Resultado", value: "Exitoso" }
                    ].map((stat, index) => (
                      <div key={index} className="text-center">
                        <div className="text-2xl font-bold mb-1" style={{ color: colors.primary }}>
                          {stat.value}
                        </div>
                        <div className="text-sm text-gray-600">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex items-center gap-6 pt-6">
                    <div className="text-3xl font-bold" style={{ color: colors.primary }}>
                      ${portfolioItems[selectedWork].price}
                    </div>
                    <button
                      onClick={() => handleAddToCart(portfolioItems[selectedWork])}
                      className="flex-1 px-8 py-4 rounded-full text-white font-semibold transition-all transform hover:scale-105 shadow-lg"
                      style={{ backgroundColor: colors.accent || '#10b981' }}
                    >
                      Solicitar Proyecto Similar
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      )}

      {/* ===== SERVICES SECTION ===== */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-6" style={{ color: colors.text }}>
              Nuestros Servicios
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Soluciones creativas integrales para hacer realidad tu visión
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                icon: "🎨", 
                title: "Diseño Creativo", 
                desc: "Conceptos visuales únicos que capturan la esencia de tu marca" 
              },
              { 
                icon: "⚡", 
                title: "Desarrollo Rápido", 
                desc: "Implementación eficiente sin comprometer la calidad" 
              },
              { 
                icon: "🎯", 
                title: "Estrategia Digital", 
                desc: "Soluciones orientadas a resultados y objetivos específicos" 
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="text-center p-8 rounded-2xl hover:shadow-lg transition-all border"
              >
                <div className="text-5xl mb-6">{service.icon}</div>
                <h3 className="text-2xl font-semibold mb-4" style={{ color: colors.text }}>
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CONTACT CTA ===== */}
      <section 
        className="py-20 text-white relative overflow-hidden"
        style={{ 
          background: `linear-gradient(135deg, ${colors.primary || '#2563eb'}, ${colors.secondary || '#1e40af'})`
        }}
      >
        <div className="absolute inset-0 bg-black/20"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Users className="w-16 h-16 mx-auto mb-6 opacity-80" />
            <h2 className="text-5xl font-bold mb-6">
              ¿Listo para crear algo increíble?
            </h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto leading-relaxed">
              Trabajemos juntos para dar vida a tu próximo proyecto. 
              Estamos aquí para convertir tus ideas en realidad.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button className="px-10 py-4 bg-white text-gray-900 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105">
                Iniciar Proyecto
              </button>
              <button className="px-8 py-4 border-2 border-white text-white rounded-full text-lg font-semibold hover:bg-white/10 transition-all">
                Ver más trabajos
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
            <div>
              <h3 className="text-2xl font-bold mb-4">{business_info?.name}</h3>
              <p className="text-gray-400 leading-relaxed">
                Creando experiencias digitales excepcionales desde 2020.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Contacto</h4>
              <div className="space-y-2 text-gray-400">
                <p>portfolio@empresa.com</p>
                <p>+1 (555) 123-4567</p>
                <p>Ciudad, País</p>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Síguenos</h4>
              <div className="flex justify-center md:justify-start gap-4">
                <div className="w-10 h-10 bg-blue-600 rounded-full"></div>
                <div className="w-10 h-10 bg-pink-600 rounded-full"></div>
                <div className="w-10 h-10 bg-purple-600 rounded-full"></div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>© 2024 {business_info?.name} • Vende fácil, sueña grande 💙</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
