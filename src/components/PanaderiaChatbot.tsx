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
  Wheat,
  Clock,
  Phone,
  Gift,
  Coffee,
  Heart
} from 'lucide-react'

interface Message {
  id: string
  content: string
  role: 'user' | 'assistant'
  timestamp: Date
}

interface PanaderiaChatbotProps {
  products?: any[]
}

const quickActions = [
  { icon: <Wheat className="w-4 h-4" />, text: "Pan del día", action: "daily_bread" },
  { icon: <Gift className="w-4 h-4" />, text: "Tortas personalizadas", action: "custom_cakes" },
  { icon: <Clock className="w-4 h-4" />, text: "Horarios", action: "hours" },
  { icon: <Phone className="w-4 h-4" />, text: "Hacer pedido", action: "order" }
]

export default function PanaderiaChatbot({ products = [] }: PanaderiaChatbotProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: '¡Buenos días! Soy María, su asistente virtual de Panadería Doña María. ¿En qué puedo ayudarle hoy? 🥖✨',
      role: 'assistant',
      timestamp: new Date()
    }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleQuickAction = (action: string) => {
    let response = ''
    
    switch (action) {
      case 'daily_bread':
        response = `🥖 **Pan Fresco del Día:**

• **Pan de Casa Artesanal** - $3.50 (recién horneado 6:00 AM)
• **Croissants Franceses** - $4.75 (técnica tradicional)  
• **Pan Dulce Surtido** - $8.00 (6 piezas variadas)

¡Todo horneado con masa madre natural y ingredientes premium! ¿Le interesa alguno en particular?`
        break
      case 'custom_cakes':
        response = `🎂 **Tortas Personalizadas:**

• **Chocolate Premium** - desde $45 (sirve 12-15 personas)
• **Tres Leches Tradicional** - desde $38 
• **Decoración personalizada** incluida
• **Entrega en 24-48 horas**

¿Para qué ocasión especial necesita la torta? ¡Puedo ayudarle con ideas de decoración!`
        break
      case 'hours':
        response = `⏰ **Nuestros Horarios:**

🗓️ **Lunes a Sábado:** 6:00 AM - 8:00 PM
🗓️ **Domingos:** 7:00 AM - 6:00 PM

🔥 **¡Pan fresco desde las 6:00 AM!**
☕ **Perfecto para el desayuno**

¿Necesita apartar algo para mañana temprano?`
        break
      case 'order':
        response = `📞 **¡Fácil hacer su pedido!**

**WhatsApp:** +505 7777-8888
**Teléfono:** +505 8888-9999
**En persona:** Calle Principal #123, Centro

🚚 **Entrega a domicilio disponible**
⏰ **Pedidos especiales: 24-48 hrs anticipación**

¿Qué le gustaría ordenar hoy?`
        break
      default:
        response = '¿En qué más puedo ayudarle con nuestros deliciosos productos?'
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      content: quickActions.find(qa => qa.action === action)?.text || '',
      role: 'user',
      timestamp: new Date()
    }

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      content: response,
      role: 'assistant',
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage, assistantMessage])
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      content: input,
      role: 'user',
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsTyping(true)

    // Simulate AI response based on bakery context
    setTimeout(() => {
      let response = generateBakeryResponse(input)
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: response,
        role: 'assistant',
        timestamp: new Date()
      }

      setMessages(prev => [...prev, assistantMessage])
      setIsTyping(false)
    }, 1500)
  }

  const generateBakeryResponse = (query: string): string => {
    const lowerQuery = query.toLowerCase()
    
    if (lowerQuery.includes('precio') || lowerQuery.includes('costo') || lowerQuery.includes('cuánto')) {
      return `💰 **Nuestros Precios:**

🥖 **Panes:** $2.50 - $4.75
🎂 **Tortas:** $38 - $65 
🥟 **Empanadas:** $2.25 c/u
🥐 **Bollería:** $3.50 - $6.50

¡Todos con ingredientes premium y recetas familiares! ¿Qué producto le interesa específicamente?`
    }
    
    if (lowerQuery.includes('ingrediente') || lowerQuery.includes('natural') || lowerQuery.includes('artificial')) {
      return `🌿 **Ingredientes 100% Naturales:**

✅ **Harina de trigo premium**
✅ **Masa madre natural (48 hrs fermentación)**
✅ **Mantequilla europea**
✅ **Huevos frescos de granja**
❌ **SIN conservantes artificiales**
❌ **SIN colorantes**

¡30 años manteniendo la misma calidad artesanal! ¿Alguna alergia que deba considerar?`
    }
    
    if (lowerQuery.includes('entrega') || lowerQuery.includes('domicilio') || lowerQuery.includes('delivery')) {
      return `🚚 **Entrega a Domicilio:**

📍 **Cobertura:** Centro de la ciudad
⏰ **Horarios:** 8:00 AM - 7:00 PM
💵 **Mínimo:** $15 
🚲 **Tiempo:** 30-45 minutos

¡Para pedidos especiales coordinamos horario! ¿Cuál es su dirección?`
    }
    
    if (lowerQuery.includes('fresco') || lowerQuery.includes('horneado') || lowerQuery.includes('caliente')) {
      return `🔥 **¡Siempre Fresco!**

🌅 **5:00 AM** - Comenzamos a hornear
🥖 **6:00 AM** - Primer lote de panes listos
☕ **7:00 AM** - Bollería y croissants
🎂 **Todo el día** - Repostería fresca

¿Quiere que le apartemos algo recién salido del horno?`
    }
    
    if (lowerQuery.includes('ocasión') || lowerQuery.includes('evento') || lowerQuery.includes('celebr')) {
      return `🎉 **Para Ocasiones Especiales:**

🎂 **Cumpleaños** - Tortas personalizadas desde $45
💍 **Bodas** - Mesa dulce completa  
🎓 **Graduaciones** - Cupcakes temáticos
👶 **Baby Shower** - Diseños tiernos

¡Hablemos de su evento! ¿Para cuántas personas y qué tema tiene en mente?`
    }

    return `Gracias por su pregunta sobre "${query}". 

Como Panadería Doña María, especializada en:
🥖 Pan artesanal con masa madre
🎂 Tortas personalizadas  
🥟 Empanadas caseras
🥐 Bollería francesa

¿Puedo ayudarle con información específica sobre algún producto, precios, horarios o pedidos especiales?`
  }

  if (!isOpen) {
    return (
      <motion.button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-16 h-16 bg-orange-600 hover:bg-orange-700 text-white rounded-full shadow-lg flex items-center justify-center z-50 transition-colors"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
      >
        <MessageCircle className="w-6 h-6" />
      </motion.button>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`fixed bottom-6 right-6 z-50 transition-all duration-300 ${
        isMinimized 
          ? 'w-80 h-16' 
          : 'w-96 h-[600px]'
      }`}
    >
      <div className="bg-white rounded-2xl shadow-2xl border border-amber-200 overflow-hidden h-full flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-600 to-amber-600 text-white p-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-orange-700 rounded-full flex items-center justify-center">
              <Wheat className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-white">María - Asistente</h3>
              <p className="text-xs text-orange-100">Panadería Doña María</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setIsMinimized(!isMinimized)}
              className="p-1 hover:bg-orange-700 rounded transition-colors"
            >
              {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-orange-700 rounded transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {!isMinimized && (
          <>
            {/* Quick Actions */}
            <div className="p-3 bg-amber-50 border-b border-amber-200">
              <div className="grid grid-cols-2 gap-2">
                {quickActions.map((action, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuickAction(action.action)}
                    className="flex items-center space-x-2 p-2 text-xs bg-white hover:bg-orange-50 text-amber-800 rounded-lg border border-amber-200 transition-colors"
                  >
                    {action.icon}
                    <span>{action.text}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4" style={{ maxHeight: '400px' }}>
              <AnimatePresence>
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className={`flex items-start space-x-2 ${
                      message.role === 'user' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    {message.role === 'assistant' && (
                      <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <Heart className="w-4 h-4 text-white" />
                      </div>
                    )}
                    
                    <div className={`max-w-[75%] p-3 rounded-lg ${
                      message.role === 'user'
                        ? 'bg-orange-600 text-white rounded-br-none'
                        : 'bg-amber-50 text-amber-900 rounded-bl-none border border-amber-200'
                    }`}>
                      <div className="text-sm whitespace-pre-line">
                        {message.content}
                      </div>
                      <div className={`text-xs mt-1 ${
                        message.role === 'user' ? 'text-orange-100' : 'text-amber-600'
                      }`}>
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>

                    {message.role === 'user' && (
                      <div className="w-8 h-8 bg-amber-700 rounded-full flex items-center justify-center flex-shrink-0">
                        <User className="w-4 h-4 text-white" />
                      </div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>

              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-start space-x-2"
                >
                  <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center">
                    <Heart className="w-4 h-4 text-white" />
                  </div>
                  <div className="bg-amber-50 border border-amber-200 rounded-lg rounded-bl-none p-3">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-orange-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-orange-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                      <div className="w-2 h-2 bg-orange-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                    </div>
                  </div>
                </motion.div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSubmit} className="p-4 border-t border-amber-200 bg-amber-50">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Pregúnteme sobre nuestros productos..."
                  className="flex-1 px-4 py-2 border border-amber-300 rounded-full focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  className="bg-orange-600 hover:bg-orange-700 disabled:opacity-50 text-white p-2 rounded-full transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </motion.div>
  )
}
