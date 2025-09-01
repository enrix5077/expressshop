require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function checkAccumulatedStores() {
  try {
    console.log('🔍 Verificando tiendas acumuladas en BD...\n');
    
    // 1. Contar tiendas en tabla generated_stores
    const { data: generatedStores, error: genError, count: genCount } = await supabase
      .from('generated_stores')
      .select('*', { count: 'exact' });

    if (genError) {
      console.log('⚠️ Error en generated_stores:', genError.message);
    } else {
      console.log(`📊 GENERATED_STORES: ${genCount || 0} tiendas totales`);
      
      if (generatedStores && generatedStores.length > 0) {
        console.log('\n🏪 Lista de tiendas generadas:');
        generatedStores.forEach((store, index) => {
          console.log(`${index + 1}. ID: ${store.id}`);
          console.log(`   Business: ${store.business_name || 'Sin nombre'}`);
          console.log(`   Activa: ${store.is_active || false}`);
          console.log(`   Creada: ${store.created_at}`);
          console.log(`   Publicada: ${store.published_at || 'No publicada'}`);
          console.log('   ---');
        });

        // Contar publicadas vs no publicadas
        const published = generatedStores.filter(s => s.is_active).length;
        const unpublished = generatedStores.filter(s => !s.is_active).length;
        
        console.log(`\n📈 ESTADÍSTICAS:`);
        console.log(`   ✅ Publicadas: ${published}`);
        console.log(`   ❌ No publicadas: ${unpublished}`);
      }
    }

    // 2. Verificar variants del producto abrigo
    console.log('\n🧥 VERIFICANDO VARIANTS DEL ABRIGO...');
    
    const { data: products, error: prodError } = await supabase
      .from('products')
      .select('*')
      .ilike('name', '%abrigo%');

    if (prodError) {
      console.log('❌ Error productos:', prodError.message);
    } else if (products && products.length > 0) {
      console.log(`\n👕 Encontrados ${products.length} productos abrigo:`);
      
      products.forEach((product, index) => {
        console.log(`\n${index + 1}. ${product.name} (ID: ${product.id})`);
        console.log(`   Precio: $${product.price}`);
        console.log(`   Stock: ${product.stock}`);
        console.log(`   Categoría: ${product.category}`);
        console.log(`   Activo: ${product.is_active}`);
        
        // Verificar variants
        console.log(`   Variants raw: ${JSON.stringify(product.variants)}`);
        console.log(`   Variants type: ${typeof product.variants}`);
        
        if (product.variants) {
          if (Array.isArray(product.variants)) {
            console.log(`   Variants array length: ${product.variants.length}`);
            product.variants.forEach((variant, i) => {
              console.log(`     Variant ${i + 1}: Color=${variant.color}, Stock=${variant.stock}`);
            });
          } else if (typeof product.variants === 'object') {
            console.log(`   Variants object keys:`, Object.keys(product.variants));
          }
        } else {
          console.log(`   ⚠️ SIN VARIANTS - Por eso cae en fallback violeta`);
        }
        
        console.log('   ---');
      });
    } else {
      console.log('❌ No se encontraron productos abrigo en BD');
    }

  } catch (error) {
    console.error('💥 Error general:', error.message);
  }
}

checkAccumulatedStores();
