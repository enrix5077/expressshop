import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const YAPPY_API_URL = process.env.YAPPY_API_URL
    const YAPPY_MERCHANT_ID = process.env.YAPPY_MERCHANT_ID
    const YAPPY_SECRET_KEY = process.env.YAPPY_SECRET_KEY

    if (!YAPPY_API_URL || !YAPPY_MERCHANT_ID || !YAPPY_SECRET_KEY) {
      return NextResponse.json(
        { error: 'Configuración de Yappy incompleta' },
        { status: 500 }
      )
    }

    // Validar comercio con Yappy API
    const response = await fetch(`${YAPPY_API_URL}/payments/validate/merchant`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        merchantId: YAPPY_MERCHANT_ID,
        secretKey: YAPPY_SECRET_KEY
      })
    })

    const data = await response.json()

    if (response.ok) {
      return NextResponse.json({
        success: true,
        token: data.token,
        merchantId: YAPPY_MERCHANT_ID
      })
    } else {
      return NextResponse.json(
        { error: 'Error validando comercio Yappy', details: data },
        { status: 400 }
      )
    }

  } catch (error) {
    console.error('❌ Error en validación Yappy:', error)
    return NextResponse.json(
      { error: 'Error interno validando Yappy' },
      { status: 500 }
    )
  }
}
