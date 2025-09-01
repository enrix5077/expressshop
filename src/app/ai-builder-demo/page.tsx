'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  Upload, 
  Sparkles, 
  Eye, 
  CheckCircle, 
  ArrowRight, 
  Zap, 
  ShoppingBag, 
  Palette, 
  MessageSquare, 
  Heart, 
  Users, 
  Briefcase, 
  Layout, 
  Type,
  Brain,
  Wand2
} from 'lucide-react'

interface Product {
  id: string
  name: string
  description: string | null
  price: number
  image_url: string | null
  category?: string
}

interface BusinessInfo {
  name: string
  industry: string
  description: string
  targetAudience: string
  location: string
  brandPersonality: string[]
  performanceMode: 'lite' | 'premium'
}

interface GenerationProgress {
  step: 'analyzing' | 'designing' | 'generating_copy' | 'creating_layout' | 'finalizing'
  progress: number
  message: string
  completed: boolean
  error?: string
}

// Mock products for demo
const mockProducts: Product[] = [
  {
    id: '1',
    name: 'iPhone 15 Pro',
    description: 'El último smartphone de Apple con chip A17',
    price: 1200,
    image_url: 'https://via.placeholder.com/300x300?text=iPhone+15+Pro',
    category: 'Tecnología'
  },
  {
    id: '2',
    name: 'MacBook Air M2',
    description: 'Laptop ultraligera con chip M2',
    price: 1100,
    image_url: 'https://via.placeholder.com/300x300?text=MacBook+Air',
    category: 'Tecnología'
  },
  {
    id: '3',
    name: 'AirPods Pro',
    description: 'Auriculares inalámbricos con cancelación de ruido',
    price: 250,
    image_url: 'https://via.placeholder.com/300x300?text=AirPods+Pro',
    category: 'Tecnología'
  }
]

export default function AIBuilderDemo() {
  const [step, setStep] = useState<'setup' | 'generating' | 'preview'>('setup')
  const [loading, setLoading] = useState(false)
  const [products, setProducts] = useState<Product[]>(mockProducts)
  const [generatedStoreId, setGeneratedStoreId] = useState<string>('')
  const [generationProgress, setGenerationProgress] = useState<GenerationProgress>({
    step: 'analyzing',
    progress: 0,
    message: '',
    completed: false
  })
  const [businessInfo, setBusinessInfo] = useState<BusinessInfo>({
    name: 'TechStore Demo',
    industry: 'Tecnología',
    description: 'Tienda especializada en productos Apple y tecnología premium',
    targetAudience: 'Profesionales y entusiastas de la tecnología',
    location: 'Panamá',
    brandPersonality: ['Moderna', 'Innovadora', 'Premium'],
    performanceMode: 'premium'
  })

  const personalities = [
    'Moderna', 'Confiable', 'Innovadora', 'Amigable', 'Premium', 
    'Accesible', 'Profesional', 'Divertida', 'Elegante', 'Sostenible'
  ]

  const industries = [
    'Tecnología', 'Moda', 'Hogar y Decoración', 'Belleza y Cosmética',
    'Deportes y Fitness', 'Alimentación', 'Libros y Educación', 'Arte y Artesanías',
    'Electrónicos', 'Joyas y Accesorios', 'Mascotas', 'Salud y Bienestar'
  ]

  const handlePersonalityToggle = (personality: string) => {
    setBusinessInfo(prev => ({
      ...prev,
      brandPersonality: prev.brandPersonality.includes(personality)
        ? prev.brandPersonality.filter(p => p !== personality)
        : [...prev.brandPersonality, personality].slice(0, 3)
    }))
  }

  const startAIGeneration = async () => {
    if (!businessInfo.name || !businessInfo.industry || products.length === 0) return

    const handleGenerate = async () => {
      setLoading(true)
      setStep('generating')
      
      try {
        // Progreso visual mientras llama al API real
        const progressSteps = [
          { step: 'analyzing' as const, message: 'Analizando tu negocio...', progress: 20 },
          { step: 'designing' as const, message: 'Diseñando la identidad visual...', progress: 40 },
          { step: 'generating_copy' as const, message: 'Generando copy optimizado...', progress: 60 },
          { step: 'creating_layout' as const, message: 'Creando layout responsivo...', progress: 80 },
          { step: 'finalizing' as const, message: 'Finalizando detalles...', progress: 100 }
        ]

        // Mostrar progreso
        let currentProgress = 0
        const progressInterval = setInterval(() => {
          if (currentProgress < progressSteps.length) {
            setGenerationProgress({
              ...progressSteps[currentProgress],
              completed: false
            } as GenerationProgress)
            currentProgress++
          }
        }, 1500)

        // Llamar al API real
        const response = await fetch('/api/ai-site-builder', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            businessInfo,
            products: products.map(p => ({
              id: p.id,
              name: p.name,
              description: p.description || '',
              price: p.price,
              images: p.image_url ? [p.image_url] : [],
              stock: 100
            }))
          })
        })

        clearInterval(progressInterval)

        if (!response.ok) {
          throw new Error('Error generando tienda')
        }

        const result = await response.json()
        const storeId = result.storeId || `demo-${Date.now()}`
        
        setGeneratedStoreId(storeId)
        
        // Guardar datos en localStorage para el preview
        localStorage.setItem(`store-${storeId}`, JSON.stringify(result))
        
        setGenerationProgress({
          step: 'finalizing',
          progress: 100,
          message: '¡Tienda generada exitosamente!',
          completed: true
        })

        setTimeout(() => setStep('preview'), 1500)
      } catch (error) {
        console.error('Error generating store:', error)
        setGenerationProgress({
          step: 'analyzing',
          progress: 0,
          message: 'Error generando tienda. Inténtalo de nuevo.',
          completed: false,
          error: error instanceof Error ? error.message : 'Error desconocido'
        })
        setTimeout(() => setStep('setup'), 2000)
      } finally {
        setLoading(false)
      }
    }

    handleGenerate()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
            🤖 AI Site Builder
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Déjanos generar tu tienda basándonos en tus productos y marca, en breve estará lista
          </p>
          <div className="mt-4 p-3 bg-yellow-500/20 border border-yellow-400/30 rounded-lg inline-block">
            <p className="text-yellow-300 text-sm">
              🎮 <strong>Demo Mode</strong> - Esta es una versión de demostración sin autenticación
            </p>
          </div>
        </motion.div>

        {/* Progress Indicator */}
        <div className="flex items-center justify-center mb-8">
          <div className="flex items-center space-x-4">
            {[
              { id: 'setup', icon: Upload, label: 'Configuración' },
              { id: 'generating', icon: Sparkles, label: 'Generando' },
              { id: 'preview', icon: Eye, label: 'Vista Previa' }
            ].map((stepItem, index) => (
              <div key={stepItem.id} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                  step === stepItem.id 
                    ? 'bg-purple-500 border-purple-400 text-white' 
                    : step === 'preview' && index < 2
                    ? 'bg-green-500 border-green-400 text-white'
                    : 'border-gray-600 text-gray-400'
                }`}>
                  {step === 'preview' && index < 2 ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : (
                    <stepItem.icon className="w-5 h-5" />
                  )}
                </div>
                <span className={`ml-2 text-sm ${
                  step === stepItem.id ? 'text-purple-400' : 'text-gray-400'
                }`}>
                  {stepItem.label}
                </span>
                {index < 2 && (
                  <ArrowRight className="w-4 h-4 text-gray-600 mx-4" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        {step === 'setup' && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            {/* Products Check */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-white flex items-center">
                  <ShoppingBag className="w-6 h-6 mr-3 text-green-400" />
                  Productos Cargados
                </h3>
                <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm font-medium">
                  {products.length} productos
                </span>
              </div>
              
              <div className="grid md:grid-cols-3 gap-4">
                {products.map((product) => (
                  <div key={product.id} className="bg-white/5 rounded-lg p-4 border border-white/10">
                    <h4 className="text-white font-medium mb-1">{product.name}</h4>
                    <p className="text-gray-400 text-sm mb-2">{product.description}</p>
                    <p className="text-purple-400 font-semibold">${product.price}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Business Info Form */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
                <Briefcase className="w-6 h-6 mr-3 text-blue-400" />
                Información del Negocio
              </h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Nombre de la Tienda
                  </label>
                  <input
                    type="text"
                    value={businessInfo.name}
                    onChange={(e) => setBusinessInfo({...businessInfo, name: e.target.value})}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:border-purple-400 focus:outline-none"
                    placeholder="Mi Tienda"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Industria
                  </label>
                  <select
                    value={businessInfo.industry}
                    onChange={(e) => setBusinessInfo({...businessInfo, industry: e.target.value})}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:border-purple-400 focus:outline-none"
                  >
                    {industries.map(industry => (
                      <option key={industry} value={industry} className="bg-gray-800">
                        {industry}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Descripción del Negocio
                  </label>
                  <textarea
                    value={businessInfo.description}
                    onChange={(e) => setBusinessInfo({...businessInfo, description: e.target.value})}
                    rows={3}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:border-purple-400 focus:outline-none"
                    placeholder="¿Qué hace tu negocio? ¿Cuál es tu propuesta de valor?"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Público Objetivo
                  </label>
                  <input
                    type="text"
                    value={businessInfo.targetAudience}
                    onChange={(e) => setBusinessInfo({...businessInfo, targetAudience: e.target.value})}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:border-purple-400 focus:outline-none"
                    placeholder="¿A quién está dirigido tu negocio?"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Ubicación
                  </label>
                  <input
                    type="text"
                    value={businessInfo.location}
                    onChange={(e) => setBusinessInfo({...businessInfo, location: e.target.value})}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:border-purple-400 focus:outline-none"
                    placeholder="Ciudad, País"
                  />
                </div>
              </div>

              {/* Brand Personality */}
              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-300 mb-3">
                  Personalidad de Marca (Máximo 3)
                </label>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                  {personalities.map((personality) => (
                    <button
                      key={personality}
                      onClick={() => handlePersonalityToggle(personality)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                        businessInfo.brandPersonality.includes(personality)
                          ? 'bg-purple-500 text-white border-purple-400'
                          : 'bg-white/10 text-gray-300 border-white/20 hover:bg-white/20'
                      } border`}
                      disabled={!businessInfo.brandPersonality.includes(personality) && businessInfo.brandPersonality.length >= 3}
                    >
                      {personality}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Performance Mode Selector */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
                <Zap className="w-6 h-6 mr-3 text-yellow-400" />
                Modo de Rendimiento
              </h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                {/* Modo LITE */}
                <div 
                  onClick={() => setBusinessInfo({...businessInfo, performanceMode: 'lite'})}
                  className={`cursor-pointer p-6 rounded-xl border-2 transition-all duration-300 ${
                    businessInfo.performanceMode === 'lite'
                      ? 'border-green-400 bg-green-400/10'
                      : 'border-white/20 bg-white/5 hover:border-green-400/50'
                  }`}
                >
                  <div className="text-center">
                    <div className="w-16 h-16 mx-auto mb-4 bg-green-400/20 rounded-full flex items-center justify-center">
                      <span className="text-2xl">⚡</span>
                    </div>
                    <h4 className="text-lg font-bold text-white mb-2">MODO LITE</h4>
                    <p className="text-sm text-gray-300 mb-4">Optimizado para conexiones lentas</p>
                    
                    <div className="space-y-2 text-xs text-gray-400">
                      <div className="flex items-center justify-center">
                        <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
                        Carga: 2-3 segundos
                      </div>
                      <div className="flex items-center justify-center">
                        <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
                        Tamaño: ~300KB
                      </div>
                      <div className="flex items-center justify-center">
                        <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
                        Compatible con 3G
                      </div>
                      <div className="flex items-center justify-center">
                        <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
                        Móviles básicos
                      </div>
                    </div>
                    
                    <div className="mt-4 text-xs text-green-400 font-medium">
                      ✨ Ideal para Venezuela, Colombia, etc.
                    </div>
                  </div>
                </div>

                {/* Modo PREMIUM */}
                <div 
                  onClick={() => setBusinessInfo({...businessInfo, performanceMode: 'premium'})}
                  className={`cursor-pointer p-6 rounded-xl border-2 transition-all duration-300 ${
                    businessInfo.performanceMode === 'premium'
                      ? 'border-purple-400 bg-purple-400/10'
                      : 'border-white/20 bg-white/5 hover:border-purple-400/50'
                  }`}
                >
                  <div className="text-center">
                    <div className="w-16 h-16 mx-auto mb-4 bg-purple-400/20 rounded-full flex items-center justify-center">
                      <span className="text-2xl">🌟</span>
                    </div>
                    <h4 className="text-lg font-bold text-white mb-2">MODO PREMIUM</h4>
                    <p className="text-sm text-gray-300 mb-4">Experiencia visual completa</p>
                    
                    <div className="space-y-2 text-xs text-gray-400">
                      <div className="flex items-center justify-center">
                        <CheckCircle className="w-4 h-4 text-purple-400 mr-2" />
                        Texturas avanzadas
                      </div>
                      <div className="flex items-center justify-center">
                        <CheckCircle className="w-4 h-4 text-purple-400 mr-2" />
                        Degradados complejos
                      </div>
                      <div className="flex items-center justify-center">
                        <CheckCircle className="w-4 h-4 text-purple-400 mr-2" />
                        Animaciones suaves
                      </div>
                      <div className="flex items-center justify-center">
                        <CheckCircle className="w-4 h-4 text-purple-400 mr-2" />
                        Blur effects
                      </div>
                    </div>
                    
                    <div className="mt-4 text-xs text-purple-400 font-medium">
                      ✨ Ideal para fibra óptica, 4G+
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 p-4 bg-yellow-500/10 border border-yellow-400/30 rounded-lg">
                <p className="text-yellow-300 text-sm text-center">
                  💡 <strong>Consejo:</strong> Elige LITE si tus clientes están en países con internet lento
                </p>
              </div>
            </div>

            {/* Generate Button */}
            <div className="text-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={startAIGeneration}
                disabled={!businessInfo.name || !businessInfo.industry || products.length === 0 || loading}
                className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold text-lg shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
              >
                <Zap className="w-6 h-6 mr-3 inline" />
                Generar Mi Tienda
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* Generation Step */}
        {step === 'generating' && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-center"
          >
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 max-w-2xl mx-auto">
              <Sparkles className="w-16 h-16 text-purple-400 mx-auto mb-6 animate-spin" />
              
              <h3 className="text-2xl font-bold text-white mb-4">
                Generando tu tienda...
              </h3>
              
              <div className="space-y-4">
                <div className="w-full bg-gray-700 rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${generationProgress.progress}%` }}
                  ></div>
                </div>
                
                <p className="text-gray-300">
                  {generationProgress.message}
                </p>
                
                <div className="text-sm text-gray-400">
                  {generationProgress.progress}% completado
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Preview Step */}
        {step === 'preview' && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-center"
          >
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
              <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-white mb-4">
                ¡Tu tienda ha sido generada!
              </h3>
              <p className="text-gray-300 mb-8">
                Felicidades, se ha creado tu tienda y está lista para usar.
              </p>
              
              <div className="grid md:grid-cols-2 gap-4 max-w-2xl mx-auto">
                <Link 
                  href={`/preview/${generatedStoreId}`}
                  target="_blank"
                  className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:from-green-700 hover:to-emerald-700 transition-colors"
                >
                  <Eye className="w-5 h-5 mr-2" />
                  Ver Tu Tienda Generada
                </Link>
                <button 
                  onClick={() => setStep('setup')}
                  className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-colors"
                >
                  <Zap className="w-5 h-5 mr-2" />
                  Generar Otra Tienda
                </button>
              </div>
              
              <div className="mt-6 p-4 bg-white/5 rounded-lg border border-white/10">
                <p className="text-sm text-gray-300 mb-2">Demo Store ID:</p>
                <code className="text-xs text-green-400 bg-black/20 px-2 py-1 rounded">
                  {generatedStoreId}
                </code>
              </div>
            </div>
          </motion.div>
        )}

        {/* Navigation Links */}
        <div className="mt-8 text-center space-x-4">
          <Link
            href="/auth/register"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Versión Completa (Registro)
          </Link>
          <Link
            href="/tienda-demo"
            target="_blank"
            className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            Ver Demo Store
          </Link>
          <Link
            href="/"
            className="inline-flex items-center px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            Volver al Inicio
          </Link>
        </div>
      </div>
    </div>
  )
}
