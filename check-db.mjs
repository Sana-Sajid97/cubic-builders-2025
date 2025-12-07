import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  'https://xmkrsshhujkuhgvheqep.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inhta3Jzc2hodWprdWhndmhlcWVwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUwNTg2OTcsImV4cCI6MjA4MDYzNDY5N30.N-iK56qYdiznChLuIDVUoUAgPmJN7ul_DhQCRuHXLCY'
);

async function checkTables() {
  console.log('🔍 Checking Supabase connection and tables...\n');
  
  const { data: events, error: eventsError } = await supabase
    .from('blockchain_events')
    .select('*')
    .limit(1);
    
  if (eventsError) {
    console.log('❌ blockchain_events table:', eventsError.message);
  } else {
    console.log('✅ blockchain_events table: Connected');
  }
  
  const { data: metrics, error: metricsError } = await supabase
    .from('analytics_metrics')
    .select('*')
    .limit(1);
    
  if (metricsError) {
    console.log('❌ analytics_metrics table:', metricsError.message);
  } else {
    console.log('✅ analytics_metrics table: Connected');
  }
}

checkTables().catch(console.error);
