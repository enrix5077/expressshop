require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function debugModalVariants() {
  console.log('🔍 DEBUG: Verificando variants exactos para abrigo...');
  
  try {
    const { data: abrigo, error } = await supabase
      .from('products')
      .select('*')
      .ilike('name', '%abrigo%')
      .single();
      
    if (error) {
      console.error('❌ Error:', error.message);
      return;
    }
    
    console.log(`\n🧥 ABRIGO: ${abrigo.name}`);
    console.log(`📋 Variants RAW: ${JSON.stringify(abrigo.variants)}`);
    
    if (abrigo.variants) {
      console.log(`\n✅ Variants existe:`);
      console.log(`   - enabled: ${abrigo.variants.enabled}`);
      console.log(`   - colors: ${JSON.stringify(abrigo.variants.colors)}`);
      console.log(`   - sizes: ${JSON.stringify(abrigo.variants.sizes)}`);
      
      if (abrigo.variants.colors && abrigo.variants.colors.length > 0) {
        console.log(`\n🎨 COLORES DETECTADOS:`);
        abrigo.variants.colors.forEach((color, i) => {
          console.log(`   ${i+1}. "${color}" (length: ${color.length})`);
        });
      }
    } else {
      console.log('❌ NO HAY VARIANTS');
    }

  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

debugModalVariants();
