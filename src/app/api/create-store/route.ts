import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

// Initialize Supabase client with service role key to bypass RLS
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

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, storeName, storeSlug, email } = body

    // Validate required fields
    if (!userId || !storeName || !storeSlug || !email) {
      return NextResponse.json(
        { error: 'Missing required fields: userId, storeName, storeSlug, email' },
        { status: 400 }
      )
    }

    console.log('Creating store for user:', userId, 'with name:', storeName)

    // Create store in database using service role (bypasses RLS)
    const { data: storeData, error: storeError } = await supabase
      .from('stores')
      .insert([
        {
          id: userId,
          name: storeName,
          slug: storeSlug,
          user_id: userId,
          plan: 'starter',
          description: `Tienda online de ${storeName}`,
          contact_email: email
        }
      ])
      .select()
      .single()

    if (storeError) {
      console.error('Database error creating store:', storeError)
      return NextResponse.json(
        { error: `Database error: ${storeError.message}` },
        { status: 500 }
      )
    }

    console.log('Store created successfully:', storeData)

    return NextResponse.json({
      success: true,
      store: storeData,
      message: 'Store created successfully'
    })

  } catch (error) {
    console.error('API error creating store:', error)
    return NextResponse.json(
      { error: `Server error: ${error instanceof Error ? error.message : 'Unknown error'}` },
      { status: 500 }
    )
  }
}
