import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function GET() {
  try {
    // 1. Verificar tiendas en memoria global (preview)
    const memoryStores = (global as any).generatedStores || new Map()
    const memoryCount = memoryStores.size
    
    console.log('🗂️ Tiendas en memoria global:', memoryCount)
    
    const memoryStoresList: any[] = []
    for (const [key, store] of memoryStores.entries()) {
      const age = Date.now() - new Date(store.created_at).getTime()
      const ageHours = Math.floor(age / (60 * 60 * 1000))
      
      memoryStoresList.push({
        id: key,
        business_name: store.business_info?.businessName || 'Sin nombre',
        status: store.status,
        created_at: store.created_at,
        expires_at: store.expires_at,
        age_hours: ageHours,
        expired: age > (2 * 60 * 60 * 1000)
      })
    }

    // 2. Verificar tiendas en base de datos
    const { data: dbStores, error, count } = await supabase
      .from('generated_stores')
      .select('*', { count: 'exact' })
      .order('created_at', { ascending: false })
      .limit(20)

    if (error) {
      console.error('Error consultando BD:', error)
    }

    const activeStores = dbStores?.filter(s => s.is_active).length || 0
    const inactiveStores = dbStores?.filter(s => !s.is_active).length || 0

    // 3. Verificar productos abrigo
    const { data: products } = await supabase
      .from('products')
      .select('id, name, variants, price, stock')
      .ilike('name', '%abrigo%')
      .limit(5)

    return NextResponse.json({
      success: true,
      timestamp: new Date().toISOString(),
      memory_stores: {
        count: memoryCount,
        stores: memoryStoresList
      },
      database_stores: {
        total_count: count || 0,
        active_stores: activeStores,
        inactive_stores: inactiveStores,
        recent_stores: dbStores?.slice(0, 10).map(store => ({
          id: store.id,
          business_name: store.business_name,
          is_active: store.is_active,
          created_at: store.created_at,
          published_at: store.published_at
        })) || []
      },
      abrigo_products: {
        count: products?.length || 0,
        products: products?.map(p => ({
          id: p.id,
          name: p.name,
          variants: p.variants,
          has_variants: !!p.variants && (Array.isArray(p.variants) ? p.variants.length > 0 : Object.keys(p.variants).length > 0)
        })) || []
      }
    })

  } catch (error) {
    console.error('Error en debug:', error)
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Error desconocido'
    }, { status: 500 })
  }
}
