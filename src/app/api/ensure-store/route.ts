import { createClient } from '@supabase/supabase-js'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const { userId } = await request.json()
    
    if (!userId) {
      return NextResponse.json({ error: 'User ID requerido' }, { status: 400 })
    }

    // Usar service role para bypass RLS
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false
        }
      }
    )

    // Usar RPC para bypass completo de RLS
    const { data, error } = await supabase
      .rpc('ensure_user_store', {
        p_user_id: userId,
        p_store_name: 'Mi Tienda',
        p_store_description: 'Mi tienda online'
      })

    if (error) {
      console.error('Error creando tienda:', error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ storeId: data })
  } catch (error) {
    console.error('Error en ensure-store:', error)
    return NextResponse.json({ error: 'Error interno' }, { status: 500 })
  }
}
