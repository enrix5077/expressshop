require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function fixVariantsFormat() {
  console.log('🔧 Arreglando formato de variants...');
  
  try {
    // Abrigo con variants correctos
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
      
    if (abrigoError) {
      console.error('❌ Error abrigo:', abrigoError.message);
    } else {
      console.log('✅ Abrigo actualizado con variants');
    }
    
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
      .ilike('name', '%nintendo 64%')
      .not('name', 'ilike', '%control%');
      
    if (n64Error) {
      console.error('❌ Error N64:', n64Error.message);
    } else {
      console.log('✅ Nintendo 64 actualizado con variants');
    }
    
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
      
    if (controlError) {
      console.error('❌ Error control:', controlError.message);
    } else {
      console.log('✅ Control actualizado con variants');
    }
    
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
      .ilike('name', '%ps4%');
      
    if (ps4Error) {
      console.error('❌ Error PS4:', ps4Error.message);
    } else {
      console.log('✅ PS4 actualizado con variants');
    }
    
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
      .ilike('name', '%ps5%');
      
    if (ps5Error) {
      console.error('❌ Error PS5:', ps5Error.message);
    } else {
      console.log('✅ PS5 actualizado con variants');
    }
    
    console.log('🎉 Todos los productos actualizados con variants reales!');
    console.log('\n🎯 RESULTADO:');
    console.log('   ✅ Variants guardados en formato compatible con editor');
    console.log('   ✅ Datos permanentes en base de datos');
    console.log('🎉 Todos los productos actualizados con variants reales!');
    
  } catch (error) {
    console.error('❌ Error general:', error.message);
  }
}

fixVariantsFormat();
