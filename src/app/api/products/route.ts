import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

export async function GET(request: NextRequest) {
  try {
    // Cliente Supabase para consultar productos
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    )

    console.log('🔍 Consultando todos los productos activos...')

    // Consultar TODOS los productos activos (sin filtrar por usuario)
    // Esto permitirá encontrar los productos existentes en el dashboard
    let { data: products, error } = await supabase
      .from('products')
      .select('id, name, description, price, category, stock, is_active, created_at, store_id, variants, image_url, images')
      .eq('is_active', true)
      .order('created_at', { ascending: false })

    // Si hay error con variants, intentar sin esa columna
    if (error && error.message?.includes('variants')) {
      console.log('⚠️ Columna variants no existe, consultando sin ella...')
      const fallback = await supabase
        .from('products')
        .select('id, name, description, price, category, stock, is_active, created_at, store_id, image_url, images')
        .eq('is_active', true)
        .order('created_at', { ascending: false })
      
      products = fallback.data?.map(p => ({ ...p, variants: null })) || null
      error = fallback.error
    }

    if (error) {
      console.error('❌ Error consultando productos:', error)
      return NextResponse.json({ 
        success: false, 
        error: 'Error consultando productos', 
        products: [] 
      })
    }

    console.log('✅ Productos encontrados:', products?.length || 0)
    
    // Log algunos productos para debug
    if (products && products.length > 0) {
      console.log('📦 Primeros productos:', products.slice(0, 3).map(p => ({ name: p.name, price: p.price, store_id: p.store_id })))
    }

    return NextResponse.json({
      success: true,
      products: products || [],
      count: products?.length || 0,
      debug: {
        total_found: products?.length || 0,
        query_filters: 'is_active = true',
        timestamp: new Date().toISOString()
      }
    })

  } catch (error) {
    console.error('❌ Error en API productos:', error)
    return NextResponse.json({ 
      success: false, 
      error: 'Error interno del servidor',
      products: [] 
    }, { status: 500 })
  }
}
