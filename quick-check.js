const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://avzxbuzmushsejdrfecx.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF2enhidXptdXNoc2VqZHJmZWN4Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NTUzODgzNiwiZXhwIjoyMDcxMTE0ODM2fQ.VSFAW4rUqCgKAHCny7FKhut04aMmHqpZe-glrwjjTng';

const supabase = createClient(supabaseUrl, supabaseKey);

async function quickCheck() {
  console.log('Checking stores...');
  
  try {
    const { data, error, count } = await supabase
      .from('generated_stores')
      .select('id, business_name, is_active, created_at', { count: 'exact' });

    if (error) {
      console.log('Error:', error.message);
      return;
    }

    console.log('Total stores:', count);
    
    if (data && data.length > 0) {
      const active = data.filter(s => s.is_active).length;
      const inactive = data.filter(s => !s.is_active).length;
      
      console.log('Active stores:', active);
      console.log('Inactive stores:', inactive);
      
      console.log('\nLast 5 stores:');
      data.slice(-5).forEach(store => {
        console.log(`- ${store.business_name || 'Unnamed'} (${store.is_active ? 'Active' : 'Inactive'}) - ${store.created_at}`);
      });
    }
  } catch (err) {
    console.log('Catch error:', err.message);
  }
}

quickCheck().then(() => {
  console.log('Done.');
  process.exit(0);
}).catch(err => {
  console.log('Final error:', err.message);
  process.exit(1);
});
