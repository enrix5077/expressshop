'use client'

import { motion } from 'framer-motion'
import { Zap, ShoppingBag, Users, TrendingUp, Star, Check, ArrowRight, Instagram, Play, X } from 'lucide-react'
import Link from 'next/link'
import Footer from '@/components/Footer'
import Chatbot from '@/components/Chatbot'
import TestimonialCarousel from '@/components/TestimonialCarousel'
import { useState, useEffect } from 'react'

export default function HomePage() {
  const [mounted, setMounted] = useState(false)
  const [openChatbot, setOpenChatbot] = useState(false)
  
  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900">
      {/* Navigation */}
      <nav className="bg-slate-900/90 backdrop-blur-lg border-b border-purple-500/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-xl font-bold text-white">🚀</span>
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                ExpresShop
              </h1>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/features" className="text-purple-200 hover:text-cyan-300 transition-colors duration-300 font-medium">
                Características
              </Link>
              <Link href="/pricing" className="text-purple-200 hover:text-cyan-300 transition-colors duration-300 font-medium">
                Precios
              </Link>
              <Link href="/academy" className="text-purple-200 hover:text-cyan-300 transition-colors duration-300 font-medium">
                Academia
              </Link>
              <Link href="/auth/login" className="text-purple-200 hover:text-cyan-300 transition-colors duration-300 font-medium">
                Iniciar Sesión
              </Link>
              <Link href="/auth/register" className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-full hover:shadow-lg hover:shadow-purple-500/25 transform hover:scale-105 transition-all duration-300 font-medium border border-purple-400/30">
                Crear Tienda
              </Link>
            </div>
            
            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <Link href="/auth/login" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors">
                Iniciar Sesión
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative px-4 py-20 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-cyan-500/10"></div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="mb-8">
            <span className="inline-block bg-gradient-to-r from-purple-500/20 to-cyan-500/20 backdrop-blur-sm border border-purple-300/30 text-purple-100 px-6 py-3 rounded-full text-sm font-medium mb-6 shadow-lg">
              ✨ Revolucionando LATAM
            </span>
            <h1 className="text-3xl md:text-5xl lg:text-7xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-white via-purple-200 to-cyan-200 bg-clip-text text-transparent">
                Tu Negocio Online
              </span>
              <br />
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
                En Minutos
              </span>
            </h1>
            <p className="text-xl text-purple-100 max-w-3xl mx-auto mb-8 leading-relaxed">
              Crea tu tienda online en minutos. Sin programar, sin estrés. 
              <span className="text-cyan-300 font-semibold">Solo ventas reales.</span>
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link href="/auth/register" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-2xl hover:shadow-purple-500/25 transform hover:scale-105 transition-all duration-300 border border-purple-400/30">
              🚀 Crear mi Tienda GRATIS
            </Link>
            <Link href="/tienda-demo" className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/20 transition-all duration-300 shadow-lg">
              🏪 Tienda Demo
            </Link>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-purple-300/20 hover:bg-white/20 transition-all duration-300">
              <div className="text-5xl mb-3">🏪</div>
              <div className="text-3xl font-bold bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent mb-2">2K+</div>
              <div className="text-purple-200 text-sm">Tiendas creadas</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-cyan-300/20 hover:bg-white/20 transition-all duration-300">
              <div className="text-5xl mb-3">💰</div>
              <div className="text-3xl font-bold bg-gradient-to-r from-cyan-300 to-blue-300 bg-clip-text text-transparent mb-2">$1M+</div>
              <div className="text-cyan-200 text-sm">En ventas procesadas</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-green-300/20 hover:bg-white/20 transition-all duration-300">
              <div className="text-5xl mb-3">🗺️</div>
              <div className="text-3xl font-bold bg-gradient-to-r from-green-300 to-emerald-300 bg-clip-text text-transparent mb-2">15 Países</div>
              <div className="text-green-200 text-sm">América Latina</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-yellow-300/20 hover:bg-white/20 transition-all duration-300">
              <div className="text-5xl mb-3">🛡️</div>
              <div className="text-3xl font-bold bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent mb-2">99.9%</div>
              <div className="text-yellow-200 text-sm">Uptime garantizado</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 to-purple-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-2xl md:text-4xl font-bold bg-gradient-to-r from-slate-800 to-purple-800 bg-clip-text text-transparent mb-4">
              Todo lo que necesitas para triunfar
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Herramientas profesionales diseñadas para hacer crecer tu negocio online
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border border-purple-200/50 hover:border-purple-300/70">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <span className="text-3xl">⏱️</span>
              </div>
              <h3 className="text-xl font-semibold bg-gradient-to-r from-purple-800 to-pink-800 bg-clip-text text-transparent mb-3">Activa tu tienda en menos de 5 minutos</h3>
              <p className="text-slate-600">
                Sin conocimientos técnicos. Solo necesitas tu nombre, productos y listo para vender.
              </p>
            </div>

            <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border border-cyan-200/50 hover:border-cyan-300/70">
              <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <span className="text-3xl">💳</span>
              </div>
              <h3 className="text-xl font-semibold bg-gradient-to-r from-cyan-800 to-blue-800 bg-clip-text text-transparent mb-3">Acepta pagos locales e internacionales</h3>
              <p className="text-slate-600">
                Diferentes opciones de pago para que vendas sin límites.
              </p>
            </div>

            <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border border-green-200/50 hover:border-green-300/70">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <span className="text-3xl">📱</span>
              </div>
              <h3 className="text-xl font-semibold bg-gradient-to-r from-green-800 to-emerald-800 bg-clip-text text-transparent mb-3">Tus clientes compran desde cualquier dispositivo</h3>
              <p className="text-slate-600">
                Diseño que se adapta perfectamente a móviles, tablets y computadoras.
              </p>
            </div>
          </div>

          {/* Testimonial Carousel Section */}
          <div className="mt-20 text-center">
            <TestimonialCarousel />
          </div>
        </div>
      </section>

      {/* Academy Section */}
      <section className="bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            🎓 ExpresShop Academy
          </h2>
          <p className="text-xl text-purple-100 mb-8 max-w-3xl mx-auto">
            Aprende a hacer crecer tu negocio online con cursos gratuitos, 
            guías paso a paso y estrategias probadas de expertos.
          </p>
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
              <div className="text-4xl mb-4">📚</div>
              <h3 className="text-xl font-semibold text-white mb-2">Cursos Gratuitos</h3>
              <p className="text-purple-100">Marketing digital, ventas y más</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-semibold text-white mb-2">Estrategias Probadas</h3>
              <p className="text-purple-100">Casos de éxito reales</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
              <div className="text-4xl mb-4">👥</div>
              <h3 className="text-xl font-semibold text-white mb-2">Comunidad</h3>
              <p className="text-purple-100">Conecta con otros emprendedores</p>
            </div>
          </div>
          <Link href="/academy" className="bg-white text-purple-600 px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl hover:shadow-white/20 transform hover:scale-105 transition-all duration-300 inline-block">
            Explorar Academy
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-indigo-900 via-purple-800 to-pink-800 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            ¿Listo para transformar tu negocio?
          </h2>
          <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
            Únete a miles de emprendedores que ya están creciendo con ExpresShop. 
            Comienza gratis y ve los resultados desde el primer día.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/register" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-2xl hover:shadow-purple-500/25 transform hover:scale-105 transition-all duration-300 border border-purple-400/30">
              🚀 Crear Mi Tienda GRATIS
            </Link>
            <button 
              onClick={() => setOpenChatbot(true)}
              className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/20 transition-all duration-300 shadow-lg"
            >
              🤔 Cómo Funciona
            </button>
          </div>
        </div>
      </section>


      {/* Footer */}
      <footer className="bg-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-xl font-bold text-white">🚀</span>
              </div>
              <h3 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">ExpresShop</h3>
            </div>
            <p className="text-slate-300 mb-4">
              ExpresShop es la plataforma hecha para pequeños negocios de LATAM. 
            </p>
            <p className="text-purple-300 font-medium">
              Rápida, accesible y lista para crecer contigo. 🚀
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-cyan-300">Empresa</h4>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#" className="hover:text-cyan-300 transition-colors">Sobre Nosotros</a></li>
              <li><a href="#" className="hover:text-cyan-300 transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-cyan-300 transition-colors">Contacto</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-pink-300">Soporte</h4>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#" className="hover:text-pink-300 transition-colors">Centro de Ayuda</a></li>
              <li><a href="#" className="hover:text-pink-300 transition-colors">Documentación</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-purple-800/30 mt-12 pt-8 flex items-center justify-between">
          <p className="text-slate-400">
            &copy; 2025 ExpresShop • <span className="font-serif italic bg-gradient-to-r from-purple-300 via-pink-300 to-cyan-300 bg-clip-text text-transparent">Vende fácil, sueña grande ❤️</span>
          </p>
          <a href="https://instagram.com/expressshop" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-pink-400 transition-colors">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
          </a>
        </div>
        </div>
      </footer>
      
      {/* Chatbot Integration */}
      <Chatbot 
        storeName="ExpresShop" 
        isDemo={true}
        forceOpen={openChatbot}
        onOpenChange={setOpenChatbot}
      />
    </div>
  )
}
