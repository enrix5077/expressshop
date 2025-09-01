const http = require('http');

console.log('🔍 Probando API debug endpoint...\n');

const options = {
  hostname: 'localhost',
  port: 3000,
  path: '/api/debug/stores',
  method: 'GET',
  timeout: 10000
};

const req = http.request(options, (res) => {
  console.log(`📊 Status Code: ${res.statusCode}`);
  console.log(`📋 Headers:`, res.headers);
  
  let data = '';
  
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    console.log('\n🔍 RESPUESTA DEL SERVIDOR:');
    console.log('================================');
    
    try {
      const jsonData = JSON.parse(data);
      console.log('✅ JSON válido recibido');
      
      console.log('\n📊 TIENDAS EN MEMORIA:');
      console.log(`   Total: ${jsonData.memory_stores?.count || 0}`);
      
      if (jsonData.memory_stores?.stores && jsonData.memory_stores.stores.length > 0) {
        jsonData.memory_stores.stores.forEach((store, i) => {
          console.log(`   ${i + 1}. ${store.business_name} (${store.status})`);
          console.log(`      Edad: ${store.age_hours}h ${store.expired ? '❌ EXPIRADA' : '✅ VÁLIDA'}`);
        });
      }
      
      console.log('\n🏪 TIENDAS EN BASE DE DATOS:');
      console.log(`   Total: ${jsonData.database_stores?.total_count || 0}`);
      console.log(`   Activas: ${jsonData.database_stores?.active_stores || 0}`);
      console.log(`   Inactivas: ${jsonData.database_stores?.inactive_stores || 0}`);
      
      console.log('\n🧥 PRODUCTOS ABRIGO:');
      console.log(`   Total: ${jsonData.abrigo_products?.count || 0}`);
      
      if (jsonData.abrigo_products?.products && jsonData.abrigo_products.products.length > 0) {
        jsonData.abrigo_products.products.forEach((product, i) => {
          console.log(`   ${i + 1}. ${product.name}`);
          console.log(`      Variants: ${product.has_variants ? '✅ SÍ' : '❌ NO'} - ${JSON.stringify(product.variants)}`);
        });
      }
      
    } catch (err) {
      console.log('❌ Error parseando JSON:', err.message);
      console.log('📄 Respuesta cruda:', data);
    }
    
    console.log('\n✅ Test completado');
  });
});

req.on('error', (err) => {
  console.log('❌ Error de conexión:', err.message);
  console.log('💡 Asegúrate de que el servidor esté corriendo en puerto 3000');
});

req.on('timeout', () => {
  console.log('⏰ Timeout - El servidor no respondió en 10 segundos');
  req.abort();
});

req.end();
