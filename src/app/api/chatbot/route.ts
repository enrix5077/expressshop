import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

export async function POST(request: NextRequest) {
  try {
    const { message, storeId, storeName, products, context, chatbotConfig } = await request.json()

    // Cliente Supabase para consultar productos automáticamente
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    )

    // Consultar configuración del chatbot guardada en la base de datos
    let finalChatbotConfig = chatbotConfig
    if (storeId) {
      console.log('🔍 Consultando configuración del chatbot para tienda:', storeId)
      
      const { data: savedConfig, error: configError } = await supabase
        .from('chatbot_configurations')
        .select('*')
        .eq('store_id', storeId)
        .single()

      if (configError) {
        console.error('❌ Error consultando configuración:', configError)
      } else if (savedConfig) {
        finalChatbotConfig = savedConfig
        console.log('✅ Configuración cargada desde BD:', savedConfig.personality)
      }
    }

    // Auto-detectar productos si está habilitado en configuración
    let finalProducts = products || []
    if (finalChatbotConfig?.auto_detect_products && storeId) {
      console.log('🔍 Auto-detectando productos para tienda:', storeId)
      
      const { data: dbProducts, error } = await supabase
        .from('products')
        .select('id, name, description, price, category, stock, is_active')
        .eq('store_id', storeId)
        .eq('is_active', true)
        .order('created_at', { ascending: false })

      if (error) {
        console.error('❌ Error consultando productos:', error)
      } else if (dbProducts && dbProducts.length > 0) {
        finalProducts = dbProducts
        console.log('✅ Productos auto-detectados:', dbProducts.length)
      }
    }

    // Verificar API key
    const apiKey = process.env.OPENAI_API_KEY
    
    // En modo demo, usar respuestas simuladas
    if (!apiKey || apiKey === 'demo-key' || apiKey.length < 10) {
      return NextResponse.json({
        response: await generateDemoResponse(message, storeName, finalProducts, chatbotConfig)
      })
    }

    // Crear contexto personalizado basado en la configuración del chatbot
    const personalityPrompts = {
      friendly: 'Eres muy amigable y cálido. Siempre saludas con entusiasmo y usas emojis. Tu tono es acogedor y personal.',
      professional: 'Eres profesional y eficiente. Mantienes un tono formal pero servicial. Te enfocas en brindar información precisa y útil.',
      casual: 'Eres casual y relajado. Hablas de manera informal, como un amigo. Usas expresiones coloquiales y eres muy cercano.',
      expert: 'Eres un experto en el tema. Brindas información detallada y educativa. Explicas conceptos de manera clara y completa.'
    }

    const personality = finalChatbotConfig?.personality || 'friendly'
    const businessInfo = finalChatbotConfig?.business_info || ''
    const productInfo = finalChatbotConfig?.product_info || ''
    const faqData = finalChatbotConfig?.faq_data || ''
    const customInstructions = finalChatbotConfig?.custom_instructions || ''
    const welcomeMessage = finalChatbotConfig?.welcome_message || '¡Hola! ¿En qué puedo ayudarte?'

    const systemPrompt = `Eres un asistente virtual especializado para ${storeName}, una tienda online.

PERSONALIDAD:
${personalityPrompts[personality as keyof typeof personalityPrompts]}

INFORMACIÓN DE LA TIENDA:
- Nombre: ${storeName}
- Productos disponibles: ${finalProducts?.map((p: any) => `${p.name} ($${p.price}) - ${p.description || 'Sin descripción'} ${p.stock ? `(Stock: ${p.stock})` : ''}`).join('\n  ') || 'Variedad de productos'}

${businessInfo ? `INFORMACIÓN DEL NEGOCIO:
${businessInfo}` : ''}

${productInfo ? `INFORMACIÓN DE PRODUCTOS:
${productInfo}` : ''}

${faqData ? `PREGUNTAS FRECUENTES:
${faqData}` : ''}

INSTRUCCIONES BÁSICAS:
- Responde siempre en español
- Ayuda con consultas sobre productos, precios, envíos y pagos
- Si no sabes algo específico, ofrece contactar al equipo de la tienda
- Mantén respuestas concisas pero informativas
- Promociona los productos cuando sea relevante

${customInstructions ? `INSTRUCCIONES PERSONALIZADAS:
${customInstructions}` : ''}

MÉTODOS DE PAGO DISPONIBLES:
- Yappy (Panamá)
- Nequi (Colombia) 
- PayPal y Payoneer (próximamente)

OPCIONES DE ENTREGA:
- Retiro en tienda (gratis)
- Delivery a domicilio (desde $3.50)

Responde a la consulta del cliente de manera útil y orientada a la venta.`

    const fullPrompt = systemPrompt

    // Usar GPT-5-mini con Responses API según la documentación oficial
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
            role: 'developer',
            content: fullPrompt
          },
          {
            role: 'user',
            content: message
          }
        ],
        reasoning: { 
          effort: 'minimal' // Para máxima velocidad según documentación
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
    
    const chatData = await response.json()
    console.log('📝 Response data:', JSON.stringify(chatData, null, 2))
    
    // Extraer texto según documentación oficial GPT-5-mini
    let chatResponse = ""
    if (chatData.output) {
      for (const item of chatData.output) {
        if (item.content) {
          for (const content of item.content) {
            if (content.text) {
              chatResponse += content.text
            }
          }
        }
      }
    }
    
    // Fallback si la estructura cambia
    if (!chatResponse) {
      chatResponse = chatData.output_text || 'Lo siento, no pude procesar tu consulta. ¿Podrías intentar de nuevo?'
    }

    return NextResponse.json({ response: chatResponse })

  } catch (error) {
    console.error('Error en chatbot API:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}

async function generateDemoResponse(message: string, storeName: string, products: any[], chatbotConfig?: any): Promise<string> {
  const lowerMessage = message.toLowerCase()
  
  // Respuestas inteligentes basadas en palabras clave
  if (lowerMessage.includes('producto') || lowerMessage.includes('que venden') || lowerMessage.includes('catálogo')) {
    if (products && products.length > 0) {
      const productList = products.slice(0, 3).map(p => `• ${p.name} - $${p.price}`).join('\n')
      return `¡Hola! En ${storeName} tenemos estos productos destacados:\n\n${productList}\n\n¿Te interesa alguno en particular? 😊`
    }
    return `¡Hola! En ${storeName} tenemos una gran variedad de productos. ¿Hay algo específico que estés buscando? 🛍️`
  }

  if (lowerMessage.includes('precio') || lowerMessage.includes('costo') || lowerMessage.includes('cuánto')) {
    return `Los precios varían según el producto. ¿Podrías decirme qué producto te interesa para darte el precio exacto? 💰`
  }

  if (lowerMessage.includes('envío') || lowerMessage.includes('delivery') || lowerMessage.includes('entrega')) {
    return `En ${storeName} ofrecemos:\n\n🏪 Retiro en tienda - Gratis\n🚚 Delivery a domicilio - Desde $3.50\n\n¿Cuál prefieres?`
  }

  if (lowerMessage.includes('pago') || lowerMessage.includes('pagar') || lowerMessage.includes('tarjeta')) {
    return `Aceptamos varios métodos de pago:\n\n📱 Yappy\n💳 Nequi\n💳 Tarjetas de crédito/débito\n\n¡Elige el que más te convenga! 😊`
  }

  if (lowerMessage.includes('horario') || lowerMessage.includes('abierto') || lowerMessage.includes('hora')) {
    return `Nuestros horarios de atención son:\n\n🕐 Lunes a Viernes: 8:00 AM - 8:00 PM\n🕐 Sábados: 9:00 AM - 6:00 PM\n🕐 Domingos: 10:00 AM - 4:00 PM\n\n¡Te esperamos! 😊`
  }

  if (lowerMessage.includes('ubicación') || lowerMessage.includes('dirección') || lowerMessage.includes('dónde')) {
    return `Puedes encontrarnos en nuestra tienda física o hacer pedidos online. ¿Prefieres venir a visitarnos o que te enviemos tu pedido? 📍`
  }

  if (lowerMessage.includes('hola') || lowerMessage.includes('buenos') || lowerMessage.includes('buenas')) {
    return `¡Hola! 👋 Bienvenido a ${storeName}. Soy tu asistente virtual y estoy aquí para ayudarte. ¿En qué puedo asistirte hoy?`
  }

  if (lowerMessage.includes('gracias') || lowerMessage.includes('thank')) {
    return `¡De nada! 😊 Fue un placer ayudarte. Si tienes más preguntas sobre ${storeName}, no dudes en preguntarme.`
  }

  // Respuesta por defecto inteligente
  const responses = [
    `¡Interesante pregunta! En ${storeName} estamos aquí para ayudarte. ¿Podrías darme más detalles sobre lo que necesitas? 🤔`,
    `Perfecto, estoy aquí para ayudarte con ${storeName}. ¿Hay algo específico sobre nuestros productos o servicios que te gustaría saber? 😊`,
    `¡Claro que sí! Cuéntame más sobre lo que estás buscando en ${storeName} y te ayudo a encontrar la mejor opción. 🛍️`,
    `Entiendo tu consulta. ¿Te gustaría que te muestre nuestros productos más populares o tienes algo específico en mente? ✨`
  ]
  
  return responses[Math.floor(Math.random() * responses.length)]
}
