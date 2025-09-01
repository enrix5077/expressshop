import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

export async function GET() {
  try {
    const admin = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    )

    // Test simple insert
    const testStore = {
      store_id: 'debug-test-' + Date.now(),
      user_id: null,
      business_info: { name: 'Debug Test' },
      schema: { test: true },
      enriched_products: [],
      status: 'completed'
    }

    const { data, error } = await admin
      .from('generated_stores')
      .insert(testStore)
      .select('store_id')
      .single()

    if (error) {
      return NextResponse.json({
        success: false,
        error: 'Database insert failed',
        details: error
      })
    }

    return NextResponse.json({
      success: true,
      message: 'Database test successful',
      insertedStore: data.store_id
    })

  } catch (error: any) {
    return NextResponse.json({
      success: false,
      error: error.message
    })
  }
}
