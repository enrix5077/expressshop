// Script directo para verificar tiendas sin servidor web
const { createClient } = require('@supabase/supabase-js');

// Conexión directa con credenciales
const supabase = createClient(
  'https://avzxbuzmushsejdrfecx.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF2enhidXptdXNoc2VqZHJmZWN4Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NTUzODgzNiwiZXhwIjoyMDcxMTE0ODM2fQ.VSFAW4rUqCgKAHCny7FKhut04aMmHqpZe-glrwjjTng'
);

async function verificarTiendas() {
  const timestamp = new Date().toLocaleString();
  console.log('🔍 VERIFICACIÓN DE TIENDAS ACUMULADAS');
  console.log('===================================');
  console.log('Timestamp:', timestamp);
  console.log('');

  try {
    // 1. Verificar tiendas en memoria global (esto solo funcionaría con servidor corriendo)
    console.log('📝 NOTA: Tiendas en memoria solo se pueden verificar con servidor activo');
    console.log('Las tiendas preview se guardan en (global as any).generatedStores Map');
    console.log('');

    // 2. Verificar tiendas en base de datos
    console.log('🏪 VERIFICANDO TIENDAS EN BASE DE DATOS...');
    
    const { data: stores, error: storeError, count } = await supabase
      .from('generated_stores')
      .select('*', { count: 'exact' })
      .order('created_at', { ascending: false });

    if (storeError) {
      console.log('❌ Error consultando tiendas:', storeError.message);
      throw storeError;
    }

    console.log(`📊 TOTAL DE TIENDAS EN BD: ${count || 0}`);
    
    if (stores && stores.length > 0) {
      const activas = stores.filter(s => s.is_active).length;
      const inactivas = stores.filter(s => !s.is_active).length;
      
      console.log(`✅ Tiendas ACTIVAS (publicadas): ${activas}`);
      console.log(`❌ Tiendas INACTIVAS (no publicadas): ${inactivas}`);
      console.log('');
      
      console.log('📋 ÚLTIMAS 10 TIENDAS REGISTRADAS:');
      stores.slice(0, 10).forEach((store, i) => {
        const estado = store.is_active ? '✅ ACTIVA' : '❌ INACTIVA';
        const fechaCreacion = new Date(store.created_at).toLocaleString();
        const fechaPublicacion = store.published_at ? 
          new Date(store.published_at).toLocaleString() : 
          'No publicada';
        
        console.log(`${i + 1}. ${store.business_name || 'Sin nombre'} - ${estado}`);
        console.log(`   ID: ${store.id}`);
        console.log(`   Creada: ${fechaCreacion}`);
        console.log(`   Publicada: ${fechaPublicacion}`);
        console.log('   ---');
      });
    } else {
      console.log('✅ No hay tiendas registradas en la base de datos');
    }

    // 3. Verificar productos abrigo y sus variants
    console.log('');
    console.log('🧥 VERIFICANDO PRODUCTOS ABRIGO...');
    
    const { data: productos, error: prodError } = await supabase
      .from('products')
      .select('id, name, variants, price, stock, category, is_active')
      .ilike('name', '%abrigo%');

    if (prodError) {
      console.log('❌ Error consultando productos:', prodError.message);
    } else if (productos && productos.length > 0) {
      console.log(`👕 ENCONTRADOS ${productos.length} PRODUCTOS ABRIGO:`);
      
      productos.forEach((producto, i) => {
        console.log(`${i + 1}. ${producto.name} (ID: ${producto.id})`);
        console.log(`   Precio: $${producto.price} | Stock: ${producto.stock}`);
        console.log(`   Categoría: ${producto.category} | Activo: ${producto.is_active}`);
        
        if (producto.variants) {
          console.log(`   ✅ TIENE VARIANTS: ${JSON.stringify(producto.variants)}`);
          if (Array.isArray(producto.variants) && producto.variants.length > 0) {
            console.log(`   📊 Variants (${producto.variants.length}):`);
            producto.variants.forEach((variant, vi) => {
              console.log(`     ${vi + 1}. Color: ${variant.color || 'N/A'}, Stock: ${variant.stock || 'N/A'}`);
            });
          }
        } else {
          console.log(`   ❌ SIN VARIANTS - Usará fallback color violeta en modal`);
        }
        console.log('   ---');
      });
    } else {
      console.log('❌ No se encontraron productos abrigo en la base de datos');
    }

    // 4. Resumen del estado
    console.log('');
    console.log('📊 RESUMEN DEL ESTADO ACTUAL:');
    console.log('============================');
    console.log(`Total tiendas BD: ${count || 0}`);
    console.log(`Tiendas publicadas: ${stores?.filter(s => s.is_active).length || 0}`);
    console.log(`Tiendas sin publicar: ${stores?.filter(s => !s.is_active).length || 0}`);
    console.log(`Productos abrigo: ${productos?.length || 0}`);
    console.log(`Productos abrigo con variants: ${productos?.filter(p => p.variants).length || 0}`);
    
    console.log('');
    console.log('✅ VERIFICACIÓN COMPLETADA');

  } catch (error) {
    console.log('💥 ERROR GENERAL:', error.message);
    process.exit(1);
  }
}

// Ejecutar verificación
verificarTiendas()
  .then(() => process.exit(0))
  .catch(error => {
    console.error('💥 Error fatal:', error.message);
    process.exit(1);
  });
