require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');

console.log('🔄 INICIANDO ACTUALIZACIÓN...');
console.log('URL:', process.env.NEXT_PUBLIC_SUPABASE_URL);

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function updateDirect() {
  console.log('🔧 Agregando variants a TODOS los productos...');
  
  const updates = [
    {
      name: 'abrigo',
      variants: {
        enabled: true,
        colors: ['Negro', 'Azul marino', 'Gris oscuro', 'Café'],
        sizes: ['S', 'M', 'L', 'XL']
        .from('products')
        .update({
          variants: [
            { size: 'S', color: 'Amarillo', stock: 5, price_adjustment: 0 },
            { size: 'M', color: 'Amarillo', stock: 8, price_adjustment: 0 },
            { size: 'L', color: 'Amarillo', stock: 3, price_adjustment: 0 }
          ]
        })
        .eq('id', existing[0].id)
        .select();

      if (error) {
        console.error('❌ Error actualizando:', error.message);
      } else {
        console.log('✅ ACTUALIZADO CON AMARILLO:', data);
      }
    } else {
      console.log('❌ No se encontró producto abrigo');
    }
    
    // Verificación final
    const { data: check } = await supabase
      .from('products')
      .select('name, variants')
      .ilike('name', '%abrigo%');
      
    console.log('🔍 Verificación final:', check);
    
  } catch (err) {
    console.error('❌ Error general:', err.message);
  }
}

updateDirectly();
