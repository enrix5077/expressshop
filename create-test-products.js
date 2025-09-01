// Script para crear productos de prueba
const { createClient } = require('@supabase/supabase-js')

const supabaseUrl = 'https://avzxbuzmushsejdrfecx.supabase.co'
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF2enhidXptdXNoc2VqZHJmZWN4Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NTUzODgzNiwiZXhwIjoyMDcxMTE0ODM2fQ.ykzJSYQs4HJ8X1hP2uE8RCY2DfuAcTzL6yN1V5XPRR8'

const supabase = createClient(supabaseUrl, supabaseServiceKey)

async function createTestProducts() {
  console.log('🚀 Creando productos de prueba...')

  // Primero crear un usuario de prueba y una tienda
  const testUserId = 'demo-user-id'
  const testStoreId = 'demo-store-' + Date.now()

  // Crear tienda de prueba
  const { data: store, error: storeError } = await supabase
    .from('stores')
    .insert({
      id: testStoreId,
      user_id: testUserId,
      name: 'TechStore Demo',
      slug: 'techstore-demo',
      description: 'Tienda de prueba para tecnología',
      delivery_fee: 5.00,
      accepts_delivery: true,
      plan: 'pro'
    })
    .select()
    .single()

  if (storeError) {
    console.error('❌ Error creando tienda:', storeError)
    return
  }

  console.log('✅ Tienda creada:', testStoreId)

  // Crear productos de prueba
  const products = [
    {
      store_id: testStoreId,
      name: 'Smartphone Pro',
      description: 'Teléfono inteligente de última generación',
      price: 299.99,
      image_url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400',
      stock: 50,
      is_active: true
    },
    {
      store_id: testStoreId,
      name: 'Laptop Gaming',
      description: 'Computadora portátil para juegos',
      price: 899.99,
      image_url: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400',
      stock: 25,
      is_active: true
    },
    {
      store_id: testStoreId,
      name: 'Auriculares Bluetooth',
      description: 'Auriculares inalámbricos con cancelación de ruido',
      price: 149.99,
      image_url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
      stock: 100,
      is_active: true
    }
  ]

  const { data: createdProducts, error: productsError } = await supabase
    .from('products')
    .insert(products)
    .select()

  if (productsError) {
    console.error('❌ Error creando productos:', productsError)
    return
  }

  console.log('✅ Productos creados:', createdProducts.length)
  console.log('📊 Datos de prueba listos:')
  console.log('- Store ID:', testStoreId)
  console.log('- Productos:', createdProducts.length)
  
  return { storeId: testStoreId, products: createdProducts }
}

if (require.main === module) {
  createTestProducts().then((result) => {
    console.log('✅ Test data creado exitosamente')
    process.exit(0)
  }).catch((error) => {
    console.error('❌ Error:', error)
    process.exit(1)
  })
}

module.exports = { createTestProducts }