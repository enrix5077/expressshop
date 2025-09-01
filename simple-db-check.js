const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  'https://avzxbuzmushsejdrfecx.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF2enhidXptdXNoc2VqZHJmZWN4Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NTUzODgzNiwiZXhwIjoyMDcxMTE0ODM2fQ.VSFAW4rUqCgKAHCny7FKhut04aMmHqpZe-glrwjjTng'
);

async function main() {
  console.log('🔍 VERIFICACIÓN RÁPIDA DE TIENDAS');
  console.log('================================\n');

  // 1. Contar tiendas generadas
  const { count, error } = await supabase
    .from('generated_stores')
    .select('*', { count: 'exact', head: true });

  if (error) {
    console.log('❌ Error:', error.message);
    return;
  }

  console.log(`📊 Total de tiendas en BD: ${count || 0}`);

  // 2. Obtener detalles de las tiendas
  const { data: stores } = await supabase
    .from('generated_stores')
    .select('id, business_name, is_active, created_at, published_at')
    .order('created_at', { ascending: false })
    .limit(10);

  if (stores && stores.length > 0) {
    const active = stores.filter(s => s.is_active).length;
    const inactive = stores.filter(s => !s.is_active).length;
    
    console.log(`✅ Tiendas activas (publicadas): ${active}`);
    console.log(`❌ Tiendas inactivas (no publicadas): ${inactive}\n`);

    console.log('📋 ÚLTIMAS 10 TIENDAS:');
    stores.forEach((store, i) => {
      const status = store.is_active ? '✅ ACTIVA' : '❌ INACTIVA';
      const published = store.published_at ? new Date(store.published_at).toLocaleString() : 'No publicada';
      console.log(`${i + 1}. ${store.business_name || 'Sin nombre'} - ${status}`);
      console.log(`   Creada: ${new Date(store.created_at).toLocaleString()}`);
      console.log(`   Publicada: ${published}\n`);
    });
  }

  // 3. Verificar productos abrigo
  console.log('🧥 VERIFICANDO PRODUCTOS ABRIGO:');
  const { data: products } = await supabase
    .from('products')
    .select('id, name, variants, price, stock')
    .ilike('name', '%abrigo%');

  if (products && products.length > 0) {
    console.log(`\n👕 Encontrados ${products.length} productos abrigo:`);
    products.forEach(product => {
      console.log(`- ${product.name} (ID: ${product.id})`);
      console.log(`  Variants: ${product.variants ? JSON.stringify(product.variants) : 'SIN VARIANTS'}`);
      console.log(`  Precio: $${product.price}, Stock: ${product.stock}\n`);
    });
  } else {
    console.log('❌ No se encontraron productos abrigo');
  }

  process.exit(0);
}

main().catch(console.error);
