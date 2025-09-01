'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { supabase } from '@/lib/supabase'
import { 
  Bot, 
  Sparkles, 
  ArrowRight, 
  ArrowLeft, 
  Eye, 
  Settings, 
  Zap,
  MessageCircle,
  Globe,
  Check,
  Upload,
  Star
} from 'lucide-react'

interface BusinessInfo {
  name: string
  industry: string
  description: string
  location: string
  targetAudience: string
  keyServices: string[]
  specialFeatures: string[]
  hours: string
  contact: {
    phone: string
    whatsapp: string
    email: string
    address: string
  }
}

interface ChatbotPreferences {
  tone: 'formal' | 'casual' | 'friendly' | 'professional'
  personality: string
  specialInstructions: string
  language: 'es' | 'en'
  autoDetectProducts: boolean
}

const INDUSTRY_OPTIONS = [
  'Panadería', 'Barbería', 'Boutique', 'Farmacia', 'Restaurante',
  'Gimnasio', 'Pet Shop', 'Mecánica', 'Joyería', 'Salón de Belleza',
  'Clínica Dental', 'Librería', 'Floristería', 'Café', 'Otro'
]

const TONE_OPTIONS = [
  { value: 'friendly', label: 'Amigable', description: 'Cálido y acogedor, perfecto para negocios familiares' },
  { value: 'professional', label: 'Profesional', description: 'Formal y confiable, ideal para servicios médicos' },
  { value: 'casual', label: 'Casual', description: 'Relajado y moderno, genial para cafés y boutiques' },
  { value: 'formal', label: 'Formal', description: 'Serio y elegante, perfecto para joyerías y bancos' }
]

export default function ChatbotGeneratorPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedChatbot, setGeneratedChatbot] = useState(null)
  const [showPreview, setShowPreview] = useState(false)
  
  const [businessInfo, setBusinessInfo] = useState<BusinessInfo>({
    name: '',
    industry: '',
    description: '',
    location: '',
    targetAudience: '',
    keyServices: [],
    specialFeatures: [],
    hours: '',
    contact: {
      phone: '',
      whatsapp: '',
      email: '',
      address: ''
    }
  })
  
  const [products, setProducts] = useState([
    { name: '', price: 0, description: '', category: '' }
  ])
  
  const [autoDetectedProducts, setAutoDetectedProducts] = useState<any[]>([])
  const [loadingProducts, setLoadingProducts] = useState(false)
  
  const [preferences, setPreferences] = useState<ChatbotPreferences>({
    tone: 'friendly',
    personality: '',
    specialInstructions: '',
    language: 'es',
    autoDetectProducts: true
  })

  const loadAutoDetectedProducts = async () => {
    if (!preferences.autoDetectProducts) return
    
    setLoadingProducts(true)
    try {
      // Obtener el usuario actual
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        console.error('Usuario no autenticado')
        setLoadingProducts(false)
        return
      }
      
      const response = await fetch('/api/products', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        }
      })
      
      if (response.ok) {
        const result = await response.json()
        setAutoDetectedProducts(result.products || [])
      }
    } catch (error) {
      console.error('Error cargando productos:', error)
      // Simular productos para demo
      setAutoDetectedProducts([
        { id: '1', name: 'Pan Artesanal', price: 2.50, description: 'Pan fresco horneado diariamente', category: 'Panes', stock: 20 },
        { id: '2', name: 'Torta de Chocolate', price: 25.00, description: 'Deliciosa torta de chocolate con crema', category: 'Postres', stock: 5 },
        { id: '3', name: 'Croissant', price: 1.75, description: 'Croissant mantequilloso y crujiente', category: 'Panes', stock: 15 }
      ])
    } finally {
      setLoadingProducts(false)
    }
  }

  const handleGenerateChatbot = async () => {
    setIsGenerating(true)
    
    try {
      const response = await fetch('/api/chatbot-generator', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          businessInfo,
          products: preferences.autoDetectProducts ? autoDetectedProducts : products.filter(p => p.name.trim()),
          preferences
        })
      })

      const result = await response.json()
      
      if (result.success) {
        setGeneratedChatbot(result.chatbot)
        setCurrentStep(4) // Ir a vista de preview
      } else {
        alert('Error generando chatbot: ' + result.message)
      }
    } catch (error) {
      console.error('Error:', error)
      alert('Error de conexión. Por favor intente nuevamente.')
    } finally {
      setIsGenerating(false)
    }
  }

  const addProduct = () => {
    setProducts([...products, { name: '', price: 0, description: '', category: '' }])
  }

  const updateProduct = (index: number, field: string, value: any) => {
    const newProducts = [...products]
    newProducts[index] = { ...newProducts[index], [field]: value }
    setProducts(newProducts)
  }

  const removeProduct = (index: number) => {
    setProducts(products.filter((_, i) => i !== index))
  }

  const addService = () => {
    setBusinessInfo({
      ...businessInfo,
      keyServices: [...businessInfo.keyServices, '']
    })
  }

  const updateService = (index: number, value: string) => {
    const newServices = [...businessInfo.keyServices]
    newServices[index] = value
    setBusinessInfo({ ...businessInfo, keyServices: newServices })
  }

  const removeService = (index: number) => {
    setBusinessInfo({
      ...businessInfo,
      keyServices: businessInfo.keyServices.filter((_, i) => i !== index)
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
              <Bot className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Generador de Chatbots IA</h1>
              <p className="text-gray-600">Crea un asistente virtual personalizado para tu negocio</p>
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="flex items-center justify-center space-x-4 mb-8">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                  currentStep >= step 
                    ? 'bg-purple-600 text-white' 
                    : 'bg-gray-200 text-gray-400'
                }`}>
                  {step}
                </div>
                {step < 4 && (
                  <div className={`w-20 h-1 mx-2 ${
                    currentStep > step ? 'bg-purple-600' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Steps */}
        <AnimatePresence mode="wait">
          {/* Paso 1: Información del Negocio */}
          {currentStep === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-white rounded-xl shadow-lg p-8"
            >
              <h2 className="text-2xl font-bold mb-6 flex items-center">
                <Settings className="w-6 h-6 mr-3 text-purple-600" />
                Información del Negocio
              </h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nombre del Negocio *
                  </label>
                  <input
                    type="text"
                    value={businessInfo.name}
                    onChange={(e) => setBusinessInfo({...businessInfo, name: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="Ej: Panadería Doña María"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Industria *
                  </label>
                  <select
                    value={businessInfo.industry}
                    onChange={(e) => setBusinessInfo({...businessInfo, industry: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="">Selecciona tu industria</option>
                    {INDUSTRY_OPTIONS.map(industry => (
                      <option key={industry} value={industry}>{industry}</option>
                    ))}
                  </select>
                </div>
                
                <div className="lg:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Descripción del Negocio *
                  </label>
                  <textarea
                    value={businessInfo.description}
                    onChange={(e) => setBusinessInfo({...businessInfo, description: e.target.value})}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="Describe tu negocio, qué ofreces, qué te hace especial..."
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Ubicación
                  </label>
                  <input
                    type="text"
                    value={businessInfo.location}
                    onChange={(e) => setBusinessInfo({...businessInfo, location: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="Ej: Managua, Nicaragua"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Audiencia Objetivo
                  </label>
                  <input
                    type="text"
                    value={businessInfo.targetAudience}
                    onChange={(e) => setBusinessInfo({...businessInfo, targetAudience: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="Ej: Familias locales, profesionales jóvenes"
                  />
                </div>
                
                <div className="lg:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Servicios Principales
                  </label>
                  {businessInfo.keyServices.map((service, index) => (
                    <div key={index} className="flex items-center mb-2">
                      <input
                        type="text"
                        value={service}
                        onChange={(e) => updateService(index, e.target.value)}
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent mr-2"
                        placeholder="Ej: Pan artesanal, Tortas personalizadas"
                      />
                      <button
                        onClick={() => removeService(index)}
                        className="px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                  <button
                    onClick={addService}
                    className="mt-2 px-4 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors"
                  >
                    + Agregar Servicio
                  </button>
                </div>
              </div>
              
              <div className="flex justify-end mt-8">
                <button
                  onClick={() => setCurrentStep(2)}
                  disabled={!businessInfo.name || !businessInfo.industry || !businessInfo.description}
                  className="flex items-center px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Siguiente
                  <ArrowRight className="w-5 h-5 ml-2" />
                </button>
              </div>
            </motion.div>
          )}

          {/* Paso 2: Productos/Servicios */}
          {currentStep === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-white rounded-xl shadow-lg p-8"
              onAnimationComplete={() => {
                if (preferences.autoDetectProducts && autoDetectedProducts.length === 0) {
                  loadAutoDetectedProducts()
                }
              }}
            >
              <h2 className="text-2xl font-bold mb-6 flex items-center">
                <Upload className="w-6 h-6 mr-3 text-purple-600" />
                {preferences.autoDetectProducts ? 'Productos Auto-Detectados' : 'Productos y Servicios'}
              </h2>
              
              {preferences.autoDetectProducts ? (
                <div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
                    <div className="flex items-center">
                      <Bot className="w-6 h-6 text-blue-600 mr-3" />
                      <div>
                        <p className="font-medium text-blue-900">🤖 Detección Automática Habilitada</p>
                        <p className="text-blue-700 text-sm mt-1">El chatbot consultará automáticamente tu inventario de productos actualizado.</p>
                      </div>
                    </div>
                  </div>
                  
                  {loadingProducts ? (
                    <div className="flex items-center justify-center py-12">
                      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
                      <span className="ml-4 text-gray-600">Cargando productos...</span>
                    </div>
                  ) : autoDetectedProducts.length > 0 ? (
                    <div>
                      <div className="mb-4">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                          ✅ {autoDetectedProducts.length} Productos Encontrados
                        </h3>
                        <p className="text-gray-600 text-sm">
                          Estos son los productos que el chatbot conocerá automáticamente:
                        </p>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                        {autoDetectedProducts.map((product, index) => (
                          <div key={product.id || index} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                            <div className="flex justify-between items-start mb-2">
                              <h4 className="font-semibold text-gray-900 text-sm">{product.name}</h4>
                              <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                                ${product.price}
                              </span>
                            </div>
                            {product.description && (
                              <p className="text-gray-600 text-xs mb-2 line-clamp-2">{product.description}</p>
                            )}
                            <div className="flex justify-between items-center text-xs">
                              <span className="text-gray-500">{product.category || 'Sin categoría'}</span>
                              {product.stock && (
                                <span className="text-blue-600">Stock: {product.stock}</span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                      
                      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
                        <div className="flex items-start">
                          <MessageCircle className="w-5 h-5 text-yellow-600 mt-0.5 mr-3" />
                          <div>
                            <p className="text-yellow-800 font-medium text-sm">Información Siempre Actualizada</p>
                            <p className="text-yellow-700 text-sm mt-1">
                              El chatbot consultará tu base de datos en tiempo real, por lo que siempre tendrá los precios y stock más recientes.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <Upload className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">No se encontraron productos</h3>
                      <p className="text-gray-600 mb-4">
                        No tienes productos registrados en tu inventario aún.
                      </p>
                      <button
                        onClick={() => window.open('/dashboard/products', '_blank')}
                        className="inline-flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                      >
                        <Upload className="w-4 h-4 mr-2" />
                        Agregar Productos al Inventario
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div>
                  <p className="text-gray-600 mb-6">
                    Agrega los productos o servicios que ofreces. Esto ayudará al chatbot a responder preguntas específicas.
                  </p>
                  
                  {products.map((product, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4 mb-4">
                  <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Nombre *
                      </label>
                      <input
                        type="text"
                        value={product.name}
                        onChange={(e) => updateProduct(index, 'name', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        placeholder="Ej: Pan de casa"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Precio ($)
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        value={product.price}
                        onChange={(e) => updateProduct(index, 'price', parseFloat(e.target.value) || 0)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        placeholder="0.00"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Categoría
                      </label>
                      <input
                        type="text"
                        value={product.category}
                        onChange={(e) => updateProduct(index, 'category', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        placeholder="Ej: Panes"
                      />
                    </div>
                    
                    <div className="flex items-end">
                      <button
                        onClick={() => removeProduct(index)}
                        className="w-full px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>
                  
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Descripción
                    </label>
                    <textarea
                      value={product.description}
                      onChange={(e) => updateProduct(index, 'description', e.target.value)}
                      rows={2}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="Describe el producto, ingredientes, características especiales..."
                    />
                  </div>
                </div>
              ))}
              
              <button
                onClick={addProduct}
                className="mb-6 px-4 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors"
              >
                + Agregar Producto/Servicio
              </button>
              
                  <div className="flex justify-between mt-8">
                    <button
                      onClick={() => setCurrentStep(1)}
                      className="flex items-center px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                    >
                      <ArrowLeft className="w-5 h-5 mr-2" />
                      Anterior
                    </button>
                    <button
                      onClick={() => setCurrentStep(3)}
                      className="flex items-center px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                    >
                      Siguiente
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </button>
                  </div>
                </div>
              )}
              
              <div className="flex justify-between mt-8">
                <button
                  onClick={() => setCurrentStep(1)}
                  className="flex items-center px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                >
                  <ArrowLeft className="w-5 h-5 mr-2" />
                  Anterior
                </button>
                <button
                  onClick={() => setCurrentStep(3)}
                  className="flex items-center px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                >
                  Siguiente
                  <ArrowRight className="w-5 h-5 ml-2" />
                </button>
              </div>
            </motion.div>
          )}

          {/* Paso 3: Personalización del Chatbot */}
          {currentStep === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-white rounded-xl shadow-lg p-8"
            >
              <h2 className="text-2xl font-bold mb-6 flex items-center">
                <Sparkles className="w-6 h-6 mr-3 text-purple-600" />
                Personalización del Chatbot
              </h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Tono de Comunicación
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {TONE_OPTIONS.map(tone => (
                      <label key={tone.value} className="cursor-pointer">
                        <input
                          type="radio"
                          name="tone"
                          value={tone.value}
                          checked={preferences.tone === tone.value}
                          onChange={(e) => setPreferences({...preferences, tone: e.target.value as any})}
                          className="sr-only"
                        />
                        <div className={`border-2 rounded-lg p-4 transition-colors ${
                          preferences.tone === tone.value 
                            ? 'border-purple-500 bg-purple-50' 
                            : 'border-gray-200 hover:border-gray-300'
                        }`}>
                          <div className="font-semibold text-gray-900 mb-1">{tone.label}</div>
                          <div className="text-sm text-gray-600">{tone.description}</div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Personalidad del Chatbot
                  </label>
                  <textarea
                    value={preferences.personality}
                    onChange={(e) => setPreferences({...preferences, personality: e.target.value})}
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="Ej: Amigable y conocedor, como un empleado experto que conoce todos los productos. Usa un lenguaje familiar pero profesional."
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Instrucciones Especiales
                  </label>
                  <textarea
                    value={preferences.specialInstructions}
                    onChange={(e) => setPreferences({...preferences, specialInstructions: e.target.value})}
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="Ej: Siempre mencionar que trabajamos con ingredientes naturales. Promover nuestras tortas personalizadas cuando sea relevante."
                  />
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                  <div className="flex items-start">
                    <div className="flex items-center h-5">
                      <input
                        id="autoDetectProducts"
                        type="checkbox"
                        checked={preferences.autoDetectProducts}
                        onChange={(e) => setPreferences({...preferences, autoDetectProducts: e.target.checked})}
                        className="w-4 h-4 text-purple-600 bg-gray-100 border-gray-300 rounded focus:ring-purple-500 focus:ring-2"
                      />
                    </div>
                    <div className="ml-3">
                      <label htmlFor="autoDetectProducts" className="text-sm font-medium text-blue-900 cursor-pointer">
                        🤖 Detección Automática de Productos
                      </label>
                      <div className="text-sm text-blue-700 mt-1">
                        <p className="font-medium mb-1">✅ Recomendado para tiendas existentes</p>
                        <p>El chatbot consultará automáticamente tu base de datos de productos (nombres, precios, descripciones, stock) sin necesidad de escribirlos manualmente. Esto garantiza información siempre actualizada.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between mt-8">
                <button
                  onClick={() => setCurrentStep(2)}
                  className="flex items-center px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                >
                  <ArrowLeft className="w-5 h-5 mr-2" />
                  Anterior
                </button>
                <button
                  onClick={handleGenerateChatbot}
                  disabled={isGenerating}
                  className="flex items-center px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 transition-colors"
                >
                  {isGenerating ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Generando...
                    </>
                  ) : (
                    <>
                      <Zap className="w-5 h-5 mr-2" />
                      Generar Chatbot
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          )}

          {/* Paso 4: Vista Previa y Integración */}
          {currentStep === 4 && generatedChatbot && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-white rounded-xl shadow-lg p-8"
            >
              <h2 className="text-2xl font-bold mb-6 flex items-center">
                <Check className="w-6 h-6 mr-3 text-green-600" />
                ¡Chatbot Generado Exitosamente!
              </h2>
              
              <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8">
                <div className="flex items-start">
                  <Star className="w-6 h-6 text-green-600 mt-1 mr-3" />
                  <div>
                    <h3 className="font-semibold text-green-800 mb-2">
                      {generatedChatbot.personality.name}
                    </h3>
                    <p className="text-green-700 mb-4">
                      {generatedChatbot.personality.greeting}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {generatedChatbot.personality.quickActions.map((action, index) => (
                        <span key={index} className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                          {action.text}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold mb-4">Conocimiento del Chatbot</h3>
                  <div className="space-y-4">
                    <div className="border border-gray-200 rounded-lg p-4">
                      <h4 className="font-medium text-gray-900 mb-2">Productos/Servicios</h4>
                      <p className="text-sm text-gray-600">
                        {generatedChatbot.knowledgeBase.products?.length || 0} productos configurados
                      </p>
                    </div>
                    <div className="border border-gray-200 rounded-lg p-4">
                      <h4 className="font-medium text-gray-900 mb-2">Preguntas Frecuentes</h4>
                      <p className="text-sm text-gray-600">
                        {generatedChatbot.knowledgeBase.faqs?.length || 0} FAQs generadas automáticamente
                      </p>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold mb-4">Acciones Disponibles</h3>
                  <div className="space-y-3">
                    <button
                      onClick={() => setShowPreview(true)}
                      className="w-full flex items-center justify-center px-6 py-3 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors"
                    >
                      <Eye className="w-5 h-5 mr-2" />
                      Vista Previa del Chatbot
                    </button>
                    
                    <button
                      className="w-full flex items-center justify-center px-6 py-3 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors"
                    >
                      <Globe className="w-5 h-5 mr-2" />
                      Integrar a mi Sitio Web
                    </button>
                    
                    <button
                      onClick={() => {
                        setCurrentStep(1)
                        setGeneratedChatbot(null)
                      }}
                      className="w-full flex items-center justify-center px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                    >
                      <Bot className="w-5 h-5 mr-2" />
                      Crear Otro Chatbot
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
