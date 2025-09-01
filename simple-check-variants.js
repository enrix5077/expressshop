require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function checkVariants() {
  console.log('🔍 Verificando variants de productos...');
  
  const { data: products, error } = await supabase
    .from('products')
    .select('id, name, variants, category')
    .order('created_at', { ascending: false });
    
  if (error) {
    console.error('❌ Error:', error.message);
    return;
  }
  
  console.log(`📦 Total productos: ${products.length}`);
  
  products.forEach(product => {
    console.log(`\n🛍️ ${product.name} (${product.category})`);
    console.log(`   Variants: ${product.variants ? JSON.stringify(product.variants) : 'NULL'}`);
  });
}

checkVariants();
