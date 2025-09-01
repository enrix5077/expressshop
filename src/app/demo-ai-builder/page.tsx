'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Zap, Eye, ArrowRight } from 'lucide-react'

export default function DemoAIBuilder() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-6">
            🤖 AI Site Builder
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Demo del sistema de generación automática de tiendas con IA
          </p>
        </motion.div>

        {/* Demo Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20"
          >
            <Zap className="w-12 h-12 text-purple-400 mb-4" />
            <h3 className="text-2xl font-bold text-white mb-4">Shop Creator</h3>
            <p className="text-gray-300 mb-6">
              Accede al generador completo de tiendas con IA. Require autenticación.
            </p>
            <Link
              href="/dashboard/ai-builder"
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-colors"
            >
              <Zap className="w-5 h-5 mr-2" />
              Ir al Shop Creator
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20"
          >
            <Eye className="w-12 h-12 text-green-400 mb-4" />
            <h3 className="text-2xl font-bold text-white mb-4">Demo Store</h3>
            <p className="text-gray-300 mb-6">
              Ve un ejemplo de tienda generada por IA con productos de tecnología.
            </p>
            <Link
              href="/tienda-demo"
              target="_blank"
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:from-green-700 hover:to-emerald-700 transition-colors"
            >
              <Eye className="w-5 h-5 mr-2" />
              Ver Demo
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </motion.div>
        </div>

        {/* Status Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 text-center"
        >
          <h4 className="text-xl font-semibold text-white mb-4">
            🎉 Estado del Proyecto
          </h4>
          <div className="grid md:grid-cols-4 gap-4 text-sm">
            <div className="text-green-400">
              ✅ Shop Creator Dashboard
            </div>
            <div className="text-green-400">
              ✅ OpenAI Integration
            </div>
            <div className="text-green-400">
              ✅ Store Preview System
            </div>
            <div className="text-green-400">
              ✅ Database Schema
            </div>
          </div>
          
          <div className="mt-6 text-gray-300">
            <p><strong>Para acceder:</strong> Regístrate en <code>/auth/register</code></p>
            <p><strong>O prueba:</strong> La demo store no requiere autenticación</p>
          </div>
        </motion.div>

        {/* Navigation Links */}
        <div className="mt-8 text-center space-x-4">
          <Link
            href="/auth/register"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Crear Cuenta
          </Link>
          <Link
            href="/auth/login"
            className="inline-flex items-center px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            Login
          </Link>
          <Link
            href="/"
            className="inline-flex items-center px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition-colors"
          >
            Inicio
          </Link>
        </div>
      </div>
    </div>
  )
}
