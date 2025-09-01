import { NextRequest, NextResponse } from 'next/server'
import { createSupabaseClient } from '@/lib/supabase'

export async function GET(
  request: NextRequest,
  { params }: { params: { storeId: string } }
) {
  try {
    const { storeId } = params

    console.log('🔍 Cargando tienda:', storeId)

    // 1. PRIMERO: Buscar en memoria global (datos reales generados)
    if ((global as any).generatedStores && (global as any).generatedStores.has(storeId)) {
      const realStore = (global as any).generatedStores.get(storeId)
      console.log('✅ Datos REALES encontrados en memoria:', realStore.business_info?.name)
      return NextResponse.json(realStore)
    }

    // Schema completo con datos para testing
    const defaultSchema = {
      designTokens: {
        colors: {
          primary: '#4AA3FF',
          secondary: '#FFB6C1', 
          accent: '#FFD166',
          background: '#ffffff',
          surface: '#f8fafc',
          text: '#1f2937'
        },
        typography: 'Inter, sans-serif',
        spacing: 'normal',
        animations: 'smooth'
      },
      sections: [
        {
          type: 'hero',
          title: 'Bienvenido a TechStore',
          content: {
            headline: 'Tecnología que une familias',
            subheadline: 'Productos seleccionados especialmente para crear momentos especiales',
            ctaText: 'Ver Productos'
          }
        },
        {
          type: 'products',
          content: {
            title: 'Nuestros Productos',
            subtitle: 'Calidad y tecnología de vanguardia'
          }
        },
        {
          type: 'testimonials',
          content: {
            testimonials: [
              {
                name: 'María González',
                text: 'Excelente servicio y productos de calidad',
                rating: 5
              },
              {
                name: 'Carlos Rodriguez',
                text: 'Muy satisfecho con mi compra, llegó rápido',
                rating: 5
              }
            ]
          }
        }
      ],
      business_info: {
        name: 'TechStore Pro',
        location: 'Ciudad de Panamá',
        description: 'Tu tienda de tecnología de confianza'
      }
    }

    // Función para obtener productos reales del usuario
    const getUserProducts = async (userStoreId: string) => {
      try {
        const { data: products, error } = await supabase
          .from('products')
          .select('*')
          .eq('store_id', userStoreId)
          .eq('is_active', true)
          .order('created_at', { ascending: false })

        if (error) {
          console.error('Error cargando productos del usuario:', error)
          return []
        }

        return products || []
      } catch (error) {
        console.error('Error obteniendo productos:', error)
        return []
      }
    }

    // 1. PRIMERO: Intentar obtener datos reales de generated_stores
    const supabase = createSupabaseClient()
    try {
      const { data: generatedStore, error: generatedError } = await supabase
        .from('generated_stores')
        .select('*')
        .eq('store_id', storeId)
        .single()

      if (!generatedError && generatedStore) {
        console.log('✅ Datos de generated_stores encontrados:', generatedStore.business_info?.name)
        return NextResponse.json({
          id: generatedStore.id,
          store_id: generatedStore.store_id,
          business_info: generatedStore.business_info,
          schema: generatedStore.schema,
          enriched_products: generatedStore.enriched_products || [],
          status: generatedStore.status || 'completed',
          is_active: generatedStore.is_active || true
        })
      }

      // 2. SEGUNDO: Buscar en tabla stores como fallback
      const { data: storeData, error: storeError } = await supabase
        .from('stores')
        .select('*')
        .eq('id', storeId)
        .single()

      if (!storeError && storeData) {
        console.log('✅ Datos de stores encontrados:', storeData.name)
        
        // Obtener productos reales del usuario
        const userProducts = await getUserProducts(storeData.id)
        
        return NextResponse.json({
          id: storeData.id,
          store_id: storeData.id,
          business_info: {
            name: storeData.name || 'Mi Tienda',
            description: storeData.description || 'Tienda generada por IA',
            industry: 'Tecnología',
            location: 'Online'
          },
          schema: storeData.schema || defaultSchema,
          enriched_products: userProducts,
          status: 'completed',
          is_active: true
        })
      }
    } catch (error) {
      console.log('⚠️ Error BD:', error instanceof Error ? error.message : String(error))
    }

    // 3. FALLBACK: Sin productos (tienda vacía)
    console.log('📦 Generando tienda demo para preview:', storeId)
    return NextResponse.json({
      id: storeId,
      store_id: storeId,
      business_info: {
        name: 'Mi Tienda Generada',
        description: 'Tienda creada con IA - Vista previa funcional',
        industry: 'Tecnología',
        location: 'Online'
      },
      schema: defaultSchema,
      enriched_products: [], // Sin productos mock
      status: 'completed',
      is_active: true
    })
  } catch (error) {
    console.error('Error in generated-stores API:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { storeId: string } }
) {
  try {
    const { storeId } = params
    const body = await request.json()
    const supabase = createSupabaseClient()

    // Get current user
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json(
        { error: 'No autorizado' },
        { status: 401 }
      )
    }

    // Update the generated store
    const { data: store, error } = await supabase
      .from('generated_stores')
      .update({
        schema: body.schema,
        enriched_products: body.enriched_products,
        business_info: body.business_info,
        is_active: body.is_active,
        published_at: body.is_active ? new Date().toISOString() : null,
        updated_at: new Date().toISOString()
      })
      .eq('store_id', storeId)
      .eq('user_id', user.id)
      .select()
      .single()

    if (error) {
      console.error('Error updating generated store:', error)
      return NextResponse.json(
        { error: 'Error actualizando tienda' },
        { status: 500 }
      )
    }

    return NextResponse.json(store)
  } catch (error) {
    console.error('Error in generated-stores PUT API:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { storeId: string } }
) {
  try {
    const { storeId } = params
    console.log('🗑️ DELETE no implementado para:', storeId)
    return NextResponse.json({ message: 'DELETE no implementado' }, { status: 501 })
  } catch (error) {
    return NextResponse.json({ error: 'Error' }, { status: 500 })
  }
}
