'use client'

import { motion } from 'framer-motion'
import { 
  BookOpen, 
  TrendingUp, 
  Users, 
  DollarSign,
  Smartphone,
  Camera,
  MessageCircle,
  BarChart3,
  Clock,
  Award,
  PlayCircle,
  Download,
  Star,
  ArrowRight,
  Zap,
  Target,
  ShoppingCart,
  Heart,
  Rocket,
  Lightbulb,
  Menu,
  X,
  ArrowLeft
} from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

// Categorías de cursos
const categories = [
  { id: 'all', name: 'Todos', icon: <BookOpen className="w-4 h-4" /> },
  { id: 'ventas', name: 'Ventas', icon: <TrendingUp className="w-4 h-4" /> },
  { id: 'marketing', name: 'Marketing', icon: <Target className="w-4 h-4" /> },
  { id: 'fotografia', name: 'Fotografía', icon: <Camera className="w-4 h-4" /> },
  { id: 'clientes', name: 'Clientes', icon: <Users className="w-4 h-4" /> },
  { id: 'finanzas', name: 'Finanzas', icon: <DollarSign className="w-4 h-4" /> }
]

// Cursos principales
const courses = [
  {
    id: 1,
    category: 'ventas',
    level: 'Principiante',
    duration: '2 horas',
    title: 'Aumenta tus ventas en 30 días',
    description: 'Estrategias probadas para multiplicar tus ventas online desde el primer mes',
    image: '🚀',
    modules: 8,
    students: 1250,
    rating: 4.9,
    topics: [
      'Psicología del consumidor digital',
      'Técnicas de persuasión',
      'Optimización de conversión',
      'Email marketing efectivo'
    ],
    featured: true
  },
  {
    id: 2,
    category: 'marketing',
    level: 'Principiante',
    duration: '1.5 horas',
    title: 'Marketing en Redes Sociales',
    description: 'Domina Instagram, TikTok y Facebook para tu negocio',
    image: '📱',
    modules: 6,
    students: 2100,
    rating: 4.8,
    topics: [
      'Contenido que vende',
      'Hashtags estratégicos',
      'Stories que convierten',
      'Publicidad pagada básica'
    ]
  },
  {
    id: 3,
    category: 'fotografia',
    level: 'Principiante',
    duration: '1 hora',
    title: 'Fotografía de productos con tu celular',
    description: 'Toma fotos profesionales sin equipos costosos',
    image: '📸',
    modules: 5,
    students: 890,
    rating: 4.7,
    topics: [
      'Iluminación natural',
      'Composición efectiva',
      'Edición con apps gratuitas',
      'Fondos y props'
    ]
  },
  {
    id: 4,
    category: 'clientes',
    level: 'Intermedio',
    duration: '2.5 horas',
    title: 'Servicio al cliente 5 estrellas',
    description: 'Convierte clientes en fans de tu marca',
    image: '⭐',
    modules: 7,
    students: 750,
    rating: 4.9,
    topics: [
      'Comunicación efectiva',
      'Manejo de quejas',
      'Fidelización',
      'WhatsApp Business Pro'
    ],
    featured: true
  },
  {
    id: 5,
    category: 'finanzas',
    level: 'Intermedio',
    duration: '3 horas',
    title: 'Finanzas para emprendedores',
    description: 'Administra tu dinero como un experto',
    image: '💰',
    modules: 10,
    students: 1500,
    rating: 4.8,
    topics: [
      'Precios rentables',
      'Control de gastos',
      'Inversión inteligente',
      'Impuestos simplificados'
    ]
  },
  {
    id: 6,
    category: 'ventas',
    level: 'Avanzado',
    duration: '4 horas',
    title: 'Embudo de ventas automatizado',
    description: 'Vende mientras duermes con automatización',
    image: '🤖',
    modules: 12,
    students: 450,
    rating: 5.0,
    topics: [
      'Email automation',
      'Chatbots inteligentes',
      'Remarketing avanzado',
      'Analytics y métricas'
    ]
  }
]

// Recursos descargables
const resources = [
  {
    title: 'Plantilla de calendario de contenido',
    description: '30 días de posts planificados',
    type: 'Excel',
    icon: <Download className="w-5 h-5" />
  },
  {
    title: 'Guía de precios competitivos',
    description: 'Calcula el precio perfecto',
    type: 'PDF',
    icon: <Download className="w-5 h-5" />
  },
  {
    title: 'Checklist de lanzamiento',
    description: 'Todo lo que necesitas para empezar',
    type: 'PDF',
    icon: <Download className="w-5 h-5" />
  }
]

// Tips rápidos
const quickTips = [
  {
    icon: <Lightbulb className="w-6 h-6" />,
    title: 'Usa urgencia limitada',
    tip: 'Agrega "Solo quedan 3 unidades" para impulsar compras'
  },
  {
    icon: <Heart className="w-6 h-6" />,
    title: 'Humaniza tu marca',
    tip: 'Muestra el proceso detrás de tus productos'
  },
  {
    icon: <Rocket className="w-6 h-6" />,
    title: 'Envío gratis estratégico',
    tip: 'Ofrece envío gratis sobre cierto monto para aumentar ticket'
  },
  {
    icon: <MessageCircle className="w-6 h-6" />,
    title: 'Responde en 1 hora',
    tip: 'La velocidad de respuesta aumenta conversión en 70%'
  }
]

export default function AcademyPage() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  
  const filteredCourses = selectedCategory === 'all' 
    ? courses 
    : courses.filter(course => course.category === selectedCategory)

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">ExpresShop</span>
            </Link>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/features" className="text-gray-300 hover:text-white transition-colors">
                Características
              </Link>
              <Link href="/pricing" className="text-gray-300 hover:text-white transition-colors">
                Precios
              </Link>
              <Link href="/auth/login" className="text-gray-300 hover:text-white transition-colors">
                Iniciar Sesión
              </Link>
              <Link href="/auth/register" className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-2xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl">
                Crear Tienda
              </Link>
            </div>
            {/* Mobile menu button */}
            <div className="md:hidden flex items-center space-x-4">
              <Link 
                href="/"
                className="text-gray-300 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-6 h-6" />
              </Link>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-gray-300 hover:text-white transition-colors"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden bg-gray-900/95 backdrop-blur-md border-t border-gray-700"
          >
            <div className="px-4 py-4 space-y-3">
              <Link 
                href="/features" 
                className="block text-gray-300 hover:text-white transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Características
              </Link>
              <Link 
                href="/pricing" 
                className="block text-gray-300 hover:text-white transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Precios
              </Link>
              <Link 
                href="/auth/login" 
                className="block bg-blue-600 text-white px-4 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors text-center"
                onClick={() => setMobileMenuOpen(false)}
              >
                Iniciar Sesión
              </Link>
              <Link 
                href="/auth/register" 
                className="block bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-colors text-center"
                onClick={() => setMobileMenuOpen(false)}
              >
                Crear Tienda
              </Link>
            </div>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 bg-blue-500/20 text-blue-300 px-4 py-2 rounded-full mb-6">
              <Award className="w-4 h-4" />
              <span className="text-sm font-medium">+3,000 emprendedores capacitados</span>
            </div>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Academia 
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"> ExpresShop</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              Aprende las estrategias que los vendedores exitosos usan para multiplicar sus ventas. 
              Cursos prácticos, guías descargables y tips probados.
            </p>
            
            {/* Stats */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 justify-center items-center">
              <div className="text-center">
                <p className="text-2xl md:text-3xl font-bold text-white">6</p>
                <p className="text-gray-400">Cursos disponibles</p>
              </div>
              <div className="text-center">
                <p className="text-2xl md:text-3xl font-bold text-white">4.9/5</p>
                <p className="text-gray-400">Calificación promedio</p>
              </div>
              <div className="text-center">
                <p className="text-2xl md:text-3xl font-bold text-white">24/7</p>
                <p className="text-gray-400">Acceso ilimitado</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="px-4 sm:px-6 lg:px-8 mb-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-2 md:gap-3 justify-center">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-2 px-4 md:px-6 py-2 md:py-3 rounded-full font-medium text-sm md:text-base transition-all duration-300 ${
                  selectedCategory === cat.id
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                    : 'glass-dark text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                {cat.icon}
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filteredCourses.map((course, index) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-dark rounded-3xl overflow-hidden hover:scale-105 transition-all duration-300 relative"
              >
                {course.featured && (
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-semibold z-10">
                    Destacado
                  </div>
                )}
                
                <div className="p-6 md:p-8">
                  {/* Course Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="text-5xl">{course.image}</div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-yellow-400 mb-1">
                        <Star className="w-4 h-4 fill-current" />
                        <span className="text-sm font-medium">{course.rating}</span>
                      </div>
                      <p className="text-xs text-gray-400">{course.students} estudiantes</p>
                    </div>
                  </div>

                  {/* Course Info */}
                  <div className="flex gap-2 mb-4">
                    <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs">
                      {course.level}
                    </span>
                    <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-xs flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {course.duration}
                    </span>
                  </div>

                  <h3 className="text-lg md:text-xl font-bold text-white mb-2">{course.title}</h3>
                  <p className="text-gray-300 text-sm mb-4">{course.description}</p>

                  {/* Topics */}
                  <div className="space-y-2 mb-6">
                    {course.topics.slice(0, 3).map((topic, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm text-gray-400">
                        <div className="w-1 h-1 bg-blue-400 rounded-full" />
                        {topic}
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-xl font-semibold text-sm md:text-base hover:from-blue-700 hover:to-purple-700 transition-all duration-300 flex items-center justify-center gap-2 group">
                    <PlayCircle className="w-5 h-5" />
                    Empezar curso
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Tips Section */}
      <section className="py-20 bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">
              Tips rápidos para vender más
            </h2>
            <p className="text-lg md:text-xl text-gray-300">
              Implementa estos consejos hoy y ve resultados inmediatos
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {quickTips.map((tip, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-dark p-4 md:p-6 rounded-2xl hover:bg-white/10 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mb-4">
                  {tip.icon}
                </div>
                <h3 className="text-base md:text-lg font-semibold text-white mb-2">{tip.title}</h3>
                <p className="text-sm text-gray-300">{tip.tip}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="glass-dark rounded-3xl p-6 md:p-12"
          >
            <div className="text-center mb-8 md:mb-12">
              <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">
                Recursos gratuitos descargables
              </h2>
              <p className="text-lg md:text-xl text-gray-300">
                Herramientas prácticas para hacer crecer tu negocio
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
              {resources.map((resource, index) => (
                <div
                  key={index}
                  className="bg-white/5 p-4 md:p-6 rounded-2xl hover:bg-white/10 transition-all duration-300 cursor-pointer group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-base md:text-lg font-semibold text-white mb-2">{resource.title}</h3>
                      <p className="text-sm text-gray-300">{resource.description}</p>
                    </div>
                    <div className="bg-blue-500/20 p-3 rounded-xl group-hover:bg-blue-500/30 transition-colors">
                      {resource.icon}
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-400">{resource.type}</span>
                    <span className="text-blue-400 text-sm font-medium">Descargar gratis →</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <BookOpen className="w-16 h-16 mx-auto mb-6 text-blue-400" />
            <h2 className="text-2xl md:text-4xl font-bold text-white mb-6">
              Empieza a aprender hoy mismo
            </h2>
            <p className="text-lg md:text-xl text-gray-300 mb-8">
              Acceso inmediato a todos los cursos y recursos. 
              Tu éxito comienza con el conocimiento correcto.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
              <Link href="/auth/register" className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 md:px-8 py-3 md:py-4 rounded-2xl font-semibold text-sm md:text-base hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2">
                Crear cuenta gratis
                <ArrowRight className="w-5 h-5" />
              </Link>
              <button className="glass-dark text-white px-6 md:px-8 py-3 md:py-4 rounded-2xl font-semibold text-sm md:text-base hover:bg-white/20 transition-all duration-300 border border-white/20">
                Ver todos los cursos
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/40 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <Link href="/" className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">ExpresShop Academy</span>
            </Link>
            <div className="flex flex-wrap gap-4 md:gap-8 text-gray-400 text-sm md:text-base">
              <Link href="/features" className="hover:text-white transition-colors">Características</Link>
              <Link href="/pricing" className="hover:text-white transition-colors">Precios</Link>
              <Link href="/academy" className="hover:text-white transition-colors">Academia</Link>
              <Link href="/support" className="hover:text-white transition-colors">Soporte</Link>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 ExpresShop • Vende fácil, sueña grande 💙</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
