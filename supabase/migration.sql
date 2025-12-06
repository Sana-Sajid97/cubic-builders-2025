-- Supabase Migration: Create tables for blockchain events and analytics
-- Run this in your Supabase SQL Editor
-- This script is idempotent - safe to run multiple times

-- Table for storing normalized blockchain events
CREATE TABLE IF NOT EXISTS blockchain_events (
  id TEXT PRIMARY KEY,
  category TEXT NOT NULL,
  type TEXT NOT NULL,
  timestamp BIGINT NOT NULL,
  amount NUMERIC,
  "from" TEXT,
  "to" TEXT,
  metadata JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for faster queries
CREATE INDEX IF NOT EXISTS idx_blockchain_events_category ON blockchain_events(category);
CREATE INDEX IF NOT EXISTS idx_blockchain_events_type ON blockchain_events(type);
CREATE INDEX IF NOT EXISTS idx_blockchain_events_timestamp ON blockchain_events(timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_blockchain_events_metadata ON blockchain_events USING GIN(metadata);
CREATE INDEX IF NOT EXISTS idx_blockchain_events_created_at ON blockchain_events(created_at DESC);

-- Table for storing computed analytics metrics
CREATE TABLE IF NOT EXISTS analytics_metrics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  metric_type TEXT NOT NULL,
  token TEXT,
  value JSONB NOT NULL,
  calculated_at TIMESTAMPTZ DEFAULT NOW(),
  metadata JSONB
);

-- Indexes for metrics queries
CREATE INDEX IF NOT EXISTS idx_analytics_metrics_type ON analytics_metrics(metric_type);
CREATE INDEX IF NOT EXISTS idx_analytics_metrics_token ON analytics_metrics(token);
CREATE INDEX IF NOT EXISTS idx_analytics_metrics_calculated_at ON analytics_metrics(calculated_at DESC);
CREATE INDEX IF NOT EXISTS idx_analytics_metrics_type_token ON analytics_metrics(metric_type, token);

-- Enable Row Level Security (RLS)
ALTER TABLE blockchain_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE analytics_metrics ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist (to make script re-runnable)
DROP POLICY IF EXISTS "Enable read access for all users" ON blockchain_events;
DROP POLICY IF EXISTS "Enable insert access for all users" ON blockchain_events;
DROP POLICY IF EXISTS "Enable read access for all users" ON analytics_metrics;
DROP POLICY IF EXISTS "Enable insert access for all users" ON analytics_metrics;

-- Create policies for public access (adjust based on your security needs)
CREATE POLICY "Enable read access for all users" ON blockchain_events
  FOR SELECT USING (true);

CREATE POLICY "Enable insert access for all users" ON blockchain_events
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Enable read access for all users" ON analytics_metrics
  FOR SELECT USING (true);

CREATE POLICY "Enable insert access for all users" ON analytics_metrics
  FOR INSERT WITH CHECK (true);

-- Optional: Create a view for recent events (last 24 hours)
CREATE OR REPLACE VIEW recent_events AS
SELECT * FROM blockchain_events
WHERE created_at > NOW() - INTERVAL '24 hours'
ORDER BY created_at DESC;

-- Optional: Create a view for latest metrics per type
CREATE OR REPLACE VIEW latest_metrics AS
SELECT DISTINCT ON (metric_type, token)
  id,
  metric_type,
  token,
  value,
  calculated_at,
  metadata
FROM analytics_metrics
ORDER BY metric_type, token, calculated_at DESC;

-- Add comments
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_description 
    WHERE objoid = 'blockchain_events'::regclass
  ) THEN
    COMMENT ON TABLE blockchain_events IS 'Stores normalized blockchain events from EasyConnect webhooks';
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM pg_description 
    WHERE objoid = 'analytics_metrics'::regclass
  ) THEN
    COMMENT ON TABLE analytics_metrics IS 'Stores computed analytics metrics (TVL, slippage, whale activity, etc.)';
  END IF;
END $$;
