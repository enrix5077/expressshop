const { createClient } = require('@supabase/supabase-js');

// Configuración de Supabase - ExpressShop-2025
const supabase = createClient(
  'https://avzxbuzmushsejdrfecx.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF2enhidXptdXNoc2VqZHJmZWN4Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NTUzODgzNiwiZXhwIjoyMDcxMTE0ODM2fQ.VSFAW4rUqCgKAHCny7FKhut04aMmHqpZe-glrwjjTng'
);

async function fixAmariLloVariants() {
  try {
    console.log('🔄 ACTUALIZANDO ABRIGO CON VARIANTES AMARILLAS...');
    
    // Actualizar SOLO con Amarillo como configuró el usuario
    const { data, error } = await supabase
      .from('products')
      .update({
        variants: [
          {
            size: 'S',
            color: 'Amarillo',
            stock: 5,
            price_adjustment: 0,
            color_image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop&crop=center'
          },
          {
            size: 'M', 
            color: 'Amarillo',
            stock: 8,
            price_adjustment: 0,
            color_image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop&crop=center'
          },
          {
            size: 'L',
            color: 'Amarillo',
            stock: 3,
            price_adjustment: 0,
            color_image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop&crop=center'
          }
        ]
      })
      .ilike('name', '%abrigo%')
      .select();

    if (error) {
      console.error('❌ ERROR:', error.message);
      return;
    }

    console.log('✅ ABRIGO ACTUALIZADO CON AMARILLO:', data);
    
    // Verificar resultado
    const { data: verificacion } = await supabase
      .from('products')
      .select('name, variants')
      .ilike('name', '%abrigo%');
      
    console.log('🔍 VERIFICACIÓN:', verificacion);

  } catch (error) {
    console.error('❌ ERROR GENERAL:', error);
  }
}

fixAmariLloVariants();
