require('dotenv').config({ path: '.env.local' });

async function testAPIProducts() {
  try {
    console.log('🔍 Testando API de productos...');
    
    // Simular llamada al API como lo hace el frontend
    const response = await fetch('http://localhost:3000/api/products');
    const data = await response.json();
    
    console.log('📊 Respuesta del API:', {
      success: data.success,
      count: data.count,
      products_length: data.products?.length
    });
    
    // Buscar el producto abrigo específicamente
    const abrigoProduct = data.products?.find(p => p.name.toLowerCase().includes('abrigo'));
    
    if (abrigoProduct) {
      console.log('🧥 PRODUCTO ABRIGO ENCONTRADO:');
      console.log('- Nombre:', abrigoProduct.name);
      console.log('- ID:', abrigoProduct.id);
      console.log('- Variants existe?', !!abrigoProduct.variants);
      console.log('- Variants es array?', Array.isArray(abrigoProduct.variants));
      console.log('- Variants length:', abrigoProduct.variants?.length);
      console.log('- Variants completas:', JSON.stringify(abrigoProduct.variants, null, 2));
    } else {
      console.log('❌ No se encontró producto abrigo en el API');
    }
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

testAPIProducts();
