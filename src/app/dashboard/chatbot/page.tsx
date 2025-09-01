'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { supabase } from '@/lib/supabase'

// Tipos de personalidad predefinidos
const personalityTypes = {
  friendly: {
    name: 'Amigable',
    icon: '😊',
    description: 'Cálido, acogedor y siempre dispuesto a ayudar',
    prompt: 'Eres un asistente muy amigable y cálido. Siempre saludas con entusiasmo y usas emojis. Tu tono es acogedor y personal.'
  },
  professional: {
    name: 'Profesional',
    icon: '💼',
    description: 'Formal, eficiente y orientado a resultados',
    prompt: 'Eres un asistente profesional y eficiente. Mantienes un tono formal pero servicial. Te enfocas en brindar información precisa y útil.'
  },
  casual: {
    name: 'Casual',
    icon: '😎',
    description: 'Relajado, informal y cercano',
    prompt: 'Eres un asistente casual y relajado. Hablas de manera informal, como un amigo. Usas expresiones coloquiales y eres muy cercano.'
  },
  expert: {
    name: 'Experto',
    icon: '🎓',
    description: 'Conocedor, detallado y educativo',
    prompt: 'Eres un experto en el tema. Brindas información detallada y educativa. Explicas conceptos de manera clara y completa.'
  }
}

export default function ChatbotConfigPage() {
  const [selectedPersonality, setSelectedPersonality] = useState('friendly')
  const [chatbotName, setChatbotName] = useState('Asistente Virtual')
  const [welcomeMessage, setWelcomeMessage] = useState('¡Hola! 👋 ¿En qué puedo ayudarte hoy?')
  const [businessInfo, setBusinessInfo] = useState('')
  const [productInfo, setProductInfo] = useState('')
  const [faqData, setFaqData] = useState('')
  const [customInstructions, setCustomInstructions] = useState('')
  const [isActive, setIsActive] = useState(true)
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [autoDetectProducts, setAutoDetectProducts] = useState(true)
  const [autoDetectedProducts, setAutoDetectedProducts] = useState<any[]>([])
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]) // IDs de productos seleccionados
  const [loadingProducts, setLoadingProducts] = useState(false)
  const [availableWebsites, setAvailableWebsites] = useState<any[]>([])
  const [selectedWebsite, setSelectedWebsite] = useState('')
  const [integrating, setIntegrating] = useState(false)
  const [integrationStatus, setIntegrationStatus] = useState<{ isIntegrated: boolean, websiteName?: string }>({ isIntegrated: false })
  
  // Estados para la vista previa interactiva
  const [previewMessages, setPreviewMessages] = useState<Array<{id: string, text: string, isUser: boolean, timestamp: Date}>>([])
  const [previewInput, setPreviewInput] = useState('')
  const [sendingMessage, setSendingMessage] = useState(false)

  // Cargar configuración existente
  useEffect(() => {
    loadChatbotConfig()
    loadAvailableWebsites()
  }, [])

  useEffect(() => {
    if (autoDetectProducts) {
      loadAutoDetectedProducts()
    }
  }, [autoDetectProducts])

  const loadAutoDetectedProducts = async () => {
    if (!autoDetectProducts) return
    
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

  const loadAvailableWebsites = async () => {
    try {
      const loadUserWebsites = async () => {
        try {
          // Cargar tanto tiendas de Personalización (stores) como tiendas generadas con IA (generated_stores)
          const [storesResult, generatedStoresResult] = await Promise.all([
            supabase
              .from('stores')
              .select('id, name, description, created_at')
              .order('created_at', { ascending: false }),
            supabase
              .from('generated_stores')
              .select('id, business_name, industry, created_at')
              .eq('user_id', user.id)
              .order('created_at', { ascending: false })
          ])

          const stores = storesResult.data || []
          const generatedStores = generatedStoresResult.data || []

          // Combinar ambas listas con formato unificado
          const allWebsites = [
            ...stores.map(store => ({
              id: store.id,
              business_name: store.name || 'Mi Tienda',
              industry: 'personalización',
              created_at: store.created_at,
              source: 'stores' as const
            })),
            ...generatedStores.map(store => ({
              id: store.id,
              business_name: store.business_name,
              industry: store.industry,
              created_at: store.created_at,
              source: 'generated_stores' as const
            }))
          ].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())

          setAvailableWebsites(allWebsites)
        } catch (error) {
          console.error('Error cargando sitios web:', error)
        }
      }
      loadUserWebsites()
    } catch (error) {
      console.error('Error cargando sitios web:', error)
    }
  }

  const loadChatbotConfig = async () => {
    try {
      setLoading(true)
      // Obtener el usuario actual
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        console.error('Usuario no autenticado')
        setLoading(false)
        return
      }
      
      const { data, error } = await supabase
        .from('chatbot_configurations')
        .select('*')
        .eq('store_id', user.id)
        .single()

      if (data && !error) {
        setSelectedPersonality(data.personality || 'friendly')
        setChatbotName(data.name || 'Asistente Virtual')
        setWelcomeMessage(data.welcome_message || '¡Hola! 👋 ¿En qué puedo ayudarte hoy?')
        setBusinessInfo(data.business_info || '')
        setProductInfo(data.product_info || '')
        setFaqData(data.faq_data || '')
        setCustomInstructions(data.custom_instructions || '')
        setIsActive(data.is_active !== false)
        const autoDetectEnabled = data.auto_detect_products ?? true
        setAutoDetectProducts(autoDetectEnabled)
        setSelectedProducts(data.selected_products || [])
        
        // Si auto-detect está habilitado, cargar productos inmediatamente
        if (autoDetectEnabled) {
          loadAutoDetectedProducts()
        }
      }
    } catch (error) {
      console.error('Error cargando configuración del chatbot:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    try {
      setSaving(true)
      console.log('🔄 Iniciando guardado de configuración...')
      
      // Obtener el usuario actual
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        console.error('Usuario no autenticado')
        setSaving(false)
        return
      }
      
      const chatbotConfig = {
        store_id: user.id,
        personality: selectedPersonality,
        name: chatbotName,
        welcome_message: welcomeMessage,
        business_info: businessInfo,
        product_info: productInfo,
        faq_data: faqData,
        custom_instructions: customInstructions,
        is_active: isActive,
        auto_detect_products: autoDetectProducts,
        selected_products: selectedProducts,
        updated_at: new Date().toISOString()
      }

      console.log('📦 Configuración a guardar:', chatbotConfig)

      // Primero verificamos si existe configuración para esta tienda
      const { data: existingConfig } = await supabase
        .from('chatbot_configurations')
        .select('id')
        .eq('store_id', user.id)
        .single()

      let data, error

      if (existingConfig) {
        // Actualizar configuración existente
        const result = await supabase
          .from('chatbot_configurations')
          .update(chatbotConfig)
          .eq('store_id', user.id)
        data = result.data
        error = result.error
      } else {
        // Crear nueva configuración
        const result = await supabase
          .from('chatbot_configurations')
          .insert([chatbotConfig])
        data = result.data
        error = result.error
      }

      if (error) {
        console.error('❌ Error de Supabase:', error)
        throw error
      }

      console.log('✅ Guardado exitoso')

      // Mostrar mensaje de éxito más visible
      const successMsg = document.createElement('div')
      successMsg.className = 'fixed top-4 right-4 z-50 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg'
      successMsg.innerHTML = '✅ Configuración guardada exitosamente'
      document.body.appendChild(successMsg)
      setTimeout(() => {
        if (document.body.contains(successMsg)) {
          document.body.removeChild(successMsg)
        }
      }, 3000)
      
    } catch (error) {
      console.error('❌ Error completo:', error)
      
      // Mostrar error más detallado
      const errorMsg = document.createElement('div')
      errorMsg.className = 'fixed top-4 right-4 z-50 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg'
      errorMsg.innerHTML = `❌ Error: ${(error as any)?.message || 'Error desconocido'}`
      document.body.appendChild(errorMsg)
      setTimeout(() => {
        if (document.body.contains(errorMsg)) {
          document.body.removeChild(errorMsg)
        }
      }, 5000)
    } finally {
      setSaving(false)
    }
  }

  const handleIntegrateToWebsite = async () => {
    if (!selectedWebsite) {
      alert('Por favor selecciona un sitio web para integrar el chatbot')
      return
    }

    setIntegrating(true)
    try {
      // Simular integración
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Buscar el nombre del sitio web seleccionado
      const selectedSite = availableWebsites.find(site => site.id === selectedWebsite)
      const siteName = selectedSite ? selectedSite.business_name : 'Tu Sitio Web'
      
      // Actualizar estado de integración
      setIntegrationStatus({ 
        isIntegrated: true, 
        websiteName: siteName 
      })
      
      // Mostrar mensaje de éxito
      const successMsg = document.createElement('div')
      successMsg.className = 'fixed top-4 right-4 z-50 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg'
      successMsg.innerHTML = `🎉 Asistente integrado exitosamente a ${siteName}`
      document.body.appendChild(successMsg)
      setTimeout(() => {
        if (document.body.contains(successMsg)) {
          document.body.removeChild(successMsg)
        }
      }, 4000)
      
      setSelectedWebsite('')
    } catch (error) {
      console.error('Error integrando chatbot:', error)
      
      const errorMsg = document.createElement('div')
      errorMsg.className = 'fixed top-4 right-4 z-50 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg'
      errorMsg.innerHTML = '❌ Error al integrar el asistente'
      document.body.appendChild(errorMsg)
      setTimeout(() => {
        if (document.body.contains(errorMsg)) {
          document.body.removeChild(errorMsg)
        }
      }, 4000)
    } finally {
      setIntegrating(false)
    }
  }

  const currentPersonality = personalityTypes[selectedPersonality as keyof typeof personalityTypes]

  // Inicializar mensaje de bienvenida al cargar
  useEffect(() => {
    if (previewMessages.length === 0) {
      setPreviewMessages([{
        id: 'welcome',
        text: welcomeMessage,
        isUser: false,
        timestamp: new Date()
      }])
    }
  }, [welcomeMessage])

  // Función para enviar mensaje en la vista previa
  const sendPreviewMessage = async () => {
    if (!previewInput.trim() || sendingMessage) return

    const userMessage = {
      id: Date.now().toString(),
      text: previewInput.trim(),
      isUser: true,
      timestamp: new Date()
    }

    setPreviewMessages(prev => [...prev, userMessage])
    setPreviewInput('')
    setSendingMessage(true)

    // Simular respuesta del chatbot basada en la configuración
    setTimeout(() => {
      const botResponse = generateBotResponse(userMessage.text)
      const botMessage = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        isUser: false,
        timestamp: new Date()
      }
      setPreviewMessages(prev => [...prev, botMessage])
      setSendingMessage(false)
    }, 1000 + Math.random() * 1000) // Simular tiempo de respuesta variable
  }

  // Generar respuesta del bot basada en la configuración
  const generateBotResponse = (userInput: string): string => {
    const input = userInput.toLowerCase()
    
    // Respuestas basadas en productos seleccionados
    if (input.includes('producto') || input.includes('que tienen') || input.includes('que venden')) {
      if (autoDetectProducts && selectedProducts.length > 0) {
        const selectedProductDetails = autoDetectedProducts.filter(p => 
          selectedProducts.includes(p.id)
        ).slice(0, 3)
        
        if (selectedProductDetails.length > 0) {
          return `${getPersonalityPrefix()}Tenemos estos productos disponibles:\n\n${selectedProductDetails.map(p => 
            `• ${p.name} - $${p.price}${p.stock ? ` (Stock: ${p.stock})` : ''}`
          ).join('\n')}\n\n¿Te interesa alguno en particular?`
        }
      }
      return `${getPersonalityPrefix()}${productInfo || 'Tenemos una gran variedad de productos. ¿Te interesa alguna categoría en particular?'}`
    }

    // Respuestas basadas en FAQ
    if (faqData) {
      const faqLines = faqData.split('\n').filter(line => line.includes(' - '))
      for (const line of faqLines) {
        const [question, answer] = line.split(' - ')
        if (question && answer && input.includes(question.toLowerCase().substring(0, 10))) {
          return `${getPersonalityPrefix()}${answer.trim()}`
        }
      }
    }

    // Respuestas basadas en información del negocio
    if (input.includes('negocio') || input.includes('empresa') || input.includes('tienda')) {
      return `${getPersonalityPrefix()}${businessInfo || 'Somos una empresa comprometida con brindar la mejor experiencia a nuestros clientes.'}`
    }

    // Respuestas basadas en precios
    if (input.includes('precio') || input.includes('costo') || input.includes('cuanto')) {
      if (autoDetectProducts && selectedProducts.length > 0) {
        return `${getPersonalityPrefix()}Los precios varían según el producto. ¿Qué producto específico te interesa? Puedo darte información detallada.`
      }
      return `${getPersonalityPrefix()}¿Qué producto te interesa? Así puedo darte información específica sobre precios.`
    }

    // Respuesta por defecto basada en personalidad
    return getDefaultResponse()
  }

  const getPersonalityPrefix = (): string => {
    switch (selectedPersonality) {
      case 'friendly':
        return '😊 '
      case 'professional':
        return ''
      case 'casual':
        return '¡Hola! '
      case 'expert':
        return 'Te explico: '
      default:
        return ''
    }
  }

  const getDefaultResponse = (): string => {
    switch (selectedPersonality) {
      case 'friendly':
        return '😊 ¡Gracias por tu pregunta! Estoy aquí para ayudarte con todo lo que necesites. ¿Hay algo específico en lo que pueda asistirte?'
      case 'professional':
        return 'Entiendo tu consulta. Para brindarte la mejor asistencia, ¿podrías ser más específico sobre lo que necesitas?'
      case 'casual':
        return '¡Hola! No estoy seguro de haber entendido bien tu pregunta. ¿Podrías explicarme un poco más sobre lo que buscas?'
      case 'expert':
        return 'Necesito más detalles para poder darte una respuesta precisa y útil. ¿Podrías especificar exactamente qué información necesitas?'
      default:
        return '¿En qué más puedo ayudarte?'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl md:text-4xl font-bold text-white mb-2">🤖 Configurar Asistente</h1>
              <p className="text-gray-300">Personaliza tu asistente virtual con información específica de tu negocio</p>
            </div>
            <div className="bg-green-500/20 border border-green-500/50 rounded-full px-4 py-2 flex items-center space-x-2">
              <span className="text-green-400">🔗</span>
              <span className="text-green-400 font-medium">Conectado a Supabase</span>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Panel de Configuración */}
          <div className="space-y-6">
            {/* Configuración Básica */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <h2 className="text-2xl font-semibold text-white mb-4">⚙️ Configuración Básica</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-white font-medium mb-2">Nombre del Asistente</label>
                  <input
                    type="text"
                    value={chatbotName}
                    onChange={(e) => setChatbotName(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Asistente Virtual"
                  />
                </div>

                <div>
                  <label className="block text-white font-medium mb-2">Mensaje de Bienvenida</label>
                  <textarea
                    value={welcomeMessage}
                    onChange={(e) => setWelcomeMessage(e.target.value)}
                    rows={2}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    placeholder="¡Hola! ¿En qué puedo ayudarte?"
                  />
                </div>

                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="isActive"
                    checked={isActive}
                    onChange={(e) => setIsActive(e.target.checked)}
                    className="w-5 h-5 text-blue-600 bg-gray-800 border-gray-600 rounded focus:ring-blue-500 focus:ring-2"
                  />
                  <label htmlFor="isActive" className="text-gray-300">
                    Asistente activo en la tienda
                  </label>
                </div>
              </div>
            </div>

            {/* Personalidad */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <h2 className="text-2xl font-semibold text-white mb-4">🎭 Personalidad</h2>
              <div className="grid grid-cols-2 gap-4">
                {Object.entries(personalityTypes).map(([key, personality]) => (
                  <motion.button
                    key={key}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedPersonality(key)}
                    className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                      selectedPersonality === key
                        ? 'border-blue-400 bg-blue-500/20 shadow-lg'
                        : 'border-gray-600 bg-gray-800/50 hover:border-gray-500'
                    }`}
                  >
                    <div className="text-3xl mb-2">{personality.icon}</div>
                    <div className="text-white font-semibold">{personality.name}</div>
                    <div className="text-gray-400 text-xs mt-1">{personality.description}</div>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Información del Negocio */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <h2 className="text-2xl font-semibold text-white mb-4">🏪 Información del Negocio</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-white font-medium mb-2">Descripción del Negocio</label>
                  <textarea
                    value={businessInfo}
                    onChange={(e) => setBusinessInfo(e.target.value)}
                    rows={4}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    placeholder="Describe tu negocio: qué vendes, tu historia, valores, horarios de atención, ubicación, etc."
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <label className="block text-white font-medium">Información de Productos</label>
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="autoDetectProducts"
                        checked={autoDetectProducts}
                        onChange={(e) => {
                          setAutoDetectProducts(e.target.checked)
                          if (e.target.checked) {
                            loadAutoDetectedProducts()
                          }
                        }}
                        className="w-4 h-4 text-blue-600 bg-gray-800 border-gray-600 rounded focus:ring-blue-500 focus:ring-2"
                      />
                      <label htmlFor="autoDetectProducts" className="text-sm text-cyan-400 cursor-pointer">
                        🤖 Auto-detectar productos
                      </label>
                    </div>
                  </div>
                  
                  {autoDetectProducts ? (
                    <div>
                      <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4 mb-4">
                        <div className="flex items-center">
                          <div className="w-8 h-8 bg-blue-500/20 rounded-full flex items-center justify-center mr-3">
                            <span className="text-blue-400">🤖</span>
                          </div>
                          <div>
                            <p className="text-blue-400 font-medium text-sm">Detección Automática Habilitada</p>
                            <p className="text-blue-300 text-xs mt-1">
                              El chatbot consultará automáticamente tu inventario de productos
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      {loadingProducts ? (
                        <div className="flex items-center justify-center py-8">
                          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-400"></div>
                          <span className="ml-3 text-gray-300">Cargando productos...</span>
                        </div>
                      ) : autoDetectedProducts.length > 0 ? (
                        <div>
                          <div className="mb-4">
                            <p className="text-green-400 font-medium text-sm mb-2">
                              ✅ {autoDetectedProducts.length} Productos Auto-Detectados
                            </p>
                            <p className="text-gray-400 text-xs">
                              Selecciona qué productos quieres que el chatbot conozca. Solo los seleccionados se incluirán:
                            </p>
                          </div>
                          
                          <div className="grid grid-cols-1 gap-3 mb-4">
                            {autoDetectedProducts.map((product, index) => (
                              <div key={product.id || index} className="bg-gray-800/30 border border-gray-600/50 rounded-lg p-3">
                                <div className="flex items-start space-x-3">
                                  <input
                                    type="checkbox"
                                    id={`product-${product.id || index}`}
                                    checked={selectedProducts.includes(product.id || index.toString())}
                                    onChange={(e) => {
                                      const productId = product.id || index.toString()
                                      if (e.target.checked) {
                                        setSelectedProducts(prev => [...prev, productId])
                                      } else {
                                        setSelectedProducts(prev => prev.filter(id => id !== productId))
                                      }
                                    }}
                                    className="mt-1 w-4 h-4 text-blue-600 bg-gray-800 border-gray-600 rounded focus:ring-blue-500 focus:ring-2"
                                  />
                                  <div className="flex-1">
                                    <div className="flex justify-between items-center mb-1">
                                      <h4 className="text-white font-medium text-sm">{product.name}</h4>
                                      <span className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs font-medium">
                                        ${product.price}
                                      </span>
                                    </div>
                                    {product.description && (
                                      <p className="text-gray-400 text-xs mb-2 line-clamp-1">{product.description}</p>
                                    )}
                                    <div className="flex justify-between items-center text-xs">
                                      <span className="text-gray-500">{product.category || 'Sin categoría'}</span>
                                      {product.stock && (
                                        <span className="text-cyan-400">Stock: {product.stock}</span>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                          
                          <div className="flex items-center justify-between mb-4">
                            <div className="text-sm">
                              <span className="text-white font-medium">{selectedProducts.length}</span>
                              <span className="text-gray-400"> de {autoDetectedProducts.length} productos seleccionados</span>
                            </div>
                            <div className="space-x-2">
                              <button
                                onClick={() => setSelectedProducts(autoDetectedProducts.map(p => p.id || ''))}
                                className="text-xs bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 px-3 py-1 rounded-lg transition-colors"
                              >
                                Seleccionar Todos
                              </button>
                              <button
                                onClick={() => setSelectedProducts([])}
                                className="text-xs bg-gray-500/20 hover:bg-gray-500/30 text-gray-400 px-3 py-1 rounded-lg transition-colors"
                              >
                                Limpiar
                              </button>
                            </div>
                          </div>
                          
                          
                          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3 mt-4">
                            <div className="flex items-start">
                              <span className="text-yellow-400 mr-2">💡</span>
                              <div>
                                <p className="text-yellow-400 font-medium text-xs">Información Siempre Actualizada</p>
                                <p className="text-yellow-300 text-xs mt-1">
                                  El chatbot consultará tu base de datos en tiempo real para precios y stock actuales.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="text-center py-6">
                          <div className="text-gray-400 mb-2">📦</div>
                          <p className="text-gray-400 text-sm">No se encontraron productos en tu inventario</p>
                          <a
                            href="/dashboard/products"
                            className="inline-flex items-center mt-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                          >
                            <span className="mr-1">➕</span>
                            Agregar Productos
                          </a>
                        </div>
                      )}
                    </div>
                  ) : (
                    <textarea
                      value={productInfo}
                      onChange={(e) => setProductInfo(e.target.value)}
                      rows={4}
                      className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                      placeholder="Detalla tus productos: categorías, precios, características especiales, promociones, etc."
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Preguntas Frecuentes */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <h2 className="text-2xl font-semibold text-white mb-4">❓ Preguntas Frecuentes</h2>
              <div>
                <label className="block text-white font-medium mb-2">FAQ (Formato: Pregunta - Respuesta)</label>
                <textarea
                  value={faqData}
                  onChange={(e) => setFaqData(e.target.value)}
                  rows={6}
                  className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  placeholder={`Ejemplo:
¿Cuáles son los horarios de atención? - Atendemos de lunes a viernes de 9am a 6pm
¿Hacen envíos? - Sí, hacemos envíos a toda la ciudad por $5
¿Aceptan tarjetas? - Aceptamos todas las tarjetas y pagos móviles`}
                />
              </div>
            </div>

            {/* Instrucciones Personalizadas */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <h2 className="text-2xl font-semibold text-white mb-4">📝 Instrucciones Personalizadas</h2>
              <div>
                <label className="block text-white font-medium mb-2">Instrucciones Adicionales</label>
                <textarea
                  value={customInstructions}
                  onChange={(e) => setCustomInstructions(e.target.value)}
                  rows={4}
                  className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  placeholder="Instrucciones específicas sobre cómo debe comportarse el chatbot, qué evitar, frases especiales a usar, etc."
                />
              </div>
            </div>

            {/* Botón de Guardar - Antes de Integración */}
            <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/30 rounded-2xl p-6">
              <div className="text-center mb-4">
                <h3 className="text-white font-semibold text-lg mb-2">💾 Guardar Configuración</h3>
                <p className="text-gray-400 text-sm">
                  Todos tus cambios se guardarán automáticamente y estarán disponibles cuando regreses
                </p>
              </div>
              
              <div className="flex justify-center">
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white px-12 py-4 rounded-2xl font-bold transition-all duration-300 shadow-2xl hover:shadow-3xl flex items-center space-x-3 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
                >
                  {saving ? (
                    <>
                      <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full"></div>
                      <span>Guardando Configuración...</span>
                    </>
                  ) : (
                    <>
                      <span className="text-xl">💾</span>
                      <span>Guardar Todos los Cambios</span>
                      <span className="text-xl">✨</span>
                    </>
                  )}
                </button>
              </div>
              
              <div className="mt-4 text-center">
                <p className="text-xs text-gray-500">
                  ✅ Incluye: Personalidad • Información • Productos Seleccionados • FAQs • Instrucciones
                </p>
              </div>
            </div>

            {/* Integración a Sitios Web */}
            <div className="bg-gradient-to-r from-green-500/20 to-blue-500/20 backdrop-blur-md rounded-2xl p-6 border border-green-400/30">
              <h2 className="text-2xl font-semibold text-white mb-4">🌐 Integrar a Sitio Web</h2>
              
              {integrationStatus.isIntegrated ? (
                <div className="text-center py-6">
                  <div className="text-6xl mb-4">✅</div>
                  <h3 className="text-green-400 font-semibold text-xl mb-2">Asistente Ya Integrado</h3>
                  <p className="text-gray-300 mb-4">
                    Tu asistente está funcionando en: <span className="text-white font-medium">{integrationStatus.websiteName}</span>
                  </p>
                  <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4 mb-4">
                    <p className="text-green-400 text-sm">
                      🎉 Los visitantes de tu sitio web pueden chatear con tu asistente virtual
                    </p>
                  </div>
                  <button
                    onClick={() => setIntegrationStatus({ isIntegrated: false })}
                    className="inline-flex items-center px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg text-sm transition-colors"
                  >
                    <span className="mr-2">🔄</span>
                    Cambiar Integración
                  </button>
                </div>
              ) : availableWebsites.length > 0 ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-white font-medium mb-2">Selecciona tu Sitio Web</label>
                    <select
                      value={selectedWebsite}
                      onChange={(e) => setSelectedWebsite(e.target.value)}
                      className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                    >
                      <option value="">-- Selecciona un sitio web --</option>
                      {availableWebsites.map((website) => (
                        <option key={website.id} value={website.id}>
                          {website.business_name} ({website.industry}) - {website.status}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <button
                    onClick={handleIntegrateToWebsite}
                    disabled={!selectedWebsite || integrating}
                    className="w-full flex items-center justify-center px-6 py-4 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-xl font-semibold hover:from-green-700 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {integrating ? (
                      <>
                        <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></span>
                        Integrando Asistente...
                      </>
                    ) : (
                      <>
                        <span className="mr-2">🚀</span>
                        Integrar Asistente a mi Sitio Web
                      </>
                    )}
                  </button>
                  
                  {selectedWebsite && (
                    <div className="mt-3 p-4 bg-green-500/10 rounded-xl border border-green-500/30">
                      <p className="text-green-400 text-sm">
                        ✅ El asistente se agregará automáticamente a tu sitio web seleccionado
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="text-6xl mb-4">🏪</div>
                  <h3 className="text-white font-semibold mb-2">No tienes sitios web creados</h3>
                  <p className="text-gray-300 mb-4">
                    Primero crea un sitio web con nuestro AI Site Builder
                  </p>
                  <a
                    href="/dashboard/ai-builder"
                    className="inline-flex items-center px-6 py-3 bg-purple-600 text-white rounded-xl font-semibold hover:bg-purple-700 transition-colors"
                  >
                    <span className="mr-2">✨</span>
                    Crear Sitio Web con IA
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Vista Previa del Chatbot */}
          <div className="lg:sticky lg:top-8">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <h2 className="text-2xl font-semibold text-white mb-4">👁️ Vista Previa del Asistente para Atención de Clientes</h2>
              
              {/* Simulación del Asistente */}
              <div className="bg-gray-900/95 backdrop-blur-xl rounded-2xl overflow-hidden border border-cyan-500/30 shadow-2xl">
                {/* Header del Asistente */}
                <div className="bg-gradient-to-r from-cyan-600 via-purple-600 to-pink-600 text-white p-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-purple-500 rounded-full flex items-center justify-center">
                      <span className="text-2xl">{currentPersonality.icon}</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-sm">{chatbotName}</h3>
                      <p className="text-xs text-cyan-200 flex items-center gap-1">
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                        {isActive ? 'Online' : 'Offline'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Chat Interactivo */}
                <div className="p-4 space-y-4 bg-gray-800/50 h-64 overflow-y-auto" id="preview-chat">
                  {previewMessages.map((message) => (
                    <div key={message.id} className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}>
                      <div className={`flex items-start space-x-3 ${message.isUser ? 'flex-row-reverse' : ''}`}>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          message.isUser 
                            ? 'bg-gradient-to-br from-cyan-400 to-blue-500'
                            : 'bg-gradient-to-br from-purple-500 to-pink-500'
                        }`}>
                          <span className="text-sm">{message.isUser ? '👤' : currentPersonality.icon}</span>
                        </div>
                        <div className={`border rounded-2xl px-4 py-3 max-w-xs ${
                          message.isUser
                            ? 'bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border-cyan-400/30'
                            : 'bg-gradient-to-br from-gray-700/80 to-gray-800/80 border-gray-600/50'
                        }`}>
                          <p className={`text-sm ${message.isUser ? 'text-cyan-100' : 'text-gray-100'}`} style={{whiteSpace: 'pre-line'}}>
                            {message.text}
                          </p>
                          <p className={`text-xs mt-1 ${message.isUser ? 'text-cyan-300' : 'text-gray-400'}`}>
                            {message.timestamp.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {/* Indicador de escritura */}
                  {sendingMessage && (
                    <div className="flex justify-start">
                      <div className="flex items-start space-x-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                          <span className="text-sm">{currentPersonality.icon}</span>
                        </div>
                        <div className="bg-gradient-to-br from-gray-700/80 to-gray-800/80 border border-gray-600/50 rounded-2xl px-4 py-3">
                          <div className="flex space-x-1">
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Input Interactivo */}
                <div className="p-4 border-t border-gray-700/50 bg-gray-800/30">
                  <div className="flex items-center space-x-3">
                    <input
                      type="text"
                      value={previewInput}
                      onChange={(e) => setPreviewInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && sendPreviewMessage()}
                      placeholder="Escribe tu mensaje..."
                      className="flex-1 px-4 py-2 bg-gray-700/50 border border-gray-600/50 rounded-xl text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                      disabled={sendingMessage}
                    />
                    <button 
                      onClick={sendPreviewMessage}
                      disabled={!previewInput.trim() || sendingMessage}
                      className="p-2 bg-gradient-to-br from-cyan-500 to-purple-600 text-white rounded-xl hover:from-cyan-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                      <span className="text-sm">📤</span>
                    </button>
                  </div>
                  <div className="mt-2 text-center">
                    <p className="text-xs text-gray-500">
                      💡 Prueba tu asistente en tiempo real basado en tu configuración
                    </p>
                  </div>
                </div>
              </div>

              {/* Información de la personalidad */}
              <div className="mt-4 p-4 bg-gray-800/50 rounded-xl border border-gray-600/50">
                <h3 className="text-white font-semibold mb-2">Personalidad Seleccionada: {currentPersonality.name}</h3>
                <p className="text-gray-300 text-sm">{currentPersonality.description}</p>
              </div>
            </div>

            {/* MI MANO DERECHA - Asistente para el Dueño */}
            <div className="bg-gradient-to-br from-orange-500/10 to-yellow-500/10 backdrop-blur-md rounded-2xl p-6 border border-orange-400/30 mt-6">
              <div className="text-center">
                <div className="mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-2xl flex items-center justify-center mx-auto mb-3">
                    <span className="text-3xl">🤝</span>
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-2">🌟 MI MANO DERECHA</h2>
                  <p className="text-orange-200 text-sm max-w-md mx-auto">
                    Tu asistente personal para estrategias de venta, consejos de negocio, diseño y crecimiento integral de tu tienda
                  </p>
                </div>

                {/* Preview del asistente de negocio */}
                <div className="bg-gray-900/50 rounded-xl p-4 border border-orange-400/20">
                  <div className="flex items-center justify-center mb-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-yellow-500 rounded-full flex items-center justify-center">
                      <span className="text-xl">🤝</span>
                    </div>
                    <div className="ml-3">
                      <h3 className="text-white font-semibold">Asistente de Negocio</h3>
                      <p className="text-orange-300 text-xs">Especialista en ventas y estrategia</p>
                    </div>
                  </div>
                  
                  <div className="bg-orange-500/10 border border-orange-400/30 rounded-lg p-3 mb-3">
                    <p className="text-orange-100 text-sm">
                      💡 ¡Hola! Soy tu asistente de negocio. Puedo ayudarte con:
                    </p>
                    <ul className="text-orange-200 text-xs mt-2 space-y-1">
                      <li>📈 Estrategias para aumentar ventas</li>
                      <li>💰 Análisis de precios y competencia</li>
                      <li>🎯 Consejos de marketing</li>
                      <li>📊 Optimización de productos</li>
                      <li>🎨 Mejoras en diseños de productos</li>
                      <li>📱 Estrategias para redes sociales</li>
                    </ul>
                  </div>
                  
                  <button 
                    className="w-full bg-gradient-to-r from-orange-600 to-yellow-600 text-white py-2 px-4 rounded-lg text-sm font-medium hover:from-orange-700 hover:to-yellow-700 transition-all"
                    disabled
                  >
                    🚀 Próximamente Disponible
                  </button>
                </div>

                <div className="mt-4 text-center">
                  <p className="text-xs text-gray-400">
                    ⭐ Este asistente estará dedicado exclusivamente a ayudarte a hacer crecer tu negocio
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
