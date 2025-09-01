import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { ChatbotGenerationRequest, generateChatbotPrompt } from '@/lib/chatbot-generator'

export async function POST(request: NextRequest) {
  try {
    const admin = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    )

    const body: ChatbotGenerationRequest = await request.json()
    const { businessInfo, products, preferences } = body

    console.log('🤖 Chatbot Generator - Generando chatbot contextual...')
    console.log('📊 Negocio:', businessInfo.name, '- Industria:', businessInfo.industry)

    // 1. Generar prompt especializado con template
    const chatbotPrompt = generateChatbotPrompt(body)

    // 2. Generar configuración del chatbot con GPT-5-mini
    const chatbotResponse = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-5-mini",
        input: chatbotPrompt,
        text: {
          format: { type: "json_object" },
          verbosity: "high"
        },
        reasoning: { effort: "medium" }
      })
    })

    if (!chatbotResponse.ok) {
      console.error('❌ Error generando chatbot:', chatbotResponse.statusText)
      throw new Error(`Chatbot generation failed: ${chatbotResponse.statusText}`)
    }

    const chatbotData = await chatbotResponse.json()
    const chatbotConfig = JSON.parse(chatbotData.output_text)

    // 3. Crear esquema completo del chatbot
    const completeChatbotConfig = {
      id: `chatbot_${Date.now()}`,
      businessInfo: {
        name: businessInfo.name,
        industry: businessInfo.industry,
        description: businessInfo.description,
        location: businessInfo.location,
        services: businessInfo.keyServices || [],
        hours: businessInfo.hours || 'Lunes a Viernes: 9:00 AM - 6:00 PM',
        contact: businessInfo.contact || {}
      },
      personality: {
        name: chatbotConfig.personality?.name || `Asistente de ${businessInfo.name}`,
        tone: chatbotConfig.personality?.tone || 'Profesional y servicial',
        greeting: chatbotConfig.personality?.greeting || `¡Hola! Soy el asistente virtual de ${businessInfo.name}. ¿En qué puedo ayudarle?`,
        expertise: chatbotConfig.personality?.expertise || [businessInfo.industry, 'Atención al cliente', 'Productos'],
        quickActions: chatbotConfig.personality?.quickActions || []
      },
      knowledgeBase: {
        products: chatbotConfig.knowledgeBase?.products || products || [],
        services: chatbotConfig.knowledgeBase?.services || [],
        faqs: chatbotConfig.knowledgeBase?.faqs || [
          {
            question: "¿Cuáles son sus horarios de atención?",
            answer: businessInfo.hours || "Estamos disponibles de Lunes a Viernes de 9:00 AM a 6:00 PM"
          },
          {
            question: "¿Cómo puedo contactarlos?",
            answer: `Puedes contactarnos por WhatsApp: ${businessInfo.contact?.whatsapp || 'Por definir'}, teléfono: ${businessInfo.contact?.phone || 'Por definir'} o email: ${businessInfo.contact?.email || 'Por definir'}`
          }
        ],
        policies: chatbotConfig.knowledgeBase?.policies || {}
      },
      responsePatterns: chatbotConfig.responsePatterns || {},
      metadata: {
        industry: businessInfo.industry,
        createdAt: new Date().toISOString(),
        version: '1.0.0'
      }
    }

    // 4. Guardar configuración del chatbot en Supabase
    const { data: savedChatbot, error: saveError } = await admin
      .from('chatbots')
      .insert({
        id: completeChatbotConfig.id,
        business_name: businessInfo.name,
        industry: businessInfo.industry,
        config: completeChatbotConfig,
        status: 'generated',
        user_id: 'demo-user-id', // En producción usar auth real
        created_at: new Date().toISOString()
      })
      .select()
      .single()

    if (saveError) {
      console.error('❌ Error guardando chatbot:', saveError)
      throw new Error(`Failed to save chatbot: ${saveError.message}`)
    }

    console.log('✅ Chatbot generado exitosamente:', completeChatbotConfig.id)

    return NextResponse.json({
      success: true,
      chatbot: completeChatbotConfig,
      message: `¡Chatbot "${completeChatbotConfig.personality.name}" generado exitosamente!`
    })

  } catch (error) {
    console.error('❌ Error en generación de chatbot:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: error instanceof Error ? error.message : 'Error desconocido',
        message: 'Error generando chatbot. Por favor intente nuevamente.'
      },
      { status: 500 }
    )
  }
}

// GET - Obtener chatbots del usuario
export async function GET(request: NextRequest) {
  try {
    const admin = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    )

    const { data: chatbots, error } = await admin
      .from('chatbots')
      .select('*')
      .eq('user_id', 'demo-user-id') // En producción usar auth real
      .order('created_at', { ascending: false })

    if (error) {
      throw new Error(`Failed to fetch chatbots: ${error.message}`)
    }

    return NextResponse.json({
      success: true,
      chatbots: chatbots || []
    })

  } catch (error) {
    console.error('❌ Error obteniendo chatbots:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: error instanceof Error ? error.message : 'Error desconocido'
      },
      { status: 500 }
    )
  }
}
