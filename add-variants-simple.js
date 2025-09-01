const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function addVariantsToAbrigo() {
  console.log('🔧 Buscando producto abrigo...');
  
  try {
    // Buscar el producto "abrigo"
    const { data: products, error: fetchError } = await supabase
      .from('products')
      .select('*')
      .ilike('name', '%abrigo%');

    if (fetchError) {
      console.error('❌ Error al buscar productos:', fetchError);
      return;
    }

    console.log('📦 Productos encontrados:', products?.length || 0);
    
    if (!products || products.length === 0) {
      console.log('⚠️ No se encontró producto con nombre "abrigo"');
      
      // Mostrar todos los productos para debug
      const { data: allProducts } = await supabase
        .from('products')
        .select('name, id');
      
      console.log('📋 Productos disponibles:');
      allProducts?.forEach(p => console.log(`  - ${p.name} (${p.id})`));
      return;
    }

    // Agregar variants al primer producto abrigo encontrado
    const abrigo = products[0];
    console.log('🧥 Actualizando producto:', abrigo.name);
    console.log('   ID:', abrigo.id);
    console.log('   Variants actuales:', abrigo.variants || 'NINGUNA');

    const variantsData = [
      {
        size: "S",
        color: "Negro",
        stock: 5,
        price_adjustment: 0
      },
      {
        size: "M", 
        color: "Negro",
        stock: 8,
        price_adjustment: 0
      },
      {
        size: "L",
        color: "Negro", 
        stock: 3,
        price_adjustment: 0
      },
      {
        size: "S",
        color: "Gris",
        stock: 4,
        price_adjustment: 5
      },
      {
        size: "M",
        color: "Gris",
        stock: 6,
        price_adjustment: 5
      },
      {
        size: "L",
        color: "Gris",
        stock: 2,
        price_adjustment: 5
      }
    ];

    const { error: updateError } = await supabase
      .from('products')
      .update({ variants: variantsData })
      .eq('id', abrigo.id);

    if (updateError) {
      console.error('❌ Error al actualizar variants:', updateError);
      return;
    }

    console.log('✅ Variants agregadas exitosamente!');
    console.log('📋 Variants agregadas:', JSON.stringify(variantsData, null, 2));

    // Verificar la actualización
    const { data: updatedProduct, error: verifyError } = await supabase
      .from('products')
      .select('name, variants')
      .eq('id', abrigo.id)
      .single();

    if (verifyError) {
      console.error('❌ Error al verificar:', verifyError);
      return;
    }

    console.log('🔍 Verificación exitosa:');
    console.log('   Variants en BD:', updatedProduct.variants ? 'SÍ' : 'NO');
    if (updatedProduct.variants) {
      console.log('   Cantidad:', Array.isArray(updatedProduct.variants) ? updatedProduct.variants.length : 'formato incorrecto');
    }

  } catch (error) {
    console.error('💥 Error:', error.message);
  }
}

addVariantsToAbrigo().then(() => {
  console.log('🏁 Completado');
  process.exit(0);
});
