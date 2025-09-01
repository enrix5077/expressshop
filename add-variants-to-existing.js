require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function addVariantsToExisting() {
  console.log('🔧 Agregando variants a productos existentes...');
  
  // Definir variants por producto
  const productVariants = {
    'abrigo': {
      enabled: true,
      colors: ['Negro', 'Azul marino', 'Gris', 'Café'],
      sizes: ['S', 'M', 'L', 'XL']
    },
    'Nintendo 64': {
      enabled: true,
      colors: ['Negro', 'Transparente', 'Dorado'],
      sizes: ['Estándar']
    },
    'control de nintendo 64': {
      enabled: true,
      colors: ['Gris', 'Negro', 'Rojo', 'Azul'],
      sizes: ['Estándar']
    },
    'ps4': {
      enabled: true,
      colors: ['Negro', 'Blanco'],
      sizes: ['500GB', '1TB']
    },
    'ps5': {
      enabled: true,
      colors: ['Blanco', 'Negro'],
      sizes: ['Estándar', 'Digital']
    }
  };
  
  // Obtener productos
  const { data: products, error: fetchError } = await supabase
    .from('products')
    .select('id, name')
    .order('created_at', { ascending: false });
    
  if (fetchError) {
    console.error('❌ Error obteniendo productos:', fetchError.message);
    return;
  }
  
  console.log(`📦 Procesando ${products.length} productos...`);
  
  // Actualizar cada producto
  for (const product of products) {
    const productName = product.name.trim().toLowerCase();
    const matchKey = Object.keys(productVariants).find(key => 
      productName.includes(key.toLowerCase())
    );
    
    if (matchKey) {
      const variants = productVariants[matchKey];
      
      const { error: updateError } = await supabase
        .from('products')
        .update({ variants })
        .eq('id', product.id);
        
      if (updateError) {
        console.error(`❌ Error actualizando ${product.name}:`, updateError.message);
      } else {
        console.log(`✅ ${product.name} → Variants agregados:`, variants);
      }
    } else {
      console.log(`⚠️ ${product.name} → No se encontró configuración de variants`);
    }
  }
  
  console.log('🎉 Proceso completado!');
}

addVariantsToExisting();
