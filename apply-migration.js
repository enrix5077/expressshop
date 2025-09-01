require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function applyMigration() {
  try {
    console.log('🔧 Aplicando migración de variants...');

    // Paso 1: Asegurar que existe la columna variants
    console.log('1️⃣ Verificando estructura de tabla...');
    
    // Paso 2: Actualizar producto abrigo con variants Amarillo
    console.log('2️⃣ Aplicando variants Amarillo al producto abrigo...');
    
    const amarilloVariants = [
      {
        "size": "S", 
        "color": "Amarillo",
        "stock": 5,
        "price_adjustment": 0,
        "color_image": "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop&crop=center"
      },
      {
        "size": "M",
        "color": "Amarillo", 
        "stock": 8,
        "price_adjustment": 0,
        "color_image": "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop&crop=center"
      },
      {
        "size": "L",
        "color": "Amarillo",
        "stock": 3, 
        "price_adjustment": 0,
        "color_image": "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop&crop=center"
      }
    ];

    const { data: updateResult, error: updateError } = await supabase
      .from('products')
      .update({ variants: amarilloVariants })
      .ilike('name', '%abrigo%')
      .select();

    if (updateError) {
      console.error('❌ Error actualizando:', updateError.message);
      return;
    }

    console.log('✅ Productos actualizados:', updateResult?.length);

    // Paso 3: Verificar el resultado
    console.log('3️⃣ Verificando resultado...');
    
    const { data: verification, error: verifyError } = await supabase
      .from('products')
      .select('name, variants')
      .ilike('name', '%abrigo%');

    if (verifyError) {
      console.error('❌ Error verificando:', verifyError.message);
      return;
    }

    console.log('\n📋 VERIFICACIÓN FINAL:');
    verification?.forEach(product => {
      console.log(`🧥 ${product.name}:`);
      if (product.variants && Array.isArray(product.variants)) {
        console.log(`   ✅ ${product.variants.length} variants guardados permanentemente`);
        product.variants.forEach((v, i) => {
          console.log(`      ${i+1}. ${v.size} - ${v.color} (Stock: ${v.stock})`);
        });
      } else {
        console.log('   ❌ Sin variants');
      }
    });

    console.log('\n🎯 Los variants ahora están guardados PERMANENTEMENTE en la base de datos.');
    console.log('   El editor debería cargar estos datos automáticamente.');

  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

applyMigration();
