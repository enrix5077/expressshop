import { getIndustryTemplate, IndustryTemplate } from './industry-templates'

export interface ChatbotConfig {
  id: string
  businessInfo: {
    name: string
    industry: string
    description: string
    location?: string
    services?: string[]
    specialties?: string[]
    hours?: string
    contact?: {
      phone?: string
      whatsapp?: string
      email?: string
    }
  }
  personality: {
    name: string
    tone: string
    greeting: string
    expertise: string[]
    quickActions: Array<{
      icon: string
      text: string
      action: string
    }>
  }
  brandColors: {
    primary: string
    secondary: string
    accent: string
  }
  knowledgeBase: {
    products?: Array<{
      name: string
      price?: number
      description: string
      category?: string
    }>
    services?: Array<{
      name: string
      price?: number
      description: string
      duration?: string
    }>
    faqs: Array<{
      question: string
      answer: string
    }>
    policies?: {
      delivery?: string
      payment?: string
      returns?: string
    }
  }
}

export interface ChatbotGenerationRequest {
  businessInfo: {
    name: string
    industry: string
    description: string
    location?: string
    targetAudience?: string
    keyServices?: string[]
    specialFeatures?: string[]
    hours?: string
    contact?: {
      phone?: string
      whatsapp?: string
      email?: string
      address?: string
    }
  }
  products?: Array<{
    name: string
    price?: number
    description?: string
    category?: string
  }>
  preferences?: {
    tone?: 'formal' | 'casual' | 'friendly' | 'professional'
    language?: 'es' | 'en'
    personality?: string
    specialInstructions?: string
  }
}

export function generateChatbotPrompt(request: ChatbotGenerationRequest): string {
  const { businessInfo, products = [], preferences = {} } = request
  const template = getIndustryTemplate(businessInfo.industry)
  
  const basePrompt = template 
    ? `Genera un chatbot especializado para ${template.name} basándote en este template:

TEMPLATE REFERENCE:
- Personalidad: ${template.brandPersonality.join(', ')}
- Tono: ${template.communicationTone}
- Colores: ${JSON.stringify(template.colors)}
- Especialidades típicas: ${template.sampleProducts.map(p => p.name).join(', ')}
- Prompt específico: ${template.specificPrompts.businessAnalysis}`
    : `Genera un chatbot para negocio en la industria: ${businessInfo.industry}`

  return `${basePrompt}

INFORMACIÓN DEL NEGOCIO:
- Nombre: ${businessInfo.name}
- Industria: ${businessInfo.industry}
- Descripción: ${businessInfo.description}
- Ubicación: ${businessInfo.location || 'No especificada'}
- Audiencia: ${businessInfo.targetAudience || 'General'}
- Servicios clave: ${businessInfo.keyServices?.join(', ') || 'Por determinar'}
- Contacto: ${JSON.stringify(businessInfo.contact || {})}
- Horarios: ${businessInfo.hours || 'Por definir'}

PRODUCTOS/SERVICIOS:
${products.map(p => `- ${p.name}: ${p.description || 'Sin descripción'} ${p.price ? `($${p.price})` : ''}`).join('\n')}

PREFERENCIAS:
- Tono deseado: ${preferences.tone || 'friendly'}
- Personalidad: ${preferences.personality || 'Profesional y servicial'}
- Instrucciones especiales: ${preferences.specialInstructions || 'Ninguna'}

GENERA un JSON con esta estructura exacta:
{
  "personality": {
    "name": "Nombre del asistente virtual",
    "tone": "descripción del tono de comunicación",
    "greeting": "saludo inicial del chatbot",
    "expertise": ["área1", "área2", "área3"],
    "quickActions": [
      {"icon": "IconName", "text": "Texto del botón", "action": "action_id"},
      {"icon": "IconName", "text": "Texto del botón", "action": "action_id"},
      {"icon": "IconName", "text": "Texto del botón", "action": "action_id"},
      {"icon": "IconName", "text": "Texto del botón", "action": "action_id"}
    ]
  },
  "knowledgeBase": {
    "products": [
      {"name": "Producto", "price": 0, "description": "Descripción", "category": "Categoría"}
    ],
    "services": [
      {"name": "Servicio", "price": 0, "description": "Descripción", "duration": "Duración"}
    ],
    "faqs": [
      {"question": "Pregunta frecuente", "answer": "Respuesta detallada"},
      {"question": "¿Horarios de atención?", "answer": "Horarios completos"},
      {"question": "¿Cómo hacer pedidos?", "answer": "Proceso de pedidos"},
      {"question": "¿Métodos de pago?", "answer": "Formas de pago disponibles"},
      {"question": "¿Hacen entregas?", "answer": "Información de delivery"}
    ],
    "policies": {
      "delivery": "Política de entrega",
      "payment": "Métodos de pago aceptados",
      "returns": "Política de devoluciones"
    }
  },
  "responsePatterns": {
    "greeting": "saludo_personalizado",
    "products": "respuesta_sobre_productos",
    "services": "respuesta_sobre_servicios",
    "hours": "respuesta_sobre_horarios",
    "contact": "respuesta_sobre_contacto",
    "prices": "respuesta_sobre_precios",
    "delivery": "respuesta_sobre_entrega",
    "payment": "respuesta_sobre_pagos",
    "location": "respuesta_sobre_ubicación"
  }
}

IMPORTANTE: 
- Usa emojis apropiados para la industria
- Incluye información específica del negocio
- Crea FAQs realistas y útiles
- El tono debe coincidir con la personalidad de la industria
- Responde SOLO con JSON válido`
}

export function generateChatbotComponent(config: ChatbotConfig, template?: IndustryTemplate): string {
  const componentName = `${config.businessInfo.name.replace(/[^a-zA-Z0-9]/g, '')}Chatbot`
  const colors = template?.colors || config.brandColors
  
  return `'use client'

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
  ${config.personality.quickActions.map(qa => qa.icon).join(',\n  ')}
} from 'lucide-react'

interface Message {
  id: string
  content: string
  role: 'user' | 'assistant'
  timestamp: Date
}

const quickActions = [
${config.personality.quickActions.map(qa => `  { icon: <${qa.icon} className="w-4 h-4" />, text: "${qa.text}", action: "${qa.action}" }`).join(',\n')}
]

export default function ${componentName}() {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: '${config.personality.greeting}',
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
    // Lógica de respuestas rápidas generada dinámicamente
    let response = generateQuickActionResponse(action)
    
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

  const generateQuickActionResponse = (action: string): string => {
    // Respuestas dinámicas basadas en knowledgeBase
    const kb = ${JSON.stringify(config.knowledgeBase, null, 4)}
    
    switch (action) {
      case 'products':
        return generateProductsResponse(kb.products)
      case 'services':
        return generateServicesResponse(kb.services)  
      case 'hours':
        return generateHoursResponse()
      case 'contact':
        return generateContactResponse()
      default:
        return kb.faqs.find(faq => faq.question.toLowerCase().includes(action))?.answer || 
               '¿En qué más puedo ayudarle?'
    }
  }

  // ... resto del componente con lógica similar al chatbot de panadería
  // pero personalizado con los colores y configuración específica

  return (
    // JSX del chatbot con colores ${colors.primary}, ${colors.secondary}, etc.
  )
}`
}

export const CHATBOT_TEMPLATES_BY_INDUSTRY = {
  panaderia: {
    icons: ['Wheat', 'Coffee', 'Gift', 'Clock'],
    quickActions: [
      { text: 'Pan del día', action: 'daily_bread' },
      { text: 'Tortas personalizadas', action: 'custom_cakes' },
      { text: 'Horarios', action: 'hours' },
      { text: 'Hacer pedido', action: 'order' }
    ]
  },
  barberia: {
    icons: ['Scissors', 'Clock', 'MapPin', 'Phone'],
    quickActions: [
      { text: 'Servicios', action: 'services' },
      { text: 'Reservar cita', action: 'appointment' },
      { text: 'Precios', action: 'prices' },
      { text: 'Ubicación', action: 'location' }
    ]
  },
  boutique: {
    icons: ['Sparkles', 'Heart', 'Gift', 'Truck'],
    quickActions: [
      { text: 'Nueva colección', action: 'new_collection' },
      { text: 'Tallas disponibles', action: 'sizes' },
      { text: 'Envío gratis', action: 'shipping' },
      { text: 'Ofertas', action: 'deals' }
    ]
  },
  farmacia: {
    icons: ['Pill', 'Clock', 'Phone', 'Shield'],
    quickActions: [
      { text: 'Medicamentos', action: 'medicines' },
      { text: 'Consulta farmacéutica', action: 'consultation' },
      { text: 'Delivery', action: 'delivery' },
      { text: 'Horarios', action: 'hours' }
    ]
  },
  restaurante: {
    icons: ['UtensilsCrossed', 'Clock', 'MapPin', 'Phone'],
    quickActions: [
      { text: 'Menú del día', action: 'daily_menu' },
      { text: 'Reservas', action: 'reservations' },
      { text: 'Delivery', action: 'delivery' },
      { text: 'Especialidades', action: 'specialties' }
    ]
  }
}
