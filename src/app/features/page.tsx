'use client'

import { motion } from 'framer-motion'
import { 
  Zap, 
  CreditCard, 
  Smartphone, 
  Shield, 
  TrendingUp, 
  Users,
  Globe,
  BarChart3,
  Package,
  Truck,
  Bell,
  Settings,
  ArrowRight,
  Check,
  Menu,
  X,
  ArrowLeft
} from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

const mainFeatures = [
  {
    icon: <Zap className="w-8 h-8" />,
    title: "Setup en 5 minutos",
    description: "Crea tu tienda online completa sin conocimientos técnicos. Solo necesitas tu nombre, productos y listo.",
    benefits: [
      "Configuración guiada paso a paso",
      "Templates profesionales incluidos",
      "Sin código requerido",
      "Dominio personalizado incluido"
    ]
  },
  {
    icon: <CreditCard className="w-8 h-8" />,
    title: "Pagos locales integrados",
    description: "Acepta todos los métodos de pago populares en Latinoamérica y el mundo.",
    benefits: [
      "Yappy (Panamá) - 0% comisión",
      "PayPal para pagos internacionales",
      "Binance Pay para criptomonedas",
      "WhatsApp Business integrado",
      "Pagos seguros y encriptados"
    ]
  },
  {
    icon: <Smartphone className="w-8 h-8" />,
    title: "Móvil primero",
    description: "Tu tienda se ve perfecta en cualquier dispositivo, especialmente en móviles.",
    benefits: [
      "Diseño responsive automático",
      "Carga ultra rápida en móviles",
      "Checkout optimizado para touch",
      "PWA - funciona como app nativa"
    ]
  },
  {
    icon: <Package className="w-8 h-8" />,
    title: "Gestión de productos",
    description: "Administra tu inventario de forma inteligente y automatizada.",
    benefits: [
      "Upload de imágenes ilimitado",
      "Control de stock en tiempo real",
      "Categorías y filtros automáticos",
      "Productos variables (tallas, colores)"
    ]
  },
  {
    icon: <Truck className="w-8 h-8" />,
    title: "Delivery inteligente",
    description: "Configura opciones de entrega que se adapten a tu negocio.",
    benefits: [
      "Zonas de delivery personalizadas",
      "Cálculo automático de tarifas",
      "Integración con WhatsApp",
      "Tracking de pedidos en tiempo real"
    ]
  },
  {
    icon: <BarChart3 className="w-8 h-8" />,
    title: "Analytics avanzados",
    description: "Entiende tu negocio con reportes detallados y métricas clave.",
    benefits: [
      "Dashboard con métricas en tiempo real",
      "Reportes de ventas detallados",
      "Análisis de productos más vendidos",
      "Insights de comportamiento de clientes"
    ]
  }
]

const additionalFeatures = [
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Seguridad empresarial",
    description: "SSL, backups automáticos y protección anti-fraude"
  },
  {
    icon: <Globe className="w-6 h-6" />,
    title: "Multi-idioma",
    description: "Español, inglés y más idiomas disponibles"
  },
  {
    icon: <Bell className="w-6 h-6" />,
    title: "Notificaciones automáticas",
    description: "Email y WhatsApp para ti y tus clientes"
  },
  {
    icon: <Settings className="w-6 h-6" />,
    title: "Personalización total",
    description: "Colores, logos y diseño a tu medida"
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Soporte 24/7",
    description: "Chat en vivo y soporte técnico especializado"
  },
  {
    icon: <TrendingUp className="w-6 h-6" />,
    title: "Escalabilidad",
    description: "Crece sin límites, desde 10 hasta 10,000 productos"
  }
]

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "siempre",
    description: "Gratis para empezar tu negocio",
    features: [
      "1 tienda",
      "Hasta 5 productos",
      "2 fotos por producto",
      "Link-in-Bio + WhatsApp",
      "Plantillas básicas",
      "Soporte por correo"
    ],
    highlighted: false
  },
  {
    name: "Starter",
    price: "$5.99",
    period: "/mes",
    description: "Perfecto para arrancar tu negocio online",
    features: [
      "Hasta 50 productos",
      "Tienda personalizada",
      "Pagos automáticos",
      "Panel básico de pedidos",
      "Soporte por email",
      "SSL y seguridad incluida"
    ],
    highlighted: false
  },
  {
    name: "Pro",
    price: "$11.99",
    period: "/mes",
    description: "La opción más popular para negocios en crecimiento",
    features: [
      "Productos ilimitados",
      "Portal automático integrado",
      "Reportes y analytics",
      "Gestión avanzada de inventario",
      "Soporte prioritario 24/7",
      "Asistente de marketing",
      "Backup diario",
      "Dominio personalizado"
    ],
    highlighted: true
  },
]

export default function FeaturesPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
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
              <Link href="/pricing" className="text-gray-300 hover:text-white transition-colors">
                Precios
              </Link>
              <Link href="/features" className="text-white font-medium">
                Características
              </Link>
              <Link href="/academy" className="text-gray-300 hover:text-white transition-colors">
                Academia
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
                href="/pricing" 
                className="block text-gray-300 hover:text-white transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Precios
              </Link>
              <Link 
                href="/academy" 
                className="block text-gray-300 hover:text-white transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Academia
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
      <section className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Todo lo que necesitas para
              <span className="block bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                vender online
              </span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              ExpresShop incluye todas las herramientas profesionales que necesitas 
              para crear, administrar y hacer crecer tu tienda online.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/auth/register"
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-2xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center"
              >
                Empezar gratis
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link
                href="/demo"
                className="glass-dark text-white px-8 py-4 rounded-2xl font-semibold hover:bg-white/20 transition-all duration-300 border border-white/20"
              >
                Ver demo
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Features */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Características principales
            </h2>
            <p className="text-xl text-gray-300">
              Todo incluido, sin sorpresas ni costos ocultos
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {mainFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-dark p-8 rounded-3xl hover:bg-white/10 transition-all duration-300"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                    {feature.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-gray-300 mb-4">
                      {feature.description}
                    </p>
                    <ul className="space-y-2">
                      {feature.benefits.map((benefit, benefitIndex) => (
                        <li key={benefitIndex} className="flex items-center text-gray-300">
                          <Check className="w-4 h-4 text-green-400 mr-2 flex-shrink-0" />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Features */}
      <section className="py-20 bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Y mucho más incluido
            </h2>
            <p className="text-xl text-gray-300">
              Características adicionales que hacen la diferencia
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {additionalFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-dark p-6 rounded-2xl text-center hover:bg-white/10 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-300 text-sm">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Planes simples y transparentes
            </h2>
            <p className="text-xl text-gray-300">
              Elige el plan que mejor se adapte a tu negocio
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`glass-dark p-8 rounded-3xl relative ${
                  plan.highlighted 
                    ? 'ring-2 ring-blue-500 bg-gradient-to-b from-blue-500/10 to-purple-500/10' 
                    : 'hover:bg-white/10'
                } transition-all duration-300`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                      Más popular
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <div className="flex items-baseline justify-center mb-2">
                    <span className="text-4xl font-bold text-white">{plan.price}</span>
                    <span className="text-gray-400 ml-1">{plan.period}</span>
                  </div>
                  <p className="text-gray-300">{plan.description}</p>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-gray-300">
                      <Check className="w-4 h-4 text-green-400 mr-3 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/auth/register"
                  className={`w-full py-3 rounded-2xl font-semibold transition-all duration-300 flex items-center justify-center ${
                    plan.highlighted
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl'
                      : 'bg-white/10 text-white hover:bg-white/20 border border-white/20'
                  }`}
                >
                  Empezar ahora
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/pricing"
              className="text-blue-400 hover:text-blue-300 font-semibold transition-colors"
            >
              Ver comparación completa de planes →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">
              ¿Listo para crear tu tienda online?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Únete a miles de comerciantes que ya están vendiendo con ExpresShop
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/auth/register"
                className="bg-white text-blue-600 px-8 py-4 rounded-2xl font-semibold hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center"
              >
                Crear mi tienda gratis
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link
                href="/demo"
                className="border-2 border-white text-white px-8 py-4 rounded-2xl font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300"
              >
                Ver demo en vivo
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">ExpresShop</span>
            </div>
            <div className="flex space-x-6">
              <Link href="/pricing" className="text-gray-400 hover:text-white transition-colors">
                Precios
              </Link>
              <Link href="/features" className="text-gray-400 hover:text-white transition-colors">
                Características
              </Link>
              <Link href="/academy" className="text-gray-400 hover:text-white transition-colors">
                Academia
              </Link>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p className="text-gray-400">
              © 2024 ExpresShop • Vende fácil, sueña grande 💙
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
