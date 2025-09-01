import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!
const supabase = createClient(supabaseUrl, supabaseServiceKey)

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    console.log('🔔 Webhook Yappy recibido:', body)

    const { orderId, paymentId, status, amount, transactionId } = body

    if (!orderId || !paymentId || !status) {
      return NextResponse.json(
        { error: 'Datos de webhook incompletos' },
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

    // Procesar según el estado del pago
    switch (status.toLowerCase()) {
      case 'completed':
      case 'success':
      case 'paid':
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
            payment_method: 'yappy',
            amount: amount || order.total_amount,
            status: 'completed',
            transaction_id: transactionId || paymentId,
            yappy_payment_id: paymentId,
            processed_at: new Date().toISOString()
          })

        console.log('✅ Pago Yappy confirmado:', orderId)
        break

      case 'failed':
      case 'cancelled':
      case 'error':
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
            payment_method: 'yappy',
            amount: amount || order.total_amount,
            status: 'failed',
            transaction_id: transactionId || paymentId,
            yappy_payment_id: paymentId,
            processed_at: new Date().toISOString()
          })

        console.log('❌ Pago Yappy fallido:', orderId)
        break

      case 'pending':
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

        console.log('⏳ Pago Yappy pendiente:', orderId)
        break
    }

    return NextResponse.json({ success: true, received: true })

  } catch (error) {
    console.error('❌ Error procesando webhook Yappy:', error)
    return NextResponse.json(
      { error: 'Error procesando webhook' },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({ message: 'Webhook Yappy endpoint active' })
}
