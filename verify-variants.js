require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function verifyVariants() {
  console.log('🔍 Verificando TODOS los productos con variants...');
  
  const { data: products, error } = await supabase
    .from('products')
    .select('id, name, variants')
    .order('name');
    
  if (error) {
    console.error('❌ Error:', error.message);
    return;
    console.error('❌ ERROR GENERAL:', error);
  }
}

verificarVariantes();
