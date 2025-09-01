require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');

console.log('🔍 Debug variants en Supabase...');

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function debugVariants() {
  try {
    // Buscar productos abrigo
    const { data: products, error } = await supabase
      .from('products')
      .select('id, name, variants, category')
      .ilike('name', '%abrigo%');
      
    if (error) {
      console.error('❌ Error:', error.message);
      return;
    }
    
    console.log(`📦 Productos abrigo encontrados: ${products?.length || 0}`);
    
    products?.forEach(product => {
      console.log(`\n🧥 ${product.name}:`);
      console.log(`   ID: ${product.id}`);
      console.log(`   Categoria: ${product.category}`);
      console.log(`   Variants tipo: ${typeof product.variants}`);
      console.log(`   Variants es array: ${Array.isArray(product.variants)}`);
      console.log(`   Variants length: ${product.variants?.length}`);
      console.log(`   Variants raw: ${JSON.stringify(product.variants)}`);
    });
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

debugVariants();
