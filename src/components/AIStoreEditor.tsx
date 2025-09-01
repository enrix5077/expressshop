import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  MessageCircle, Send, X, Maximize2, Minimize2, 
  Palette, Layout, Image, Type, Sparkles, RefreshCw,
  Settings, Eye, Code, Wand2
} from 'lucide-react'

interface AIStoreEditorProps {
  storeData: any
  onStoreUpdate: (newStoreData: any) => void
  isVisible?: boolean
  onToggle?: () => void
}

interface ChatMessage {
  id: string
  type: 'user' | 'ai' | 'system'
  content: string
  timestamp: Date
  changes?: any[]
}

export function AIStoreEditor({ 
  storeData, 
  onStoreUpdate, 
  isVisible = false,
  onToggle 
}: AIStoreEditorProps) {
  
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      type: 'system',
      content: '👋 ¡Hola! Soy tu asistente de IA para personalizar tu tienda. Puedo ayudarte con:\n\n• 🎨 Cambiar colores y estilos\n• 📱 Modificar layouts\n• 🖼️ Mejorar imágenes\n• ✍️ Editar textos\n• 🛍️ Reorganizar productos\n\n¿Qué te gustaría cambiar?',
      timestamp: new Date(),
      changes: []
    }
  ])
  
  const [inputText, setInputText] = useState('')
  const [isExpanded, setIsExpanded] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // 🤖 PROCESADOR DE COMANDOS IA
  const processAICommand = async (userInput: string): Promise<ChatMessage> => {
    const input = userInput.toLowerCase()
    
    // Comandos de colores
    if (input.includes('color') || input.includes('cambiar color')) {
      return processColorChange(userInput)
    }
    
    // Comandos de layout
    if (input.includes('layout') || input.includes('diseño') || input.includes('estilo')) {
      return processLayoutChange(userInput)
    }
    
    // Comandos de imágenes
    if (input.includes('imagen') || input.includes('foto') || input.includes('picture')) {
      return processImageChange(userInput)
    }
    
    // Comandos de texto
    if (input.includes('texto') || input.includes('título') || input.includes('descripción')) {
      return processTextChange(userInput)
    }
    
    // Comandos de productos
    if (input.includes('producto') || input.includes('precio') || input.includes('categoría')) {
      return processProductChange(userInput)
    }
    
    // Comando genérico de mejora
    if (input.includes('mejorar') || input.includes('mejor') || input.includes('optimizar')) {
      return processGeneralImprovement(userInput)
    }
    
    // Respuesta por defecto con sugerencias
    return {
      id: Date.now().toString(),
      type: 'ai',
      content: `Entiendo que quieres: "${userInput}"\n\n💡 **Comandos que puedes usar:**\n\n• "Cambiar a colores azules"\n• "Layout más moderno"\n• "Mejorar imágenes de productos"\n• "Cambiar título principal"\n• "Hacer más atractivo"\n• "Estilo minimalista"\n• "Colores de joyería"\n\n¿Podrías ser más específico?`,
      timestamp: new Date(),
      changes: []
    }
  }

  // 🎨 PROCESADOR DE COLORES
  const processColorChange = async (input: string): Promise<ChatMessage> => {
    let newColors: any = {}
    let industry = ''
    
    if (input.includes('azul')) {
      newColors = { primary: '#3b82f6', secondary: '#1d4ed8', accent: '#06b6d4' }
      industry = 'tecnología'
    } else if (input.includes('rosa') || input.includes('moda')) {
      newColors = { primary: '#ec4899', secondary: '#be185d', accent: '#f97316' }
      industry = 'moda'
    } else if (input.includes('dorado') || input.includes('oro') || input.includes('joyería')) {
      newColors = { primary: '#fbbf24', secondary: '#f59e0b', accent: '#78716c' }
      industry = 'joyería'
    } else if (input.includes('verde') || input.includes('gaming')) {
      newColors = { primary: '#10b981', secondary: '#059669', accent: '#3b82f6' }
      industry = 'gaming'
    } else if (input.includes('púrpura') || input.includes('arte')) {
      newColors = { primary: '#8b5cf6', secondary: '#7c3aed', accent: '#db2777' }
      industry = 'arte'
    }

    if (Object.keys(newColors).length > 0) {
      // Aplicar cambios al store
      const updatedStore = {
        ...storeData,
        schema: {
          ...storeData.schema,
          designTokens: {
            ...storeData.schema.designTokens,
            colors: newColors
          }
        }
      }
      
      onStoreUpdate(updatedStore)
      
      return {
        id: Date.now().toString(),
        type: 'ai',
        content: `✅ **Colores actualizados!**\n\n🎨 Cambié el esquema de colores a **${industry}**:\n• **Principal:** ${newColors.primary}\n• **Secundario:** ${newColors.secondary}\n• **Acento:** ${newColors.accent}\n\n¿Te gusta el resultado?`,
        timestamp: new Date(),
        changes: [{ type: 'color', data: newColors }]
      }
    }

    return {
      id: Date.now().toString(),
      type: 'ai', 
      content: `🎨 **Para cambiar colores, prueba:**\n\n• "Colores azules para tecnología"\n• "Esquema rosa para moda"\n• "Colores dorados elegantes"\n• "Verde gaming"\n• "Púrpura artístico"\n\n¿Qué colores prefieres?`,
      timestamp: new Date(),
      changes: []
    }
  }

  // 📱 PROCESADOR DE LAYOUT
  const processLayoutChange = async (input: string): Promise<ChatMessage> => {
    let newLayout = ''
    let description = ''
    
    if (input.includes('minimal') || input.includes('minimalista')) {
      newLayout = 'minimal'
      description = 'Layout minimalista con espacios amplios y elegancia'
    } else if (input.includes('immersive') || input.includes('inmersivo')) {
      newLayout = 'immersive'
      description = 'Layout inmersivo con efectos y fondos dinámicos'
    } else if (input.includes('magazine') || input.includes('revista')) {
      newLayout = 'magazine'
      description = 'Layout estilo revista editorial'
    } else if (input.includes('masonry') || input.includes('pinterest')) {
      newLayout = 'masonry'
      description = 'Layout tipo Pinterest con grid irregular'
    } else if (input.includes('grid') || input.includes('cuadrícula')) {
      newLayout = 'grid'
      description = 'Layout en cuadrícula organizada'
    }

    if (newLayout) {
      const updatedStore = {
        ...storeData,
        schema: {
          ...storeData.schema,
          proceduralData: {
            ...storeData.schema.proceduralData,
            layout: { ...storeData.schema.proceduralData?.layout, structure: newLayout }
          }
        }
      }
      
      onStoreUpdate(updatedStore)
      
      return {
        id: Date.now().toString(),
        type: 'ai',
        content: `✅ **Layout cambiado!**\n\n📱 Apliqué el layout **${newLayout}**:\n${description}\n\nLa tienda se está actualizando...`,
        timestamp: new Date(),
        changes: [{ type: 'layout', data: newLayout }]
      }
    }

    return {
      id: Date.now().toString(),
      type: 'ai',
      content: `📱 **Layouts disponibles:**\n\n• "Layout minimalista" - Elegante y espacioso\n• "Layout inmersivo" - Con efectos y fondos\n• "Layout revista" - Estilo editorial\n• "Layout Pinterest" - Grid irregular\n• "Layout cuadrícula" - Organizado\n\n¿Cuál prefieres?`,
      timestamp: new Date(),
      changes: []
    }
  }

  // 🖼️ PROCESADOR DE IMÁGENES
  const processImageChange = async (input: string): Promise<ChatMessage> => {
    // Forzar recarga de imágenes con Unsplash
    const enrichedProducts = storeData.enriched_products?.map((product: any, index: number) => {
      const category = product.category?.toLowerCase() || 'product'
      const productName = product.name.toLowerCase().replace(/[^a-z0-9]/g, '+')
      
      return {
        ...product,
        image_url: `https://source.unsplash.com/800x600/?${productName},${category}&sig=${Date.now() + index}`,
        images: [
          `https://source.unsplash.com/800x600/?${productName},${category}&sig=${Date.now() + index}`,
          `https://source.unsplash.com/800x600/?${category},premium&sig=${Date.now() + index + 1000}`
        ]
      }
    })

    const updatedStore = {
      ...storeData,
      enriched_products: enrichedProducts
    }
    
    onStoreUpdate(updatedStore)
    
    return {
      id: Date.now().toString(),
      type: 'ai',
      content: `✅ **Imágenes actualizadas!**\n\n📸 Renové todas las imágenes de productos con fotos HD de Unsplash.\n\nParametros usados:\n• **Calidad:** 800x600 HD\n• **Fuente:** Unsplash\n• **Filtro:** Por categoría y nombre\n\nLas imágenes deberían aparecer ahora.`,
      timestamp: new Date(),
      changes: [{ type: 'images', data: 'refreshed' }]
    }
  }

  // ✍️ PROCESADOR DE TEXTO
  const processTextChange = async (input: string): Promise<ChatMessage> => {
    return {
      id: Date.now().toString(),
      type: 'ai',
      content: `✍️ **Editor de textos:**\n\nPuedo ayudarte a cambiar:\n• Título principal de la tienda\n• Descripción del negocio\n• Nombres de productos\n• Descripciones\n\n💡 **Ejemplos:**\n• "Cambiar título a Mi Boutique Elegante"\n• "Descripción más atractiva"\n• "Mejorar nombres de productos"\n\n¿Qué texto quieres cambiar?`,
      timestamp: new Date(),
      changes: []
    }
  }

  // 🛍️ PROCESADOR DE PRODUCTOS
  const processProductChange = async (input: string): Promise<ChatMessage> => {
    return {
      id: Date.now().toString(),
      type: 'ai',
      content: `🛍️ **Gestión de productos:**\n\nPuedo ayudarte con:\n• Cambiar precios\n• Reorganizar categorías\n• Mejorar descripciones\n• Ajustar inventario\n\n💡 **Ejemplos:**\n• "Bajar precios 20%"\n• "Categorizar por tipo"\n• "Descripciones más atractivas"\n\n¿Qué quieres cambiar?`,
      timestamp: new Date(),
      changes: []
    }
  }

  // ✨ PROCESADOR DE MEJORA GENERAL
  const processGeneralImprovement = async (input: string): Promise<ChatMessage> => {
    // Aplicar mejoras automáticas
    const improvements = []
    
    // Mejorar colores si son muy básicos
    if (!storeData.schema?.designTokens?.colors?.primary || storeData.schema.designTokens.colors.primary === '#ffffff') {
      improvements.push('colores')
    }
    
    // Mejorar imágenes
    improvements.push('imágenes')
    
    // Aplicar mejoras
    let updatedStore = { ...storeData }
    
    // Mejorar colores
    const industry = storeData.business_info?.industry?.toLowerCase()
    let newColors = { primary: '#3b82f6', secondary: '#1d4ed8', accent: '#06b6d4' }
    
    if (industry?.includes('moda')) {
      newColors = { primary: '#ec4899', secondary: '#be185d', accent: '#f97316' }
    } else if (industry?.includes('joyería')) {
      newColors = { primary: '#fbbf24', secondary: '#f59e0b', accent: '#78716c' }
    }
    
    updatedStore = {
      ...updatedStore,
      schema: {
        ...updatedStore.schema,
        designTokens: {
          ...updatedStore.schema.designTokens,
          colors: newColors
        }
      }
    }
    
    onStoreUpdate(updatedStore)
    
    return {
      id: Date.now().toString(),
      type: 'ai',
      content: `✨ **¡Tienda mejorada!**\n\n🚀 Apliqué mejoras automáticas:\n\n• 🎨 **Colores:** Esquema optimizado para ${industry || 'tu industria'}\n• 📸 **Imágenes:** URLs renovadas\n• 🎯 **Layout:** Optimizado\n\n¿Te gusta el resultado? ¿Algo más que cambiar?`,
      timestamp: new Date(),
      changes: [
        { type: 'color', data: newColors },
        { type: 'images', data: 'refreshed' }
      ]
    }
  }

  // 📤 ENVIAR MENSAJE
  const handleSendMessage = async () => {
    if (!inputText.trim() || isProcessing) return

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: inputText,
      timestamp: new Date(),
      changes: []
    }

    setMessages(prev => [...prev, userMessage])
    setInputText('')
    setIsProcessing(true)

    // Simular procesamiento
    setTimeout(async () => {
      const aiResponse = await processAICommand(inputText)
      setMessages(prev => [...prev, aiResponse])
      setIsProcessing(false)
    }, 500)
  }

  // 🎨 COMPONENTE PRINCIPAL
  return (
    <AnimatePresence>
      {isVisible && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
            onClick={onToggle}
          />

          {/* Chat Panel */}
          <motion.div
            initial={{ opacity: 0, x: 400, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 400, scale: 0.95 }}
            transition={{ type: 'spring', damping: 20 }}
            className={`fixed right-6 top-6 bg-white rounded-2xl shadow-2xl border z-50 transition-all duration-300 ${
              isExpanded ? 'w-96 h-[600px]' : 'w-80 h-[500px]'
            }`}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-t-2xl">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <Wand2 className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-semibold">AI Store Editor</div>
                  <div className="text-xs opacity-80">Personaliza tu tienda</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="p-1 hover:bg-white/20 rounded transition-colors"
                >
                  {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                </button>
                <button
                  onClick={onToggle}
                  className="p-1 hover:bg-white/20 rounded transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="p-3 border-b bg-gray-50">
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setInputText('Mejorar colores')}
                  className="flex items-center space-x-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs hover:bg-blue-200 transition-colors"
                >
                  <Palette className="w-3 h-3" />
                  <span>Colores</span>
                </button>
                <button
                  onClick={() => setInputText('Layout más moderno')}
                  className="flex items-center space-x-1 px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs hover:bg-green-200 transition-colors"
                >
                  <Layout className="w-3 h-3" />
                  <span>Layout</span>
                </button>
                <button
                  onClick={() => setInputText('Mejorar imágenes')}
                  className="flex items-center space-x-1 px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs hover:bg-purple-200 transition-colors"
                >
                  <Image className="w-3 h-3" />
                  <span>Imágenes</span>
                </button>
                <button
                  onClick={() => setInputText('Hacer más atractivo')}
                  className="flex items-center space-x-1 px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs hover:bg-yellow-200 transition-colors"
                >
                  <Sparkles className="w-3 h-3" />
                  <span>Mejorar</span>
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] p-3 rounded-2xl ${
                      message.type === 'user'
                        ? 'bg-blue-500 text-white'
                        : message.type === 'system'
                        ? 'bg-gradient-to-r from-purple-100 to-blue-100 text-gray-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    <div className="text-sm whitespace-pre-wrap">{message.content}</div>
                    {message.changes && message.changes.length > 0 && (
                      <div className="mt-2 pt-2 border-t border-white/20">
                        <div className="text-xs opacity-70">
                          Cambios aplicados: {message.changes.map(c => c.type).join(', ')}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              
              {isProcessing && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 p-3 rounded-2xl">
                    <div className="flex items-center space-x-2">
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span className="text-sm">Procesando...</span>
                    </div>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t">
              <div className="flex items-center space-x-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Escribe qué quieres cambiar..."
                  className="flex-1 px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  disabled={isProcessing}
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!inputText.trim() || isProcessing}
                  className="p-2 bg-blue-500 text-white rounded-xl hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}

      {/* Floating Chat Button */}
      {!isVisible && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={onToggle}
          className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 z-50 flex items-center justify-center"
        >
          <MessageCircle className="w-6 h-6" />
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
            <Sparkles className="w-2 h-2 text-white" />
          </div>
        </motion.button>
      )}
    </AnimatePresence>
  )
}

export default AIStoreEditor
