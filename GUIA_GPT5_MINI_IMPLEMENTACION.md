# Guía Completa de Implementación GPT-5-mini

## Tabla de Contenidos
1. [Información General](#información-general)
2. [Requisitos Previos](#requisitos-previos)
3. [Configuración del Entorno](#configuración-del-entorno)
4. [Estructura de la API](#estructura-de-la-api)
5. [Implementación Backend](#implementación-backend)
6. [Implementación Frontend](#implementación-frontend)
7. [Parámetros y Configuración](#parámetros-y-configuración)
8. [Manejo de Errores](#manejo-de-errores)
9. [Ejemplos Completos](#ejemplos-completos)
10. [Troubleshooting](#troubleshooting)

---

## Información General

### ¿Qué es GPT-5-mini?
- **Modelo:** `gpt-5-mini`
- **API Endpoint:** `https://api.openai.com/v1/responses` (Responses API, NO Chat Completions)
- **Disponibilidad:** Público desde enero 2025
- **Ventajas:** Mejor razonamiento, velocidad optimizada, control de verbosity

### Diferencias clave con GPT-4
| Aspecto | GPT-4 | GPT-5-mini |
|---------|-------|------------|
| API Endpoint | `/v1/chat/completions` | `/v1/responses` |
| Input Format | `messages: [{role, content}]` | `input: [{role, content}]` |
| Response Format | `choices[0].message.content` | `output[].content[].text` |
| Parámetros Especiales | `temperature`, `top_p` | `reasoning.effort`, `text.verbosity` |

---

## Requisitos Previos

### 1. OpenAI API Key
- Debe ser una API key válida que soporte GPT-5
- Formato: `sk-proj-...` (nueva generación)
- Longitud mínima: 100+ caracteres

### 2. Dependencias
```json
{
  "openai": "^1.99.2+",
  "next": "^14.0.0+",
  "typescript": "^5.0.0+"
}
```

### 3. Verificar Acceso
```bash
curl -H "Authorization: Bearer $OPENAI_API_KEY" \
     -H "Content-Type: application/json" \
     -d '{"model":"gpt-5-mini","input":[{"role":"user","content":"test"}]}' \
     https://api.openai.com/v1/responses
```

---

## Configuración del Entorno

### 1. Variables de Entorno (.env.local)
```env
# OpenAI Configuration
OPENAI_API_KEY=sk-your-api-key-here

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 2. Validación de API Key
```typescript
const isValidApiKey = (apiKey: string): boolean => {
  return apiKey && 
         apiKey.startsWith('sk-') && 
         apiKey.length >= 100 &&
         apiKey !== 'demo-key'
}
```

---

## Estructura de la API

### Request Format
```json
{
  "model": "gpt-5-mini",
  "input": [
    {
      "role": "user",
      "content": "Tu mensaje aquí"
    }
  ],
  "reasoning": {
    "effort": "minimal" | "low" | "medium" | "high"
  },
  "text": {
    "verbosity": "low" | "medium" | "high"
  }
}
```

### Response Format
```json
{
  "output": [
    {
      "content": [
        {
          "text": "Respuesta del modelo"
        }
      ]
    }
  ],
  "usage": {
    "input_tokens": 10,
    "output_tokens": 25
  }
}
```

---

## Implementación Backend

### 1. API Route Next.js (route.ts)
```typescript
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json()
    
    // Validar API Key
    const apiKey = process.env.OPENAI_API_KEY
    if (!apiKey || apiKey.length < 10) {
      return NextResponse.json({
        response: 'Demo: API key no configurada',
        isDemo: true
      })
    }

    console.log('🔍 DEBUG GPT-5-mini:')
    console.log('- API Key exists:', !!apiKey)
    console.log('- API Key length:', apiKey.length)
    console.log('- Message:', message)

    // Llamada a GPT-5-mini
    const response = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-5-mini',
        input: [
          {
            role: 'user',
            content: message
          }
        ],
        reasoning: { 
          effort: 'minimal' // Para máxima velocidad
        },
        text: { 
          verbosity: 'low' // Para respuestas concisas
        }
      }),
    })
    
    console.log('📡 Response status:', response.status)
    
    if (!response.ok) {
      const errorText = await response.text()
      console.log('❌ API Error:', response.status, errorText)
      throw new Error(`OpenAI API error: ${response.status} - ${errorText}`)
    }
    
    const data = await response.json()
    console.log('📝 Response data:', JSON.stringify(data, null, 2))
    
    // Extraer texto según documentación oficial
    let responseText = ""
    if (data.output) {
      for (const item of data.output) {
        if (item.content) {
          for (const content of item.content) {
            if (content.text) {
              responseText += content.text
            }
          }
        }
      }
    }
    
    // Fallback si la estructura cambia
    if (!responseText) {
      responseText = data.output_text || 'Sin respuesta'
    }
    
    return NextResponse.json({
      response: responseText,
      model: 'gpt-5-mini',
      isDemo: false,
      usage: data.usage
    })

  } catch (error: any) {
    console.error('Error en GPT-5-mini:', error)
    return NextResponse.json({
      response: `Error: ${error.message}`,
      error: true
    }, { status: 500 })
  }
}
```

### 2. Utility Function
```typescript
// lib/gpt5-mini.ts
interface GPT5Response {
  response: string
  model: string
  isDemo: boolean
  usage?: any
  error?: boolean
}

export async function callGPT5Mini(
  message: string,
  options: {
    effort?: 'minimal' | 'low' | 'medium' | 'high'
    verbosity?: 'low' | 'medium' | 'high'
  } = {}
): Promise<GPT5Response> {
  
  const { effort = 'minimal', verbosity = 'low' } = options
  
  const response = await fetch('/api/gpt5-mini', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ 
      message,
      effort,
      verbosity
    }),
  })
  
  return await response.json()
}
```

---

## Implementación Frontend

### 1. Hook Personalizado
```typescript
// hooks/useGPT5Mini.ts
import { useState } from 'react'
import { callGPT5Mini } from '@/lib/gpt5-mini'

export const useGPT5Mini = () => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const sendMessage = async (
    message: string,
    options?: { effort?: string; verbosity?: string }
  ) => {
    setLoading(true)
    setError(null)
    
    try {
      const result = await callGPT5Mini(message, options)
      
      if (result.error) {
        setError(result.response)
        return null
      }
      
      return result
    } catch (err: any) {
      setError(err.message)
      return null
    } finally {
      setLoading(false)
    }
  }

  return { sendMessage, loading, error }
}
```

### 2. Componente Chat
```tsx
// components/GPT5Chat.tsx
'use client'
import { useState } from 'react'
import { useGPT5Mini } from '@/hooks/useGPT5Mini'

interface Message {
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export default function GPT5Chat() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const { sendMessage, loading, error } = useGPT5Mini()

  const handleSend = async () => {
    if (!input.trim() || loading) return

    const userMessage: Message = {
      role: 'user',
      content: input,
      timestamp: new Date()
    }
    
    setMessages(prev => [...prev, userMessage])
    setInput('')

    const result = await sendMessage(input, {
      effort: 'minimal',
      verbosity: 'low'
    })

    if (result && !result.error) {
      const assistantMessage: Message = {
        role: 'assistant',
        content: result.response,
        timestamp: new Date()
      }
      setMessages(prev => [...prev, assistantMessage])
    }
  }

  return (
    <div className="flex flex-col h-96 border rounded-lg">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xs px-3 py-2 rounded-lg ${
              msg.role === 'user' 
                ? 'bg-blue-500 text-white' 
                : 'bg-gray-200 text-gray-800'
            }`}>
              {msg.content}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-gray-200 px-3 py-2 rounded-lg">
              Escribiendo...
            </div>
          </div>
        )}
      </div>

      {/* Error */}
      {error && (
        <div className="px-4 py-2 bg-red-100 text-red-700 text-sm">
          Error: {error}
        </div>
      )}

      {/* Input */}
      <div className="flex p-4 border-t">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Escribe tu mensaje..."
          className="flex-1 px-3 py-2 border rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={loading}
        />
        <button
          onClick={handleSend}
          disabled={loading || !input.trim()}
          className="px-4 py-2 bg-blue-500 text-white rounded-r-lg hover:bg-blue-600 disabled:opacity-50"
        >
          Enviar
        </button>
      </div>
    </div>
  )
}
```

---

## Parámetros y Configuración

### 1. Reasoning Effort
| Valor | Uso Recomendado | Velocidad | Calidad |
|-------|----------------|-----------|---------|
| `minimal` | Clasificación, extracción simple | ⚡⚡⚡ | ⭐⭐ |
| `low` | Respuestas rápidas, FAQ | ⚡⚡ | ⭐⭐⭐ |
| `medium` | Análisis moderado (default) | ⚡ | ⭐⭐⭐⭐ |
| `high` | Problemas complejos, código | 🐌 | ⭐⭐⭐⭐⭐ |

### 2. Text Verbosity
| Valor | Descripción | Uso Recomendado |
|-------|-------------|-----------------|
| `low` | Respuestas concisas | Chatbots, mensajes cortos |
| `medium` | Balance entre detalle y brevedad | Explicaciones generales |
| `high` | Respuestas detalladas | Documentación, tutoriales |

### 3. Configuraciones por Caso de Uso
```typescript
const configs = {
  // Chatbot rápido
  chatbot: { effort: 'minimal', verbosity: 'low' },
  
  // Asistente de código
  coding: { effort: 'high', verbosity: 'medium' },
  
  // Análisis de negocio
  business: { effort: 'medium', verbosity: 'medium' },
  
  // Marketing copy
  marketing: { effort: 'medium', verbosity: 'high' },
  
  // Clasificación/extracción
  extraction: { effort: 'minimal', verbosity: 'low' }
}
```

---

## Manejo de Errores

### 1. Códigos de Error Comunes
```typescript
const handleAPIError = (status: number, message: string) => {
  switch (status) {
    case 401:
      return 'API key inválida o expirada'
    case 403:
      return 'Sin acceso a GPT-5-mini'
    case 404:
      return 'Modelo GPT-5-mini no encontrado'
    case 429:
      return 'Límite de rate excedido'
    case 500:
      return 'Error interno de OpenAI'
    default:
      return `Error desconocido: ${status} - ${message}`
  }
}
```

### 2. Retry Logic
```typescript
const callWithRetry = async (
  apiCall: () => Promise<Response>,
  maxRetries: number = 3,
  delay: number = 1000
): Promise<Response> => {
  for (let i = 0; i < maxRetries; i++) {
    try {
      const response = await apiCall()
      if (response.ok || response.status !== 429) {
        return response
      }
    } catch (error) {
      if (i === maxRetries - 1) throw error
    }
    
    await new Promise(resolve => setTimeout(resolve, delay * (i + 1)))
  }
  
  throw new Error('Max retries exceeded')
}
```

### 3. Fallback a Demo Mode
```typescript
const safeGPT5Call = async (message: string) => {
  try {
    return await callGPT5Mini(message)
  } catch (error) {
    console.error('GPT-5 failed, falling back to demo:', error)
    return {
      response: `Demo: Recibí tu mensaje "${message}". GPT-5 no disponible.`,
      model: 'demo',
      isDemo: true,
      error: false
    }
  }
}
```

---

## Ejemplos Completos

### 1. Chatbot Simple
```typescript
// pages/api/simple-chat.ts
export async function POST(request: NextRequest) {
  const { message } = await request.json()
  
  const response = await fetch('https://api.openai.com/v1/responses', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'gpt-5-mini',
      input: [{ role: 'user', content: message }],
      reasoning: { effort: 'minimal' },
      text: { verbosity: 'low' }
    }),
  })
  
  const data = await response.json()
  const responseText = data.output?.[0]?.content?.[0]?.text || 'Sin respuesta'
  
  return NextResponse.json({ response: responseText })
}
```

### 2. Asistente de Código
```typescript
// Configuración específica para coding
const codingPrompt = `Eres un asistente de programación. Responde de forma concisa y práctica.`

const response = await fetch('/v1/responses', {
  // ... headers
  body: JSON.stringify({
    model: 'gpt-5-mini',
    input: [
      { role: 'developer', content: codingPrompt },
      { role: 'user', content: userMessage }
    ],
    reasoning: { effort: 'high' }, // Para mejor calidad de código
    text: { verbosity: 'medium' }
  })
})
```

### 3. Chatbot con Contexto
```typescript
// Mantener contexto de conversación
const buildContextualInput = (messages: Message[], newMessage: string) => {
  const systemPrompt = {
    role: 'developer',
    content: 'Eres un asistente útil y amigable para una tienda online.'
  }
  
  const conversationHistory = messages.slice(-5).map(msg => ({
    role: msg.role,
    content: msg.content
  }))
  
  return [
    systemPrompt,
    ...conversationHistory,
    { role: 'user', content: newMessage }
  ]
}
```

---

## Troubleshooting

### 1. Problemas Comunes

**"Sin respuesta"**
- ✅ Verificar formato de input: debe ser array de objetos
- ✅ Verificar extracción: `data.output[].content[].text`
- ✅ Agregar fallback a `data.output_text`

**Error 401 Unauthorized**
- ✅ API key válida y actualizada
- ✅ Variable de entorno correcta
- ✅ Restart del servidor después de cambiar .env

**Error 404 Model not found**
- ✅ Usar `gpt-5-mini` exacto (no `gpt-5` solo)
- ✅ Verificar acceso en tu cuenta OpenAI
- ✅ Probar con `gpt-4o-mini` primero

**Respuestas muy lentas**
- ✅ Usar `reasoning: { effort: 'minimal' }`
- ✅ Usar `text: { verbosity: 'low' }`
- ✅ Reducir contexto de conversación

### 2. Debug Checklist
```bash
# 1. Verificar API Key
echo $OPENAI_API_KEY | wc -c  # Debe ser >100 chars

# 2. Test directo
curl -X POST https://api.openai.com/v1/responses \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"gpt-5-mini","input":[{"role":"user","content":"test"}],"reasoning":{"effort":"minimal"}}'

# 3. Verificar logs del servidor
# Debe mostrar: ✅ API key valid, calling GPT-5-mini...
# Debe mostrar: 📡 Response status: 200
```

### 3. Logs de Debug Recomendados
```typescript
console.log('🔍 GPT-5-mini Debug:')
console.log('- API Key exists:', !!process.env.OPENAI_API_KEY)
console.log('- API Key prefix:', process.env.OPENAI_API_KEY?.substring(0, 10))
console.log('- API Key length:', process.env.OPENAI_API_KEY?.length)
console.log('- Request body:', JSON.stringify(requestBody, null, 2))
console.log('- Response status:', response.status)
console.log('- Response headers:', Object.fromEntries(response.headers.entries()))
if (!response.ok) {
  const errorText = await response.text()
  console.log('- Error details:', errorText)
}
```

---

## Mejores Prácticas

### 1. Performance
- Usar `effort: 'minimal'` para respuestas rápidas
- Limitar historial de conversación (últimos 5-10 mensajes)
- Implementar caching para preguntas frecuentes
- Usar streaming si está disponible

### 2. Seguridad
- Nunca exponer API key al frontend
- Implementar rate limiting por usuario
- Validar y sanitizar inputs del usuario
- Loggear errores pero no datos sensibles

### 3. UX
- Mostrar indicador de "escribiendo..."
- Implementar retry automático en errores temporales
- Fallback a modo demo si API falla
- Timeout razonable (30 segundos)

### 4. Monitoreo
- Trackear uso de tokens
- Monitorear tasas de error
- Alertas en fallas de API
- Métricas de tiempo de respuesta

---

## Recursos Adicionales

### 1. Enlaces Oficiales
- [Documentación GPT-5](https://platform.openai.com/docs/guides/latest-model)
- [OpenAI Cookbook GPT-5](https://cookbook.openai.com/examples/gpt-5/gpt-5_new_params_and_tools)
- [Responses API Reference](https://platform.openai.com/docs/api-reference/responses)

### 2. Herramientas de Testing
- [OpenAI Playground](https://platform.openai.com/playground)
- Postman Collection para Responses API
- Jest tests para endpoints

### 3. Migración desde GPT-4
```typescript
// GPT-4 (Chat Completions)
const gpt4Response = await openai.chat.completions.create({
  model: 'gpt-4',
  messages: [{ role: 'user', content: message }]
})
const text = gpt4Response.choices[0].message.content

// GPT-5-mini (Responses API)
const gpt5Response = await openai.responses.create({
  model: 'gpt-5-mini',
  input: [{ role: 'user', content: message }],
  reasoning: { effort: 'minimal' },
  text: { verbosity: 'low' }
})
const text = gpt5Response.output[0].content[0].text
```

---

## Changelog y Versiones

### v1.0 (Enero 2025)
- ✅ Implementación inicial funcional
- ✅ Manejo de errores básico
- ✅ Extracción correcta de respuestas
- ✅ Configuración de reasoning y verbosity

### Próximas Mejoras
- [ ] Streaming support
- [ ] Function calling
- [ ] Context-free grammar
- [ ] Advanced prompt engineering

---

**Fecha de creación:** 21 de enero 2025  
**Última actualización:** 21 de enero 2025  
**Versión:** 1.0  
**Estado:** Funcional y probado
