import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    console.log('Testing GPT-5-mini API...')
    
    const testResponse = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-5-mini",
        input: "Responde solo: 'GPT-5-mini funciona correctamente'",
        reasoning: { effort: "minimal" },
        text: { verbosity: "low" },
      }),
    })
    
    console.log('Response status:', testResponse.status)
    console.log('Response statusText:', testResponse.statusText)
    
    if (!testResponse.ok) {
      const errorData = await testResponse.text()
      console.error('API Error:', errorData)
      return NextResponse.json({
        success: false,
        error: `API Error: ${testResponse.status} - ${testResponse.statusText}`,
        details: errorData
      })
    }
    
    const data = await testResponse.json()
    console.log('API Response:', data)
    
    return NextResponse.json({
      success: true,
      response: data.output_text,
      fullData: data
    })

  } catch (error) {
    console.error('Test error:', error)
    return NextResponse.json({
      success: false,
      error: 'Internal server error',
      details: error instanceof Error ? error.message : 'Unknown error'
    })
  }
}
