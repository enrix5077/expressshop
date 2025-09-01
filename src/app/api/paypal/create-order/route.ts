import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!
const supabase = createClient(supabaseUrl, supabaseServiceKey)

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { orderId } = body

    const PAYPAL_CLIENT_ID = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID
    const PAYPAL_CLIENT_SECRET = process.env.PAYPAL_CLIENT_SECRET
    const PAYPAL_API_URL = process.env.PAYPAL_API_URL || 'https://api-m.sandbox.paypal.com'

    if (!PAYPAL_CLIENT_ID || !PAYPAL_CLIENT_SECRET) {
      return NextResponse.json(
        { error: 'Configuración de PayPal incompleta' },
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

    // Obtener token de acceso de PayPal
    const authResponse = await fetch(`${PAYPAL_API_URL}/v1/oauth2/token`, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Accept-Language': 'en_US',
        'Authorization': `Basic ${Buffer.from(`${PAYPAL_CLIENT_ID}:${PAYPAL_CLIENT_SECRET}`).toString('base64')}`,
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: 'grant_type=client_credentials'
    })

    const authData = await authResponse.json()

    if (!authResponse.ok) {
      console.error('❌ Error autenticando con PayPal:', authData)
      return NextResponse.json(
        { error: 'Error de autenticación con PayPal' },
        { status: 400 }
      )
    }

    // Crear orden en PayPal
    const paypalOrderPayload = {
      intent: 'CAPTURE',
      purchase_units: [{
        reference_id: orderId,
        amount: {
          currency_code: 'USD',
          value: order.total_amount.toFixed(2),
          breakdown: {
            item_total: {
              currency_code: 'USD',
              value: order.total_amount.toFixed(2)
            }
          }
        },
        items: order.order_items.map((item: any) => ({
          name: item.product_name || `Producto ${item.product_id}`,
          quantity: item.quantity.toString(),
          unit_amount: {
            currency_code: 'USD',
            value: item.unit_price.toFixed(2)
          }
        })),
        description: `Pedido ExpressShop #${orderId}`,
        custom_id: orderId,
        soft_descriptor: 'ExpressShop'
      }],
      application_context: {
        return_url: `${process.env.NEXT_PUBLIC_APP_URL}/?payment=success&order=${orderId}`,
        cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/?payment=cancelled&order=${orderId}`,
        brand_name: 'ExpressShop',
        locale: 'es-PA',
        landing_page: 'BILLING',
        user_action: 'PAY_NOW'
      }
    }

    const orderResponse = await fetch(`${PAYPAL_API_URL}/v2/checkout/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${authData.access_token}`,
        'PayPal-Request-Id': `${orderId}-${Date.now()}`
      },
      body: JSON.stringify(paypalOrderPayload)
    })

    const paypalOrder = await orderResponse.json()

    if (orderResponse.ok) {
      // Actualizar pedido con información de PayPal
      await supabase
        .from('orders')
        .update({
          payment_method: 'paypal',
          paypal_order_id: paypalOrder.id,
          status: 'pending_payment'
        })
        .eq('id', orderId)

      return NextResponse.json({
        success: true,
        paypalOrderId: paypalOrder.id,
        orderId: orderId
      })

    } else {
      console.error('❌ Error creando orden PayPal:', paypalOrder)
      return NextResponse.json(
        { error: 'Error creando orden en PayPal', details: paypalOrder },
        { status: 400 }
      )
    }

  } catch (error) {
    console.error('❌ Error en create-order PayPal:', error)
    return NextResponse.json(
      { error: 'Error interno creando orden PayPal' },
      { status: 500 }
    )
  }
}
