# Supabase Setup Guide

## Quick Start

### Step 1: Create Supabase Project

1. Go to [https://app.supabase.com](https://app.supabase.com)
2. Click "New Project"
3. Fill in project details:
   - **Name**: cubic-builders-2025 (or your choice)
   - **Database Password**: Choose a strong password
   - **Region**: Choose closest to you
4. Click "Create new project" (takes ~2 minutes)

### Step 2: Get Your API Keys

1. In your Supabase project dashboard, go to **Settings** → **API**
2. Copy these values:
   - **Project URL** (looks like: `https://xxxxx.supabase.co`)
   - **anon/public key** (the `anon` key under "Project API keys")

### Step 3: Run Database Migration

1. In Supabase dashboard, click **SQL Editor** in the left sidebar
2. Click "New query"
3. Copy the entire contents of `supabase/migration.sql`
4. Paste into the SQL editor
5. Click **RUN** (or press Cmd+Enter)
6. You should see: "Success. No rows returned"

### Step 4: Verify Tables Created

1. Click **Table Editor** in the left sidebar
2. You should see two new tables:
   - `blockchain_events`
   - `analytics_metrics`

### Step 5: Configure Your Backend

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Edit `.env` and add your Supabase credentials:
   ```env
   SUPABASE_URL=https://xxxxx.supabase.co
   SUPABASE_ANON_KEY=your-anon-key-here
   ```

### Step 6: Start Your Server

```bash
npm run dev
```

You should see:
```
✅ Supabase client initialized
🚀 Server running on port 3000
📊 WebSocket server running on port 8080
```

## Testing the Integration

### Test 1: Send a Webhook Event

```bash
curl -X POST http://localhost:3000/api/webhook \
  -H "Content-Type: application/json" \
  -d '{
    "event": "transfer",
    "token": "QBC",
    "value": 1000,
    "from": "0x123",
    "to": "0x456"
  }'
```

### Test 2: Check Database

1. Go to Supabase → **Table Editor** → `blockchain_events`
2. You should see your event stored!

### Test 3: Get Analytics

```bash
curl http://localhost:3000/api/analytics/metrics
```

## Troubleshooting

### "Database not initialized" warning

**Problem**: Missing or incorrect Supabase credentials

**Solution**: 
- Check your `.env` file has correct `SUPABASE_URL` and `SUPABASE_ANON_KEY`
- Restart the server after updating `.env`

### "Error saving event to database"

**Problem**: Tables not created or RLS policies blocking inserts

**Solution**:
- Make sure you ran the `migration.sql` script
- Check Supabase logs: Settings → Logs → Database

### "No data returned from database"

**Problem**: Events are being saved but not retrieved

**Solution**:
- Check table has data: Table Editor → blockchain_events
- Try querying directly in SQL Editor: `SELECT * FROM blockchain_events LIMIT 10;`

## What's Happening Behind the Scenes

1. **Webhook receives event** → `/api/webhook`
2. **Event is normalized** → Standardized format
3. **Dual storage**:
   - Saved to **Supabase** (persistent)
   - Cached in **memory** (fast access)
4. **Analytics computed** from cached events
5. **Metrics saved** to Supabase
6. **WebSocket broadcasts** real-time updates

## Database Schema Summary

### blockchain_events
```sql
- id (TEXT, Primary Key)
- category (TEXT)
- type (TEXT)
- timestamp (BIGINT)
- amount (NUMERIC)
- from (TEXT)
- to (TEXT)
- metadata (JSONB)
- created_at (TIMESTAMPTZ)
```

### analytics_metrics
```sql
- id (UUID, Primary Key)
- metric_type (TEXT)
- token (TEXT, nullable)
- value (JSONB)
- calculated_at (TIMESTAMPTZ)
- metadata (JSONB, nullable)
```

## Advanced: Querying Metrics History

Get historical TVL data:
```bash
curl http://localhost:3000/api/analytics/tvl
```

Get token-specific slippage over time (query Supabase directly):
```sql
SELECT calculated_at, value 
FROM analytics_metrics 
WHERE metric_type = 'slippage' 
  AND token = 'QBC'
ORDER BY calculated_at DESC 
LIMIT 100;
```

## Next Steps

✅ Your backend is now production-ready with persistent storage!

Consider adding:
- [ ] Authentication (JWT tokens)
- [ ] Rate limiting
- [ ] Historical analytics dashboard
- [ ] Alert notifications
