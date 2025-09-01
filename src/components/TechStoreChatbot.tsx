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
  Apple
} from 'lucide-react'

interface Message {
  id: string
  content: string
  role: 'user' | 'assistant'
  timestamp: Date
}

interface Product {
  id: number
  name: string
  price: number
  description: string
  specs?: string[]
}

interface TechStoreChatbotProps {
  products: Product[]
}

const quickActions = [
  { icon: <Apple className="w-4 h-4" />, text: "Productos Apple", action: "products" },
  { icon: <Package className="w-4 h-4" />, text: "Estado del pedido", action: "order_status" },
  { icon: <CreditCard className="w-4 h-4" />, text: "Métodos de pago", action: "payment_methods" },
  { icon: <Truck className="w-4 h-4" />, text: "Envío a domicilio", action: "shipping" }
]

export default function TechStoreChatbot({ products }: TechStoreChatbotProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: `¡Hola! 👋 Soy el asistente virtual de TechStore Panamá 🍎

Somos especialistas en productos Apple con más de 5 años de experiencia. Ofrecemos:

✅ Productos originales con garantía Apple
✅ Atención personalizada y asesoría técnica
✅ Envío gratis en la ciudad de Panamá
✅ Métodos de pago: PayPal, Yappy y WhatsApp

¿En qué puedo ayudarte hoy?`,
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

  const generateResponse = async (userMessage: string): Promise<string> => {
    try {
      // Usar GPT-5-mini para respuestas inteligentes
      const response = await fetch('/api/chatbot', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userMessage,
          storeName: 'TechStore Panamá',
          products: products,
          chatbotConfig: {
            personality: 'friendly',
            businessInfo: `TechStore Panamá es especialista en productos Apple con más de 5 años de experiencia.
            
Ubicación: Calle 50, Edificio Global Plaza, Local 15, Ciudad de Panamá
Horario: Lunes a Sábado 9AM-7PM
Contacto: +507 6020-9991
WhatsApp: +507 6020-9991

Especialidades:
- Productos Apple originales con garantía oficial
- Servicio técnico autorizado Apple  
- Asesoría personalizada
- Envío gratis en ciudad de Panamá`,
            productInfo: 'Tenemos toda la línea Apple: iPhone, MacBook, iPad, Apple Watch, AirPods. Todos con garantía oficial de 1 año.',
            customInstructions: 'Responde como experto en productos Apple. Menciona características técnicas cuando sea relevante. Siempre promociona la garantía oficial y el servicio técnico autorizado.'
          }
        }),
      })

      const data = await response.json()
      return data.response || 'Lo siento, no pude procesar tu consulta. ¿Podrías intentar de nuevo?'
    } catch (error) {
      console.error('Error al obtener respuesta:', error)
      // Fallback a respuesta básica si GPT-5-mini falla
      return getFallbackResponse(userMessage)
    }
  }

  const getFallbackResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase()

    // Productos específicos
    if (message.includes('iphone') || message.includes('teléfono') || message.includes('celular')) {
      const iphones = products.filter(p => p.name.toLowerCase().includes('iphone'))
      if (iphones.length > 0) {
        return `📱 Tenemos estos iPhones disponibles:

${iphones.map(p => `• ${p.name} - $${p.price.toLocaleString()}`).join('\n')}

Todos incluyen:
✅ Garantía Apple oficial de 1 año
✅ Cargador USB-C incluido  
✅ Envío gratis en ciudad de Panamá

¿Te interesa algún modelo en particular? Puedo darte más detalles técnicos.`
      }
    }

    if (message.includes('macbook') || message.includes('laptop') || message.includes('computadora')) {
      const macbooks = products.filter(p => p.name.toLowerCase().includes('macbook'))
      if (macbooks.length > 0) {
        return `💻 Nuestras MacBooks disponibles:

${macbooks.map(p => `• ${p.name} - $${p.price.toLocaleString()}`).join('\n')}

Perfectas para:
✅ Diseño gráfico y video
✅ Programación y desarrollo
✅ Uso profesional y educativo
✅ Edición de fotos y música

¿Necesitas asesoría para elegir el modelo ideal para ti?`
      }
    }

    if (message.includes('airpods') || message.includes('auriculares') || message.includes('audífonos')) {
      const airpods = products.filter(p => p.name.toLowerCase().includes('airpods'))
      if (airpods.length > 0) {
        return `🎧 AirPods disponibles:

${airpods.map(p => `• ${p.name} - $${p.price.toLocaleString()}`).join('\n')}

Características destacadas:
✅ Cancelación activa de ruido
✅ Audio espacial personalizado
✅ Resistencia al agua y sudor
✅ Hasta 30 horas de batería con estuche

¡Perfectos para música, llamadas y ejercicio!`
      }
    }

    if (message.includes('watch') || message.includes('reloj')) {
      const watches = products.filter(p => p.name.toLowerCase().includes('watch'))
      if (watches.length > 0) {
        return `⌚ Apple Watch disponibles:

${watches.map(p => `• ${p.name} - $${p.price.toLocaleString()}`).join('\n')}

Funciones destacadas:
✅ Monitor de salud y ejercicio
✅ GPS preciso para deportes
✅ Resistencia al agua hasta 100m
✅ Batería de larga duración

¿Practicas algún deporte? Te puedo recomendar el modelo ideal.`
      }
    }

    if (message.includes('ipad') || message.includes('tablet')) {
      const ipads = products.filter(p => p.name.toLowerCase().includes('ipad'))
      if (ipads.length > 0) {
        return `📱 iPads disponibles:

${ipads.map(p => `• ${p.name} - $${p.price.toLocaleString()}`).join('\n')}

Ideales para:
✅ Dibujo digital con Apple Pencil
✅ Trabajo y productividad
✅ Entretenimiento y streaming
✅ Educación y lectura

¿Lo usarías más para trabajo o entretenimiento?`
      }
    }

    // Preguntas sobre pagos
    if (message.includes('pago') || message.includes('pagar') || message.includes('precio') || message.includes('cuotas')) {
      return `💳 Métodos de pago disponibles en TechStore Panamá:

🔵 **PayPal** - Pago seguro internacional
🟡 **Yappy** - Pago inmediato desde tu banco
🟢 **WhatsApp** - Coordina pago contra entrega

💰 **Financiamiento disponible:**
• Hasta 12 meses sin intereses con tarjetas seleccionadas
• Planes de pago flexible vía WhatsApp

📞 **Contacto directo:** +507 6020-9991

¿Qué método prefieres usar?`
    }

    // Preguntas sobre envío
    if (message.includes('envío') || message.includes('entrega') || message.includes('domicilio')) {
      return `🚚 **Opciones de envío TechStore Panamá:**

🆓 **ENVÍO GRATIS** en ciudad de Panamá
• Tiempo: 24-48 horas hábiles  
• Horario: Lunes a sábado 9AM-7PM
• Confirmación vía WhatsApp

📍 **Recogida en tienda:**
• Calle 50, Edificio Global Plaza, Local 15
• Lunes a sábado: 9AM-7PM
• Productos listos en 2 horas

💰 **Envío nacional:** $5-15 según zona
• Interior del país: 2-4 días hábiles

¿Prefieres envío a domicilio o recoger en tienda?`
    }

    // Información de la tienda
    if (message.includes('tienda') || message.includes('ubicación') || message.includes('dirección') || message.includes('horario')) {
      return `🏢 **TechStore Panamá - Información:**

📍 **Ubicación:**
Calle 50, Edificio Global Plaza, Local 15
Ciudad de Panamá

🕒 **Horarios:**
Lunes a Sábado: 9:00 AM - 7:00 PM
Domingo: Cerrado

📞 **Contacto:**
Teléfono: +507 6020-9991
WhatsApp: +507 6020-9991

🎯 **Especialidades:**
• Productos Apple originales
• Garantía oficial Apple
• Servicio técnico autorizado
• Asesoría personalizada

¡Visítanos para probar los productos antes de comprar!`
    }

    // Garantía y servicio
    if (message.includes('garantía') || message.includes('servicio') || message.includes('reparación')) {
      return `🛡️ **Garantía y Servicio TechStore Panamá:**

✅ **Garantía Apple oficial:**
• 1 año de garantía en todos los productos
• Servicio técnico autorizado Apple
• Reparaciones con partes originales

🔧 **Servicios adicionales:**
• Configuración gratuita del dispositivo
• Transferencia de datos sin costo
• Asesoría técnica post-venta
• Soporte vía WhatsApp

📞 **Para garantías:**
• Llama al +507 6020-9991
• Trae tu factura de compra
• Evaluación gratuita

¿Necesitas información sobre algún producto específico?`
    }

    // Respuesta general
    return `Soy el asistente de TechStore Panamá 🍎

Puedo ayudarte con:
• Información detallada de productos Apple
• Precios y especificaciones técnicas  
• Métodos de pago disponibles
• Opciones de envío y entrega
• Horarios y ubicación de la tienda
• Garantías y servicio técnico

¿Sobre qué te gustaría saber más? También puedes usar los botones de acciones rápidas abajo 👇`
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

    // Usar GPT-5-mini para respuesta
    generateResponse(inputMessage).then(response => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: response,
        role: 'assistant',
        timestamp: new Date()
      }
      
      setMessages(prev => [...prev, assistantMessage])
      setIsTyping(false)
    }).catch(error => {
      console.error('Error generating response:', error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: 'Lo siento, tuve un problema al procesar tu mensaje. ¿Podrías intentar de nuevo?',
        role: 'assistant',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, errorMessage])
      setIsTyping(false)
    })
  }

  const handleQuickAction = async (action: string) => {
    let message = ''
    switch (action) {
      case 'products':
        message = '¿Qué productos Apple tienen disponibles?'
        break
      case 'order_status':
        message = '¿Cómo puedo consultar el estado de mi pedido?'
        break
      case 'payment_methods':
        message = '¿Qué métodos de pago aceptan?'
        break
      case 'shipping':
        message = '¿Cuáles son las opciones de envío?'
        break
    }
    
    setInputMessage(message)
    setTimeout(handleSendMessage, 100)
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
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-gradient-to-br from-gray-700 via-gray-800 to-black text-white rounded-full shadow-2xl hover:shadow-gray-500/25 transition-all duration-300 flex items-center justify-center border border-gray-500/30 backdrop-blur-sm"
        style={{
          boxShadow: '0 0 30px rgba(107, 114, 128, 0.4), inset 0 0 20px rgba(75, 85, 99, 0.3)'
        }}
      >
        <Apple className="w-7 h-7" />
        <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-gray-400 to-gray-600 rounded-full animate-pulse border border-white/30" />
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-gray-400/20 to-gray-600/20 animate-pulse" />
      </motion.button>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ 
        opacity: 1, 
        y: 0, 
        scale: 1,
        height: isMinimized ? '70px' : '600px'
      }}
      exit={{ opacity: 0, y: 20, scale: 0.9 }}
      className="fixed bottom-6 right-6 z-50 w-96 bg-gray-900/95 backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden border border-gray-500/30"
      style={{
        boxShadow: '0 0 40px rgba(107, 114, 128, 0.3), inset 0 0 30px rgba(75, 85, 99, 0.1)'
      }}
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-700 via-gray-800 to-black text-white p-4 flex items-center justify-between relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-gray-400/20 to-gray-600/20 animate-pulse" />
        <div className="flex items-center space-x-3 relative z-10">
          <div className="w-10 h-10 bg-gradient-to-br from-gray-600 to-black rounded-full flex items-center justify-center border border-gray-500/50 shadow-lg">
            <Apple className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="font-bold text-sm flex items-center gap-2">
              <Apple className="w-4 h-4 text-gray-300" />
              TechStore Panamá
            </h3>
            <p className="text-xs text-gray-300 flex items-center gap-1">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              Asistente Online
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2 relative z-10">
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="p-2 hover:bg-white/20 rounded-lg transition-all duration-300 border border-gray-400/30 hover:border-gray-300/50"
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
          {/* Messages */}
          <div className="h-96 overflow-y-auto p-4 space-y-4 bg-gray-800/50">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex items-start space-x-3 max-w-[85%] ${message.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 border-2 ${
                    message.role === 'user' 
                      ? 'bg-gradient-to-br from-blue-500 to-blue-600 border-blue-300/50 text-white shadow-lg shadow-blue-500/25' 
                      : 'bg-gradient-to-br from-gray-700 to-black border-gray-500/50 text-white shadow-lg shadow-gray-500/25'
                  }`}>
                    {message.role === 'user' ? <User className="w-4 h-4" /> : <Apple className="w-4 h-4" />}
                  </div>
                  <div className={`rounded-2xl px-4 py-3 backdrop-blur-sm border ${
                    message.role === 'user'
                      ? 'bg-gradient-to-br from-blue-500/20 to-blue-600/20 border-blue-400/30 text-blue-100 shadow-lg shadow-blue-500/10'
                      : 'bg-gradient-to-br from-gray-700/80 to-gray-800/80 border-gray-600/50 text-gray-100 shadow-lg shadow-gray-500/10'
                  }`}>
                    <p className="text-sm whitespace-pre-line leading-relaxed">{message.content}</p>
                    <p className={`text-xs mt-2 flex items-center gap-1 ${
                      message.role === 'user' ? 'text-blue-300' : 'text-gray-400'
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
                  <div className="w-8 h-8 bg-gradient-to-br from-gray-700 to-black border-2 border-gray-500/50 rounded-full flex items-center justify-center shadow-lg shadow-gray-500/25">
                    <Apple className="w-4 h-4 text-white" />
                  </div>
                  <div className="bg-gradient-to-br from-gray-700/80 to-gray-800/80 border border-gray-600/50 rounded-2xl px-4 py-3 backdrop-blur-sm shadow-lg shadow-gray-500/10">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                      <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                      <div className="w-2 h-2 bg-gray-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions */}
          {messages.length <= 1 && (
            <div className="px-4 pb-3">
              <p className="text-xs text-gray-300 mb-3 flex items-center gap-2">
                <Apple className="w-3 h-3" />
                Acciones rápidas:
              </p>
              <div className="grid grid-cols-2 gap-2">
                {quickActions.map((action, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuickAction(action.action)}
                    className="flex items-center space-x-2 p-3 bg-gradient-to-br from-gray-700/60 to-gray-800/60 hover:from-gray-600/20 hover:to-gray-700/20 rounded-lg text-xs text-gray-300 hover:text-gray-200 transition-all duration-300 border border-gray-600/50 hover:border-gray-500/50 backdrop-blur-sm"
                  >
                    {action.icon}
                    <span>{action.text}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="p-4 border-t border-gray-700/50 bg-gray-800/30">
            <div className="flex items-center space-x-3">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Escribe tu mensaje..."
                className="flex-1 px-4 py-3 bg-gray-700/50 border border-gray-600/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-500/50 focus:border-gray-400/50 text-sm text-gray-100 placeholder-gray-400 backdrop-blur-sm transition-all duration-300"
                disabled={isTyping}
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputMessage.trim() || isTyping}
                className="p-3 bg-gradient-to-br from-gray-600 to-gray-800 text-white rounded-xl hover:from-gray-500 hover:to-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-gray-500/25 border border-gray-400/30"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </>
      )}
    </motion.div>
  )
}
