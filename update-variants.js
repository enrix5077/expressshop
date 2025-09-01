const { createClient } = require('@supabase/supabase-js');

// Configuración de Supabase
const supabaseUrl = 'https://avzxbuzmushsejdrfecx.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF2enhidXptdXNoc2VqZHJmZWN4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU1Mzg4MzYsImV4cCI6MjA3MTExNDgzNn0.kXrAXFl3VsU2gw5Y5IxscZj7hpWcjbWEKVEFeqoFyrU';

const supabase = createClient(supabaseUrl, supabaseKey);

async function updateProductVariants() {
  console.log('🔄 Actualizando variantes del producto abrigo...');
  
  const variants = [
    {
      "size": "S",
      "color": "Morado", 
      "stock": 5,
      "price_adjustment": 0
    },
    {
      "size": "M",
      "color": "Morado",
      "stock": 8, 
      "price_adjustment": 0
    },
    {
      "size": "L",
      "color": "Morado",
      "stock": 3,
      "price_adjustment": 0
    },
    {
      "size": "S", 
      "color": "Amarillo",
      "stock": 4,
      "price_adjustment": 5
    },
    {
      "size": "M",
      "color": "Amarillo", 
      "stock": 6,
      "price_adjustment": 5
    },
    {
      "size": "L",
      "color": "Amarillo",
      "stock": 2, 
      "price_adjustment": 5
    }
  ];

  try {
    // Actualizar producto que contenga "abrigo" en el nombre
    const { data, error } = await supabase
      .from('products')
      .update({ variants: variants })
      .ilike('name', '%abrigo%')
      .select();

    if (error) {
      console.error('❌ Error actualizando variantes:', error);
      return;
    }

    console.log('✅ Variantes actualizadas exitosamente:', data);
    
    // Verificar la actualización
    const { data: verification, error: verError } = await supabase
      .from('products')
      .select('name, variants')
      .ilike('name', '%abrigo%');

    if (verError) {
      console.error('❌ Error verificando:', verError);
      return;
    }

    console.log('🔍 Verificación - Producto actualizado:', verification);
    
  } catch (err) {
    console.error('❌ Error general:', err);
  }
}

updateProductVariants();
