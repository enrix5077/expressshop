'use client'

import { motion } from 'framer-motion'
import { Check, Star, Zap, ArrowRight, Crown, Rocket, Menu, X, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

const plans = [
  {
    name: "Free",
    price: 0,
    period: "siempre",
    description: "Gratis para empezar tu negocio",
    icon: <Rocket className="w-6 h-6" />,
    color: "from-green-500 to-emerald-500",
    popular: false,
    features: [
      "1 tienda",
      "Hasta 5 productos",
      "2 fotos por producto",
      "Link-in-bio + WhatsApp",
      "Plantillas básicas",
      "Soporte por correo"
    ],
    limitations: [
      "Máximo 5 productos",
      "Solo 2 fotos por producto",
      "Sin pagos automáticos",
      "Sin reportes",
      "Sin dominio personalizado"
    ]
  },
  {
    name: "Starter",
    price: 5.99,
    period: "mes",
    description: "Perfecto para empezar tu negocio online",
    icon: <Zap className="w-6 h-6" />,
    color: "from-blue-500 to-cyan-500",
    popular: false,
    features: [
      "Hasta 50 productos",
      "Tienda personalizada",
      "Pagos automáticos",
      "Panel básico de pedidos",
      "Soporte por email",
      "SSL y seguridad incluida"
    ],
    limitations: [
      "Sin reportes avanzados",
      "Sin dominio personalizado",
      "Sin asistente de marketing"
    ]
  },
  {
    name: "Pro",
    price: 11.99,
    period: "mes",
    description: "La opción más popular para negocios en crecimiento",
    icon: <Star className="w-6 h-6" />,
    color: "from-purple-500 to-pink-500",
    popular: true,
    features: [
      "Productos ilimitados",
      "PayPal automático integrado",
      "Reportes y analytics",
      "Gestión avanzada de inventario",
      "Soporte prioritario 24/7",
      "Asistente de marketing",
      "Notificaciones automáticas",
      "Backup diario",
      "Dominio personalizado",
    ],
    limitations: []
  }
]

const faqs = [
  {
    question: "¿Puedo cambiar de plan en cualquier momento?",
    answer: "Sí, puedes actualizar o degradar tu plan cuando quieras. Los cambios se aplican inmediatamente y se prorratea el costo."
  },
  {
    question: "¿Hay costos ocultos o comisiones adicionales?",
    answer: "No hay costos ocultos. Solo pagas la mensualidad. Las comisiones por transacción dependen de la pasarela que elijas (PayPal, Payoneer, Binance Pay, etc. tienen diferentes tarifas)."
  },
  {
    question: "¿Qué métodos de pago aceptan mis clientes?",
    answer: "Tus clientes pueden pagar con PayPal, WhatsApp Business y efectivo. Integración con Payoneer y Binance Pay próximamente."
  },
  {
    question: "¿Necesito conocimientos técnicos?",
    answer: "Para nada. ExpresShop está diseñado para que cualquier persona pueda crear su tienda en minutos, sin programar."
  },
  {
    question: "¿Hay período de prueba gratuito?",
    answer: "Tenemos un plan Free permanente con hasta 5 productos y funcionalidades básicas. Los planes pagados incluyen 30 días gratis para probar todas las funcionalidades sin compromiso."
  },
  {
    question: "¿Qué pasa si cancelo mi suscripción?",
    answer: "Puedes cancelar cuando quieras. Tu tienda permanecerá activa hasta el final del período pagado."
  }
]

export default function PricingPage() {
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
              <Link href="/" className="text-gray-300 hover:text-white transition-colors">
                Inicio
              </Link>
              <Link href="/features" className="text-gray-300 hover:text-white transition-colors">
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
                href="/features" 
                className="block text-gray-300 hover:text-white transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Características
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
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Precios transparentes
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              Elige el plan perfecto para tu negocio. Sin sorpresas, sin letra pequeña.
              <span className="block mt-2 text-lg text-blue-400 font-semibold">
                ✨ 14 días gratis en todos los planes
              </span>
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 max-w-4xl mx-auto">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative glass-dark p-8 rounded-3xl ${
                  plan.popular ? 'ring-2 ring-purple-500 scale-105' : ''
                } hover:scale-105 transition-all duration-300`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-full text-sm font-semibold flex items-center">
                      <Star className="w-4 h-4 mr-1" />
                      Más Popular
                    </span>
                  </div>
                )}

                <div className="text-center mb-8">
                  <div className={`w-16 h-16 bg-gradient-to-r ${plan.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                    {plan.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-gray-300 mb-6">{plan.description}</p>
                  <div className="flex items-baseline justify-center">
                    <span className="text-5xl font-bold text-white">${plan.price}</span>
                    <span className="text-gray-400 ml-2">/{plan.period}</span>
                  </div>
                </div>

                <div className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center">
                      <Check className="w-5 h-5 text-green-400 mr-3 flex-shrink-0" />
                      <span className="text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>

                <Link
                  href="/auth/register"
                  className={`w-full bg-gradient-to-r ${plan.color} text-white py-4 rounded-2xl font-semibold hover:shadow-xl transition-all duration-300 flex items-center justify-center group`}
                >
                  Comenzar prueba gratis
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>

                <p className="text-center text-gray-400 text-sm mt-4">
                  Sin tarjeta de crédito requerida
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black/20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Comparación detallada
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Encuentra exactamente lo que necesitas para hacer crecer tu negocio
            </p>
          </motion.div>

          <div className="glass-dark rounded-3xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-black/20">
                  <tr>
                    <th className="text-left p-6 text-white font-semibold">Características</th>
                    <th className="text-center p-6 text-white font-semibold">Free</th>
                    <th className="text-center p-6 text-white font-semibold">Starter</th>
                    <th className="text-center p-6 text-white font-semibold">Pro</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-700">
                  <tr>
                    <td className="p-6 text-gray-300">Productos</td>
                    <td className="p-6 text-center text-gray-300">Hasta 5</td>
                    <td className="p-6 text-center text-gray-300">Hasta 50</td>
                    <td className="p-6 text-center text-green-400">Ilimitados</td>
                  </tr>
                  <tr className="bg-black/10">
                    <td className="p-6 text-gray-300">Fotos por producto</td>
                    <td className="p-6 text-center text-gray-300">2</td>
                    <td className="p-6 text-center text-gray-300">Ilimitadas</td>
                    <td className="p-6 text-center text-green-400">Ilimitadas</td>
                  </tr>
                  <tr>
                    <td className="p-6 text-gray-300">Pagos automáticos</td>
                    <td className="p-6 text-center text-red-400">✗</td>
                    <td className="p-6 text-center text-green-400">✓</td>
                    <td className="p-6 text-center text-green-400">✓</td>
                  </tr>
                  <tr className="bg-black/10">
                    <td className="p-6 text-gray-300">Asistente de marketing</td>
                    <td className="p-6 text-center text-red-400">✗</td>
                    <td className="p-6 text-center text-red-400">✗</td>
                    <td className="p-6 text-center text-green-400">✓</td>
                  </tr>
                  <tr>
                    <td className="p-6 text-gray-300">Dominio personalizado</td>
                    <td className="p-6 text-center text-red-400">✗</td>
                    <td className="p-6 text-center text-red-400">✗</td>
                    <td className="p-6 text-center text-green-400">✓</td>
                  </tr>
                  <tr className="bg-black/10">
                    <td className="p-6 text-gray-300">Soporte</td>
                    <td className="p-6 text-center text-gray-300">Email</td>
                    <td className="p-6 text-center text-gray-300">Email</td>
                    <td className="p-6 text-center text-green-400">24/7</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Preguntas frecuentes
            </h2>
            <p className="text-xl text-gray-300">
              Todo lo que necesitas saber sobre ExpresShop
            </p>
          </motion.div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-dark p-8 rounded-3xl"
              >
                <h3 className="text-xl font-semibold text-white mb-4">{faq.question}</h3>
                <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="glass-dark p-12 rounded-3xl"
          >
            <Rocket className="w-16 h-16 mx-auto mb-6 text-blue-400" />
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              ¿Listo para despegar?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Únete a miles de comerciantes que ya están creciendo con ExpresShop
            </p>
            <Link href="/auth/register" className="inline-flex items-center bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-2xl text-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-2xl hover:shadow-3xl transform hover:scale-105">
              Comenzar prueba gratuita
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <p className="text-gray-400 text-sm mt-4">
              14 días gratis • Sin tarjeta de crédito • Cancela cuando quieras
            </p>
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
              <span className="text-xl font-bold text-white">ExpresShop</span>
            </Link>
            <div className="flex space-x-8 text-gray-400">
              <Link href="/privacy" className="hover:text-white transition-colors">Privacidad</Link>
              <Link href="/terms" className="hover:text-white transition-colors">Términos</Link>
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
