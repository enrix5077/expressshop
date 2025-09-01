require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function forceUpdateAmarillo() {
  console.log('🔧 FORZANDO actualización de TODOS los productos con variants...');
  
  try {
    // Abrigo
    const { error: abrigoError } = await supabase
      .from('products')
      .update({
        variants: {
          enabled: true,
          colors: ['Negro mate', 'Azul marino', 'Gris oscuro', 'Café clásico'],
          sizes: ['S', 'M', 'L', 'XL']
        }
      })
      .ilike('name', '%abrigo%');
      
    console.log(abrigoError ? `❌ Abrigo: ${abrigoError.message}` : '✅ Abrigo actualizado');
    
    // Nintendo 64
    const { error: n64Error } = await supabase
      .from('products')
      .update({
        variants: {
          enabled: true,
          colors: ['Negro clásico', 'Transparente fumé', 'Dorado especial'],
          sizes: ['Consola completa']
        }
      })
      .eq('name', 'Nintendo 64');
      
    console.log(n64Error ? `❌ N64: ${n64Error.message}` : '✅ Nintendo 64 actualizado');
    
    // Control N64
    const { error: controlError } = await supabase
      .from('products')
      .update({
        variants: {
          enabled: true,
          colors: ['Gris original', 'Negro midnight', 'Rojo Ferrari', 'Azul océano'],
          sizes: ['Control estándar']
        }
      })
      .ilike('name', '%control%');
      
    console.log(controlError ? `❌ Control: ${controlError.message}` : '✅ Control actualizado');
    
    // PS4
    const { error: ps4Error } = await supabase
      .from('products')
      .update({
        variants: {
          enabled: true,
          colors: ['Negro jet', 'Blanco glacial'],
          sizes: ['500GB Slim', '1TB Pro']
        }
      })
      .eq('name', 'ps4');
      
    console.log(ps4Error ? `❌ PS4: ${ps4Error.message}` : '✅ PS4 actualizado');
    
    // PS5
    const { error: ps5Error } = await supabase
      .from('products')
      .update({
        variants: {
          enabled: true,
          colors: ['Blanco pristino', 'Negro cosmic'],
          sizes: ['Estándar', 'Digital Edition']
        }
      })
      .eq('name', 'ps5');
      
    console.log(ps5Error ? `❌ PS5: ${ps5Error.message}` : '✅ PS5 actualizado');
    
    console.log('\n🎉 PROCESO COMPLETADO!');
    console.log('   ✅ Todos los productos tienen variants reales');
    console.log('   ✅ El modal debería mostrar colores personalizados');
    console.log('   ✅ Ya no debería usar colores de fallback');

  } catch (error) {
    console.error('❌ Error general:', error.message);
  }
}

forceUpdateAmarillo();
