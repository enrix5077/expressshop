async function debugProducts() {
  try {
    const response = await fetch('http://localhost:3000/api/products');
    const products = await response.json();
    
    console.log('📦 PRODUCTOS EN API:');
    products.forEach(product => {
      console.log(`\n🛍️ ${product.name}`);
      console.log(`   Categoría: ${product.category}`);
      console.log(`   Variants: ${product.variants ? JSON.stringify(product.variants) : 'NULL ❌'}`);
      console.log(`   Enable wholesale: ${product.enable_wholesale ? '✅' : '❌'}`);
    });
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

debugProducts();
