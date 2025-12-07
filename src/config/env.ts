// filepath: /Users/hanatawfik/cubic-builders-2025/src/config/env.ts
import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: process.env.PORT || '3000',
  wsPort: process.env.WS_PORT || '8080',
  supabase: {
    url: process.env.SUPABASE_URL || '',
    anonKey: process.env.SUPABASE_ANON_KEY || '',
  },
  nodeEnv: process.env.NODE_ENV || 'development',
};
