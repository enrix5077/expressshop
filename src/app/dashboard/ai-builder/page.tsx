'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  Upload, 
  Sparkles, 
  ShoppingBag, 
  Eye,
  ExternalLink,
  Loader2,
  Palette,
  Brain,
  CheckCircle,
  ArrowRight,
  Wand2,
  Zap,
  ChevronRight,
  ChevronLeft,
  Check
} from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { StoreGenerationRequest, GenerationProgress } from '@/types/store-schema'

interface WholesalePrice {
  min_quantity: number
  max_quantity: number | null
  price: number
}

interface Product {
  id: string
  name: string
  description: string | null
  price: number
  image_url: string | null
  images: string[]
  stock: number
  category?: string
  enable_wholesale?: boolean
  wholesale_prices?: WholesalePrice[]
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

export default function AIBuilderPage() {
  const [step, setStep] = useState<'setup' | 'generating' | 'preview'>('setup')
  const [loading, setLoading] = useState(false)
  const [products, setProducts] = useState<Product[]>([])
  const [generatedStoreId, setGeneratedStoreId] = useState<string>('')
  const [generationProgress, setGenerationProgress] = useState<GenerationProgress>({
    step: 'analyzing',
    progress: 0,
    message: '',
    completed: false
  })
  const [businessInfo, setBusinessInfo] = useState<BusinessInfo>({
    name: '',
    industry: '',
    description: '',
    targetAudience: '',
    location: 'Panamá',
    brandPersonality: [],
    performanceMode: 'premium'
  })
  const [chatMessages, setChatMessages] = useState<Array<{role: 'user' | 'assistant', content: string}>>([])
  const [currentMessage, setCurrentMessage] = useState('')

  const personalities = [
    'Moderna', 'Confiable', 'Innovadora', 'Amigable', 'Premium', 
    'Accesible', 'Profesional', 'Divertida', 'Elegante', 'Sostenible'
  ]

  const industries = [
    'Tecnología', 'Moda', 'Hogar y Decoración', 'Belleza y Cosmética',
    'Deportes y Fitness', 'Alimentación', 'Libros y Educación', 'Arte y Artesanías',
    'Electrónicos', 'Joyas y Accesorios', 'Mascotas', 'Salud y Bienestar'
  ]


  useEffect(() => {
    loadProducts()
  }, [])

  // Crear tienda por defecto si no existe usando API route
  const ensureUserHasStore = async (user: any) => {
    try {
      const response = await fetch('/api/ensure-store', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: user.id
        })
      })

      if (!response.ok) {
        const errorData = await response.json()
        console.error('Error en API ensure-store:', errorData)
        throw new Error(errorData.error || 'Error creando tienda')
      }

      const { storeId } = await response.json()
      return storeId
    } catch (error) {
      console.error('Error en ensureUserHasStore:', error)
      throw error
    }
  }

  const loadProducts = async () => {
    try {
      // Obtener el usuario actual
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        console.error('Usuario no autenticado')
        return
      }

      // Asegurar que el usuario tiene una tienda
      const storeId = await ensureUserHasStore(user)

      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('store_id', storeId) // Filtrar por tienda del usuario
        .eq('is_active', true)
        .order('created_at', { ascending: false })

      if (error) throw error
      setProducts(data || [])
    } catch (error) {
      console.error('Error cargando productos:', error)
    }
  }

  const handlePersonalityToggle = (personality: string) => {
    setBusinessInfo(prev => ({
      ...prev,
      brandPersonality: prev.brandPersonality.includes(personality)
        ? prev.brandPersonality.filter(p => p !== personality)
        : [...prev.brandPersonality, personality]
    }))
  }


  const publishStore = async () => {
    if (!generatedStoreId) return
    
    try {
      const response = await fetch(`/api/generated-stores/${generatedStoreId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          is_active: true,
          published_at: new Date().toISOString()
        })
      })

      if (response.ok) {
        alert('¡Tienda publicada exitosamente! Ya está disponible públicamente.')
      } else {
        alert('Error al publicar la tienda. Inténtalo de nuevo.')
      }
    } catch (error) {
      console.error('Error publishing store:', error)
      alert('Error al publicar la tienda. Inténtalo de nuevo.')
    }
  }

  const startAIGeneration = async () => {
    if (!businessInfo.name || !businessInfo.industry || products.length === 0) return

    setStep('generating')
    setLoading(true)

    const progressSteps = [
      { step: 'analyzing', message: 'Analizando tu negocio y productos...', progress: 20 },
      { step: 'designing', message: 'Creando paleta de colores y estilo...', progress: 40 },
      { step: 'generating_copy', message: 'Generando copy de marketing...', progress: 60 },
      { step: 'creating_layout', message: 'Estructurando tu tienda...', progress: 80 },
      { step: 'finalizing', message: 'Finalizando detalles...', progress: 100 }
    ]

    // Simular progreso
    for (const progressStep of progressSteps) {
      setGenerationProgress({
        ...progressStep,
        completed: false
      } as GenerationProgress)
      await new Promise(resolve => setTimeout(resolve, 2000))
    }

    try {
      const request: StoreGenerationRequest = {
        storeId: 'ai-generated-' + Date.now(),
        businessInfo: {
          name: businessInfo.name,
          industry: businessInfo.industry,
          description: businessInfo.description,
          targetAudience: businessInfo.targetAudience,
          location: businessInfo.location,
          brandPersonality: businessInfo.brandPersonality,
          performanceMode: businessInfo.performanceMode
        },
        products: products.map(p => ({
          id: p.id,
          name: p.name,
          description: p.description || '',
          price: p.price,
          images: p.images && p.images.length > 0 ? p.images : (p.image_url ? [p.image_url] : []),
          image_url: p.image_url,
          category: p.category,
          stock: p.stock || 0,
          enable_wholesale: p.enable_wholesale || false,
          wholesale_prices: p.wholesale_prices || []
        })),
        preferences: {
          colorScheme: 'cyberpunk',
          style: 'modern',
          includeTestimonials: true,
          includeFAQ: true,
          includeAbout: true
        }
      }

      const response = await fetch('/api/ai-site-builder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(request)
      })

      if (!response.ok) {
        const errorData = await response.json()
        console.error('API Error:', errorData)
        throw new Error(errorData.error || 'Error generando tienda')
      }

      const result = await response.json()
      console.log('✅ Generation result:', result)
      
      if (!result.success) {
        throw new Error(result.error || 'Error en respuesta del servidor')
      }
      
      setGeneratedStoreId(result.storeId)
      
      setGenerationProgress({
        step: 'finalizing',
        progress: 90,
        message: 'Finalizando generación...',
        completed: false
      })

      // Pequeña pausa para mostrar finalización antes de completar
      await new Promise(resolve => setTimeout(resolve, 1000))
    
    setGenerationProgress({
      step: 'finalizing',
      progress: 100,
      message: '¡Tienda generada exitosamente!',
      completed: true
    })

    setTimeout(() => setStep('preview'), 800)
    } catch (error) {
      console.error('Error:', error)
      setGenerationProgress({
        step: 'analyzing',
        progress: 0,
        message: 'Error generando la tienda',
        completed: false,
        error: 'Hubo un problema al generar tu tienda. Inténtalo de nuevo.'
      })
    } finally {
      setLoading(false)
    }
  }

  const canProceed = businessInfo.name && businessInfo.industry && products.length > 0

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="flex items-center justify-center mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mr-4">
              <Brain className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Builder
            </h1>
          </div>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Déjanos generar tu tienda basándonos en tus productos y marca, en breve estará lista
          </p>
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
                  <ShoppingBag className="w-5 h-5 mr-2 text-purple-400" />
                  Productos Detectados
                </h3>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  products.length > 0 
                    ? 'bg-green-500/20 text-green-400' 
                    : 'bg-red-500/20 text-red-400'
                }`}>
                  {products.length} productos
                </span>
              </div>
              
              {products.length === 0 ? (
                <div className="text-center py-8">
                  <ShoppingBag className="w-12 h-12 text-gray-500 mx-auto mb-4" />
                  <p className="text-gray-400 mb-4">No tienes productos cargados aún</p>
                  <a 
                    href="/dashboard/products" 
                    className="inline-flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                  >
                    Agregar Productos
                  </a>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {products.slice(0, 8).map((product) => (
                    <div key={product.id} className="bg-gray-800/50 rounded-lg p-3">
                      <div className="aspect-square bg-gray-700 rounded-lg mb-2 flex items-center justify-center">
                        {product.image_url ? (
                          <img 
                            src={product.image_url} 
                            alt={product.name}
                            className="w-full h-full object-cover rounded-lg"
                          />
                        ) : (
                          <ShoppingBag className="w-6 h-6 text-gray-500" />
                        )}
                      </div>
                      <h4 className="text-sm font-medium text-white truncate">{product.name}</h4>
                      <div className="flex items-center justify-between">
                        <p className="text-xs text-purple-400">${product.price}</p>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${
                          product.stock > 0 
                            ? 'bg-green-500/20 text-green-400' 
                            : 'bg-red-500/20 text-red-400'
                        }`}>
                          {product.stock > 0 ? `${product.stock} stock` : 'Sin stock'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Business Info Form */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
                <Palette className="w-5 h-5 mr-2 text-purple-400" />
                Información de tu Negocio
              </h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Nombre del Negocio *
                  </label>
                  <input
                    type="text"
                    value={businessInfo.name}
                    onChange={(e) => setBusinessInfo(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="Ej: TechStore Panamá"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Industria *
                  </label>
                  <select
                    value={businessInfo.industry}
                    onChange={(e) => setBusinessInfo(prev => ({ ...prev, industry: e.target.value }))}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="">Selecciona una industria</option>
                    {industries.map(industry => (
                      <option key={industry} value={industry}>{industry}</option>
                    ))}
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Descripción del Negocio
                  </label>
                  <textarea
                    value={businessInfo.description}
                    onChange={(e) => setBusinessInfo(prev => ({ ...prev, description: e.target.value }))}
                    rows={3}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="Describe brevemente tu negocio y lo que ofreces..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Audiencia Objetivo
                  </label>
                  <input
                    type="text"
                    value={businessInfo.targetAudience}
                    onChange={(e) => setBusinessInfo(prev => ({ ...prev, targetAudience: e.target.value }))}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="Ej: Profesionales jóvenes, Familias, Gamers"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Ubicación
                  </label>
                  <input
                    type="text"
                    value={businessInfo.location}
                    onChange={(e) => setBusinessInfo(prev => ({ ...prev, location: e.target.value }))}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="Ej: Ciudad de Panamá"
                  />
                </div>
              </div>

              {/* Personality Selection */}
              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-300 mb-3">
                  Personalidad de Marca (máximo 3)
                </label>
                <div className="flex flex-wrap gap-2">
                  {personalities.map(personality => (
                    <button
                      key={personality}
                      onClick={() => handlePersonalityToggle(personality)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                        businessInfo.brandPersonality.includes(personality)
                          ? 'bg-purple-500 text-white'
                          : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                      }`}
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
                <Zap className="w-5 h-5 mr-2 text-yellow-400" />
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
                    </div>
                    
                    <div className="mt-4 text-xs text-green-400 font-medium">
                      ✨ Ideal para conexiones lentas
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
                    </div>
                    
                    <div className="mt-4 text-xs text-purple-400 font-medium">
                      ✨ Ideal para 4G+, fibra óptica
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 p-4 bg-yellow-500/10 border border-yellow-400/30 rounded-lg">
                <p className="text-yellow-300 text-sm text-center">
                  💡 Elige LITE para conexiones 3G/lentas o PREMIUM para mejor experiencia visual
                </p>
              </div>
            </div>

            {/* Generate Button */}
            <div className="text-center">
              <button
                onClick={startAIGeneration}
                disabled={!canProceed || loading}
                className={`inline-flex items-center px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 ${
                  canProceed && !loading
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 shadow-lg hover:shadow-purple-500/25'
                    : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                }`}
              >
                <Wand2 className="w-6 h-6 mr-3" />
                Crear Mi Tienda
              </button>
              {!canProceed && (
                <p className="text-gray-400 mt-3 text-sm">
                  Completa la información requerida y asegúrate de tener productos cargados
                </p>
              )}
            </div>
          </motion.div>
        )}

        {/* Generation Progress */}
        {step === 'generating' && generationProgress && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto"
          >
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Sparkles className="w-10 h-10 text-white animate-pulse" />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4">
                {generationProgress.completed ? '¡Listo!' : 'Generando tu tienda...'}
              </h3>
              
              <p className="text-gray-300 mb-6">
                {generationProgress.message}
              </p>

              {generationProgress.error ? (
                <div className="bg-red-500/20 border border-red-500/30 rounded-lg p-4 mb-6">
                  <p className="text-red-400">{generationProgress.error}</p>
                </div>
              ) : (
                <div className="mb-6">
                  <div className="w-full bg-gray-700 rounded-full h-3 mb-2">
                    <motion.div 
                      className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${generationProgress.progress}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                  <p className="text-sm text-gray-400">{generationProgress.progress}% completado</p>
                </div>
              )}

              {generationProgress.completed && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center justify-center text-green-400"
                >
                  <CheckCircle className="w-6 h-6 mr-2" />
                  <span>Redirigiendo a vista previa...</span>
                </motion.div>
              )}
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
                  Ver Vista Previa
                </Link>
                <button 
                  onClick={() => publishStore()}
                  disabled={!generatedStoreId}
                  className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Zap className="w-5 h-5 mr-2" />
                  Publicar Tienda
                </button>
              </div>
              
              {generatedStoreId && (
                <div className="mt-6 p-4 bg-white/5 rounded-lg border border-white/10">
                  <p className="text-sm text-gray-300 mb-2">ID de tu tienda generada:</p>
                  <code className="text-xs text-green-400 bg-black/20 px-2 py-1 rounded">
                    {generatedStoreId}
                  </code>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
