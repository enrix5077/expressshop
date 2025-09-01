require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');

console.log('🔧 Env loaded, URL:', process.env.NEXT_PUBLIC_SUPABASE_URL?.slice(0, 30) + '...');

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function checkVariantsData() {
  try {
    console.log('🔍 Verificando datos de variants en Supabase...');
    
    // Buscar productos con variants
    const { data: products, error } = await supabase
      .from('products')
      .select('id, name, variants')
      .not('variants', 'is', null);
      
    if (error) {
      console.error('❌ Error:', error.message);
      return;
    }
    
    console.log(`📦 Productos con variants: ${products?.length || 0}`);
    
    products?.forEach(product => {
      console.log(`\n🧥 PRODUCTO: ${product.name}`);
      console.log(`   ID: ${product.id}`);
      console.log(`   Variants tipo: ${typeof product.variants}`);
      console.log(`   Variants es array: ${Array.isArray(product.variants)}`);
      console.log(`   Variants content: ${JSON.stringify(product.variants, null, 2)}`);
    });
    
  } catch (error) {
    console.error('❌ Error general:', error.message);
  }
}

checkVariantsData();
