import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json()
    
    const apiKey = process.env.OPENAI_API_KEY
    console.log('🔍 DEBUG GPT-5-mini:')
    console.log('- API Key exists:', !!apiKey)
    console.log('- API Key length:', apiKey?.length || 0)
    console.log('- Message:', message)
    
    if (!apiKey || apiKey.length < 10) {
      console.log('❌ No API key or too short')
      return NextResponse.json({
        response: 'Demo: Tu mensaje fue: ' + message + ' (API key no configurada)',
        isDemo: true
      })
    }
    
    console.log('✅ API key valid, calling GPT-5-mini...')

    // Usar GPT-5-mini con Responses API (disponible públicamente)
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
          effort: 'minimal'
        },
        text: { 
          verbosity: 'low'
        }
      }),
    })
    
    console.log('📡 Response status:', response.status)
    
    if (!response.ok) {
      const errorText = await response.text()
      console.log('❌ API Error:', response.status, errorText)
      throw new Error(`OpenAI API error: ${response.status} ${response.statusText} - ${errorText}`)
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
    
    if (!responseText) {
      responseText = data.output_text || 'Sin respuesta'
    }
    
    return NextResponse.json({
      response: responseText,
      model: 'gpt-5-mini',
      isDemo: false,
      rawResponse: data
    })

  } catch (error: any) {
    console.error('Error en test GPT-5-mini:', error)
    return NextResponse.json({
      response: `Error: ${error.message || error}`,
      isDemo: false,
      error: true
    }, { status: 500 })
  }
}
