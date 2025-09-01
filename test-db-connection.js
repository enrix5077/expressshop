const { createClient } = require('@supabase/supabase-js');

console.log('Starting DB check...');

const supabase = createClient(
  'https://avzxbuzmushsejdrfecx.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF2enhidXptdXNoc2VqZHJmZWN4Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NTUzODgzNiwiZXhwIjoyMDcxMTE0ODM2fQ.VSFAW4rUqCgKAHCny7FKhut04aMmHqpZe-glrwjjTng'
);

async function testConnection() {
  try {
    console.log('Testing connection...');
    
    const { data, error } = await supabase
      .from('generated_stores')
      .select('count', { count: 'exact', head: true });
    
    if (error) {
      console.log('ERROR:', error);
    } else {
      console.log('SUCCESS - Connection OK');
    }
    
    console.log('Done testing');
  } catch (err) {
    console.log('CATCH ERROR:', err);
  }
}

testConnection();
