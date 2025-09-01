require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function checkCurrentVariants() {
  try {
    console.log('🔍 Verificando estado actual de variants...');
    
    const { data: products, error } = await supabase
      .from('products')
      .select('id, name, variants')
      .ilike('name', '%abrigo%');

    if (error) {
      console.error('❌ Error:', error.message);
      return;
    }

    console.log(`📦 Productos abrigo encontrados: ${products?.length || 0}`);
    
    products?.forEach(product => {
      console.log(`\n🧥 ${product.name} (ID: ${product.id})`);
      console.log('   Variants raw:', product.variants);
      console.log('   Variants tipo:', typeof product.variants);
      
      if (product.variants) {
        if (Array.isArray(product.variants)) {
          console.log('   ✅ Es array con', product.variants.length, 'elementos');
          product.variants.forEach((v, i) => {
            console.log(`      ${i+1}. Talla: ${v.size}, Color: ${v.color}, Stock: ${v.stock}`);
          });
        } else {
          console.log('   ⚠️ No es array:', JSON.stringify(product.variants));
        }
      } else {
        console.log('   ❌ No tiene variants');
      }
    });

  } catch (error) {
    console.error('❌ Error general:', error.message);
  }
}

checkCurrentVariants();
