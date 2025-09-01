const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

console.log('🧹 LIMPIEZA DE VARIANTS EN SUPABASE...');

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function cleanupAndFixVariants() {
  try {
    console.log('🔍 1. Buscando todos los productos con variants...');
    
    // Buscar todos los productos con variants
    const { data: allProducts, error: fetchError } = await supabase
      .from('products')
      .select('id, name, category, variants')
      .not('variants', 'is', null);

    if (fetchError) {
      console.error('❌ Error buscando productos:', fetchError.message);
      return;
    }

    console.log(`📦 Productos con variants encontrados: ${allProducts?.length || 0}`);

    // Lista de categorías que SÍ deben tener variants (ropa)
    const clothingCategories = ['moda', 'fashion', 'ropa', 'clothing', 'vestimenta'];
    
    // Productos que NO son ropa y deben ser limpiados
    const nonClothingProducts = allProducts?.filter(product => {
      const category = (product.category || '').toLowerCase();
      const name = (product.name || '').toLowerCase();
      
      // Si NO es categoría de ropa Y NO tiene nombre relacionado con ropa
      const isClothing = clothingCategories.some(cat => 
        category.includes(cat) || name.includes('abrigo') || name.includes('camisa') || 
        name.includes('pantalón') || name.includes('vestido')
      );
      
      return !isClothing;
    }) || [];

    console.log(`🧹 Productos NO-ropa a limpiar: ${nonClothingProducts.length}`);
    
    // Limpiar variants de productos no-ropa
    for (const product of nonClothingProducts) {
      console.log(`   🗑️ Limpiando variants de: ${product.name} (${product.category})`);
      
      const { error: cleanError } = await supabase
        .from('products')
        .update({ variants: null })
        .eq('id', product.id);
        
      if (cleanError) {
        console.error(`   ❌ Error limpiando ${product.name}:`, cleanError.message);
      }
    }

    console.log('🧥 2. Actualizando producto abrigo con Amarillo...');
    
    // Buscar y actualizar el producto abrigo
    const { data: abrigoProducts, error: abrigoError } = await supabase
      .from('products')
      .select('*')
      .ilike('name', '%abrigo%');

    if (abrigoError || !abrigoProducts?.length) {
      console.error('❌ No se encontró producto abrigo');
      return;
    }

    const abrigo = abrigoProducts[0];
    console.log(`   🎯 Actualizando: ${abrigo.name} (ID: ${abrigo.id})`);

    // Variants con color Amarillo como solicitado
    const amarilloVariants = [
      { size: 'S', color: 'Amarillo', stock: 5, price_adjustment: 0 },
      { size: 'M', color: 'Amarillo', stock: 8, price_adjustment: 0 },
      { size: 'L', color: 'Amarillo', stock: 3, price_adjustment: 0 }
    ];

    const { error: updateError } = await supabase
      .from('products')
      .update({ variants: amarilloVariants })
      .eq('id', abrigo.id);

    if (updateError) {
      console.error('❌ Error actualizando abrigo:', updateError.message);
      return;
    }

    console.log('✅ Abrigo actualizado con variants Amarillo');

    // Verificación final
    console.log('🔍 3. Verificación final...');
    
    const { data: verification } = await supabase
      .from('products')
      .select('name, category, variants')
      .not('variants', 'is', null);

    console.log('\n📋 PRODUCTOS CON VARIANTS DESPUÉS DE LIMPIEZA:');
    verification?.forEach(product => {
      console.log(`   ${product.name} (${product.category})`);
      if (Array.isArray(product.variants)) {
        console.log(`      → ${product.variants.length} variants: ${product.variants.map(v => v.color).join(', ')}`);
      }
    });

  } catch (error) {
    console.error('💥 Error general:', error.message);
  }
}

// Ejecutar
cleanupAndFixVariants().then(() => {
  console.log('🏁 Script completado');
  process.exit(0);
}).catch(console.error);
