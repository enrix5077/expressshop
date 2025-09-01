'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  MessageCircle, 
  X, 
  Send, 
  Bot, 
  User,
  Minimize2,
  Maximize2,
  ShoppingCart,
  Package,
  CreditCard,
  Truck,
  Zap,
  Shield,
  Cpu
} from 'lucide-react'

interface Message {
  id: string
  content: string
  role: 'user' | 'assistant'
  timestamp: Date
}

interface ChatbotProps {
  storeId?: string
  storeName?: string
  products?: any[]
  isDemo?: boolean
  forceOpen?: boolean
  onOpenChange?: (isOpen: boolean) => void
}


export default function Chatbot({ storeId, storeName = "ExpresShop", products = [], isDemo = false, forceOpen, onOpenChange }: ChatbotProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [isNearFooter, setIsNearFooter] = useState(false)

  // Handle forceOpen prop
  useEffect(() => {
    if (forceOpen && !isOpen) {
      setIsOpen(true)
      setIsMinimized(false)
    }
  }, [forceOpen, isOpen])

  // Notify parent of state changes
  useEffect(() => {
    onOpenChange?.(isOpen)
  }, [isOpen, onOpenChange])
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: `¡Hola! 👋 Soy el asistente virtual de ${storeName}. ¿En qué puedo ayudarte hoy?`,
      role: 'assistant',
      timestamp: new Date()
    }
  ])
  
  const [inputMessage, setInputMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // Detectar cuando el usuario está cerca del footer
  useEffect(() => {
    const handleScroll = () => {
      const footer = document.querySelector('footer')
      if (!footer) return

      const footerRect = footer.getBoundingClientRect()
      const windowHeight = window.innerHeight
      
      // Si el footer está visible en la pantalla (especialmente en móvil)
      const footerVisible = footerRect.top < windowHeight
      const nearFooter = footerRect.top < windowHeight + 100 // 100px antes del footer
      
      setIsNearFooter(nearFooter)
    }

    window.addEventListener('scroll', handleScroll)
    // También verificar en resize por si cambia el tamaño de pantalla
    window.addEventListener('resize', handleScroll)
    
    // Ejecutar una vez al montar
    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  const generateResponse = async (userMessage: string): Promise<string> => {
    try {
      // TODO: Obtener configuración del chatbot desde Supabase
      const chatbotConfig = {
        personality: 'friendly',
        businessInfo: '',
        productInfo: '',
        faqData: '',
        customInstructions: ''
      }

      const response = await fetch('/api/chatbot', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userMessage,
          storeId,
          storeName,
          products,
          chatbotConfig,
          context: {
            isDemo,
            timestamp: new Date().toISOString()
          }
        }),
      })

      if (!response.ok) {
        throw new Error('Error en la respuesta del servidor')
      }

      const data = await response.json()
      return data.response || 'Lo siento, no pude procesar tu consulta. ¿Podrías intentar de nuevo?'
    } catch (error) {
      console.error('Error al obtener respuesta del chatbot:', error)
      return 'Disculpa, hay un problema temporal con el asistente. ¿Podrías intentar de nuevo en unos momentos? 🤖'
    }
  }

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputMessage,
      role: 'user',
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputMessage('')
    setIsTyping(true)

    // Simular delay de respuesta
    setTimeout(async () => {
      const response = await generateResponse(inputMessage)
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: response,
        role: 'assistant',
        timestamp: new Date()
      }
      
      setMessages(prev => [...prev, assistantMessage])
      setIsTyping(false)
    }, 1000 + Math.random() * 1000)
  }


  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('es-ES', { 
      hour: '2-digit', 
      minute: '2-digit' 
    })
  }

  if (!isOpen) {
    return (
      <motion.button
        initial={{ scale: 0 }}
        animate={{ 
          scale: 1,
          y: isNearFooter ? -80 : 0 // Mover 80px arriba cuando está cerca del footer
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-gradient-to-br from-cyan-400 via-purple-500 to-pink-500 text-white rounded-full shadow-2xl hover:shadow-cyan-500/25 transition-all duration-300 flex items-center justify-center border border-cyan-400/30 backdrop-blur-sm"
        style={{
          boxShadow: '0 0 30px rgba(6, 182, 212, 0.4), inset 0 0 20px rgba(139, 92, 246, 0.3)'
        }}
      >
        <Cpu className="w-7 h-7" />
        <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-cyan-400 to-pink-500 rounded-full animate-pulse border border-white/30" />
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-400/20 to-purple-500/20 animate-pulse" />
      </motion.button>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ 
        opacity: 1, 
        y: isNearFooter ? -80 : 0, // También mover cuando está abierto
        scale: 1,
        height: isMinimized ? '70px' : '500px'
      }}
      exit={{ opacity: 0, y: 20, scale: 0.9 }}
      className="fixed bottom-6 right-6 z-50 w-96 bg-gray-900/95 backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden border border-cyan-500/30"
      style={{
        boxShadow: '0 0 40px rgba(6, 182, 212, 0.3), inset 0 0 30px rgba(139, 92, 246, 0.1)'
      }}
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-600 via-purple-600 to-pink-600 text-white p-4 flex items-center justify-between relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 to-purple-500/20 animate-pulse" />
        <div className="flex items-center space-x-3 relative z-10">
          <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-purple-500 rounded-full flex items-center justify-center border border-cyan-300/50 shadow-lg">
            <Cpu className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="font-bold text-sm flex items-center gap-2">
              <Zap className="w-4 h-4 text-cyan-300" />
              Assistant - {storeName}
            </h3>
          </div>
        </div>
        <div className="flex items-center space-x-2 relative z-10">
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="p-2 hover:bg-white/20 rounded-lg transition-all duration-300 border border-cyan-400/30 hover:border-cyan-300/50"
          >
            {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 hover:bg-red-500/20 rounded-lg transition-all duration-300 border border-red-400/30 hover:border-red-300/50"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Área de contenido flexible */}
          <div className="flex flex-col" style={{ height: 'calc(500px - 72px)' }}>
            {/* Messages - área que se adapta y crece */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-800/50" style={{ maxHeight: 'calc(100% - 80px)' }}>
              {messages.map((message) => (
                <div key={message.id} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className="flex items-start space-x-3 max-w-[80%]">
                    {message.role === 'assistant' && (
                      <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 border-2 border-purple-300/50 rounded-full flex items-center justify-center shadow-lg shadow-purple-500/25 flex-shrink-0">
                        <Cpu className="w-4 h-4 text-white" />
                      </div>
                    )}
                    <div className={`rounded-2xl px-4 py-3 backdrop-blur-sm border ${
                      message.role === 'user'
                        ? 'bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border-cyan-400/30 text-cyan-100 shadow-lg shadow-cyan-500/10'
                        : 'bg-gradient-to-br from-gray-700/80 to-gray-800/80 border-gray-600/50 text-gray-100 shadow-lg shadow-purple-500/10'
                    }`}>
                      <p className="text-sm whitespace-pre-line leading-relaxed">{message.content}</p>
                      <p className={`text-xs mt-2 flex items-center gap-1 ${
                        message.role === 'user' ? 'text-cyan-300' : 'text-gray-400'
                      }`}>
                        <div className="w-1 h-1 bg-current rounded-full" />
                        {formatTime(message.timestamp)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 border-2 border-purple-300/50 rounded-full flex items-center justify-center shadow-lg shadow-purple-500/25">
                      <Cpu className="w-4 h-4 text-white" />
                    </div>
                    <div className="bg-gradient-to-br from-gray-700/80 to-gray-800/80 border border-gray-600/50 rounded-2xl px-4 py-3 backdrop-blur-sm shadow-lg shadow-purple-500/10">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" />
                        <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                        <div className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                      </div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>


            {/* Input - SIEMPRE visible en la parte inferior fija */}
            <div className="flex-shrink-0 p-4 border-t-2 border-gray-600/70 bg-gray-900 backdrop-blur-sm" style={{ minHeight: '80px' }}>
              <div className="flex items-center space-x-3">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Escribe tu mensaje..."
                  className="flex-1 px-4 py-3 bg-gray-800/80 border-2 border-gray-600/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/70 focus:border-cyan-400/70 text-sm text-white placeholder-gray-300 backdrop-blur-sm transition-all duration-300 shadow-lg"
                  disabled={isTyping}
                  autoFocus
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim() || isTyping}
                  className="p-3 bg-gradient-to-br from-cyan-500 to-purple-600 text-white rounded-xl hover:from-cyan-400 hover:to-purple-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-cyan-500/25 border-2 border-cyan-400/30 hover:scale-105"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </motion.div>
  )
}
