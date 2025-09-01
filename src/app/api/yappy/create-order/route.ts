import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!
const supabase = createClient(supabaseUrl, supabaseServiceKey)

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { orderId, amount, customerInfo, token } = body

    const YAPPY_API_URL = process.env.YAPPY_API_URL
    const YAPPY_MERCHANT_ID = process.env.YAPPY_MERCHANT_ID

    if (!YAPPY_API_URL || !YAPPY_MERCHANT_ID) {
      return NextResponse.json(
        { error: 'Configuración de Yappy incompleta' },
        { status: 500 }
      )
    }

    // Obtener información del pedido desde Supabase
    const { data: order, error: orderError } = await supabase
      .from('orders')
      .select('*, order_items(*)')
      .eq('id', orderId)
      .single()

    if (orderError || !order) {
      return NextResponse.json(
        { error: 'Pedido no encontrado' },
        { status: 404 }
      )
    }

    // Crear orden en Yappy
    const yappyPayload = {
      merchantId: YAPPY_MERCHANT_ID,
      orderId: orderId,
      amount: amount.toFixed(2),
      currency: 'USD',
      description: `Pedido ExpressShop #${orderId}`,
      customer: {
        name: customerInfo.name,
        email: customerInfo.email,
        phone: customerInfo.phone
      },
      items: order.order_items.map((item: any) => ({
        name: item.product_name,
        quantity: item.quantity,
        price: item.price.toFixed(2)
      })),
      returnUrl: `${process.env.NEXT_PUBLIC_APP_URL}/tienda?payment=success&order=${orderId}`,
      cancelUrl: `${process.env.NEXT_PUBLIC_APP_URL}/tienda?payment=cancelled&order=${orderId}`,
      notificationUrl: `${process.env.NEXT_PUBLIC_APP_URL}/api/webhooks/yappy`
    }

    const response = await fetch(`${YAPPY_API_URL}/payments/payment-wc`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(yappyPayload)
    })

    const yappyResponse = await response.json()

    if (response.ok) {
      // Actualizar pedido con información de Yappy
      await supabase
        .from('orders')
        .update({
          payment_method: 'yappy',
          yappy_payment_id: yappyResponse.paymentId,
          status: 'pending_payment'
        })
        .eq('id', orderId)

      return NextResponse.json({
        success: true,
        paymentId: yappyResponse.paymentId,
        paymentUrl: yappyResponse.paymentUrl,
        orderId: orderId
      })

    } else {
      console.error('❌ Error creando orden Yappy:', yappyResponse)
      return NextResponse.json(
        { error: 'Error creando orden en Yappy', details: yappyResponse },
        { status: 400 }
      )
    }

  } catch (error) {
    console.error('❌ Error en create-order Yappy:', error)
    return NextResponse.json(
      { error: 'Error interno creando orden Yappy' },
      { status: 500 }
    )
  }
}
