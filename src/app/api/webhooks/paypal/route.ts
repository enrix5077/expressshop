import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!
const supabase = createClient(supabaseUrl, supabaseServiceKey)

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    console.log('🔔 Webhook PayPal recibido:', body)

    const { event_type, resource } = body

    if (!event_type || !resource) {
      return NextResponse.json(
        { error: 'Datos de webhook incompletos' },
        { status: 400 }
      )
    }

    // Extraer order ID del resource
    let orderId = null
    if (resource.custom_id) {
      orderId = resource.custom_id
    } else if (resource.purchase_units && resource.purchase_units[0]?.reference_id) {
      orderId = resource.purchase_units[0].reference_id
    }

    if (!orderId) {
      console.error('❌ No se pudo extraer order ID del webhook PayPal')
      return NextResponse.json(
        { error: 'Order ID no encontrado en webhook' },
        { status: 400 }
      )
    }

    // Verificar que el pedido existe
    const { data: order, error: orderError } = await supabase
      .from('orders')
      .select('*')
      .eq('id', orderId)
      .single()

    if (orderError || !order) {
      console.error('❌ Pedido no encontrado:', orderId)
      return NextResponse.json(
        { error: 'Pedido no encontrado' },
        { status: 404 }
      )
    }

    // Procesar según el tipo de evento
    switch (event_type) {
      case 'CHECKOUT.ORDER.APPROVED':
      case 'PAYMENT.CAPTURE.COMPLETED':
        // Pago exitoso
        await supabase
          .from('orders')
          .update({ 
            status: 'paid',
            payment_status: 'completed',
            updated_at: new Date().toISOString()
          })
          .eq('id', orderId)

        // Crear registro de pago
        await supabase
          .from('payments')
          .insert({
            order_id: orderId,
            payment_method: 'paypal',
            amount: order.total_amount,
            status: 'completed',
            transaction_id: resource.id,
            paypal_order_id: resource.id,
            processed_at: new Date().toISOString()
          })

        console.log('✅ Pago PayPal confirmado:', orderId)
        break

      case 'PAYMENT.CAPTURE.DENIED':
      case 'CHECKOUT.ORDER.VOIDED':
        // Pago fallido
        await supabase
          .from('orders')
          .update({ 
            status: 'failed',
            payment_status: 'failed',
            updated_at: new Date().toISOString()
          })
          .eq('id', orderId)

        // Crear registro de pago fallido
        await supabase
          .from('payments')
          .insert({
            order_id: orderId,
            payment_method: 'paypal',
            amount: order.total_amount,
            status: 'failed',
            transaction_id: resource.id,
            paypal_order_id: resource.id,
            processed_at: new Date().toISOString()
          })

        console.log('❌ Pago PayPal fallido:', orderId)
        break

      case 'CHECKOUT.ORDER.CREATED':
      default:
        // Pago pendiente
        await supabase
          .from('orders')
          .update({ 
            status: 'pending_payment',
            payment_status: 'pending',
            updated_at: new Date().toISOString()
          })
          .eq('id', orderId)

        console.log('⏳ Pago PayPal pendiente:', orderId)
        break
    }

    return NextResponse.json({ success: true, received: true })

  } catch (error) {
    console.error('❌ Error procesando webhook PayPal:', error)
    return NextResponse.json(
      { error: 'Error procesando webhook' },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({ message: 'Webhook PayPal endpoint active' })
}
