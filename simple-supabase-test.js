console.log('Starting simple test...');

// Test sin dependencias externas primero
const testBasic = () => {
  console.log('✅ JavaScript básico funcionando');
  console.log('📅 Timestamp:', new Date().toISOString());
};

testBasic();

// Ahora intentar con Supabase
try {
  const { createClient } = require('@supabase/supabase-js');
  console.log('📦 Supabase module loaded');
  
  const client = createClient(
    'https://avzxbuzmushsejdrfecx.supabase.co',
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF2enhidXptdXNoc2VqZHJmZWN4Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NTUzODgzNiwiZXhwIjoyMDcxMTE0ODM2fQ.VSFAW4rUqCgKAHCny7FKhut04aMmHqpZe-glrwjjTng'
  );
  
  console.log('🔌 Supabase client created');
  
  // Test async
  (async () => {
    try {
      console.log('🔍 Testing database connection...');
      
      const { data, error, count } = await client
        .from('generated_stores')
        .select('id', { count: 'exact', head: true });
      
      if (error) {
        console.log('❌ Database error:', error.message);
      } else {
        console.log('✅ Database connected successfully');
        console.log('📊 Total stores in database:', count);
      }
      
      // Test products
      const { data: products, error: prodError } = await client
        .from('products')
        .select('id, name')
        .ilike('name', '%abrigo%')
        .limit(1);
        
      if (prodError) {
        console.log('❌ Products error:', prodError.message);
      } else {
        console.log('🧥 Abrigo products found:', products?.length || 0);
      }
      
    } catch (asyncError) {
      console.log('💥 Async error:', asyncError.message);
    }
  })();
  
} catch (requireError) {
  console.log('❌ Module require error:', requireError.message);
}
