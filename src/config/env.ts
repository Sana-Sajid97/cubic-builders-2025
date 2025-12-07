import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  rpcUrl: process.env.RPC_URL || '',
  wsPort: process.env.WS_PORT || 8080,
  supabase: {
    url: process.env.SUPABASE_URL || '',
    anonKey: process.env.SUPABASE_ANON_KEY || '',
  },
  easyConnect: {
    enabled: process.env.EASYCONNECT_ENABLED === 'true',
    webhookSecret: process.env.EASYCONNECT_WEBHOOK_SECRET || '',
    defaultContracts: (process.env.EASYCONNECT_CONTRACTS || '').split(',').filter(Boolean),
  },
};
