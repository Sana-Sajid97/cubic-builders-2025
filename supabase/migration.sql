-- Cubic Builders 2025 - Supabase Database Schema
-- Run this in your Supabase SQL Editor

-- Create blockchain_events table
CREATE TABLE IF NOT EXISTS blockchain_events (
  id TEXT PRIMARY KEY,
  category TEXT NOT NULL,
  type TEXT NOT NULL,
  timestamp BIGINT NOT NULL,
  amount NUMERIC,
  "from" TEXT,
  "to" TEXT,
  metadata JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create analytics_metrics table
CREATE TABLE IF NOT EXISTS analytics_metrics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  metric_type TEXT NOT NULL,
  token TEXT,
  value JSONB NOT NULL,
  calculated_at BIGINT NOT NULL,
  metadata JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_events_timestamp ON blockchain_events(timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_events_category ON blockchain_events(category);
CREATE INDEX IF NOT EXISTS idx_events_token ON blockchain_events((metadata->>'token'));
CREATE INDEX IF NOT EXISTS idx_metrics_type ON analytics_metrics(metric_type);
CREATE INDEX IF NOT EXISTS idx_metrics_token ON analytics_metrics(token);
CREATE INDEX IF NOT EXISTS idx_metrics_calculated ON analytics_metrics(calculated_at DESC);

-- Enable Row Level Security (RLS)
ALTER TABLE blockchain_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE analytics_metrics ENABLE ROW LEVEL SECURITY;

-- Create policies to allow public read access (adjust based on your security needs)
CREATE POLICY "Allow public read access to events"
  ON blockchain_events FOR SELECT
  USING (true);

CREATE POLICY "Allow public read access to metrics"
  ON analytics_metrics FOR SELECT
  USING (true);

-- Create policies to allow service role to insert/update (for your backend)
CREATE POLICY "Allow service role to insert events"
  ON blockchain_events FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Allow service role to insert metrics"
  ON analytics_metrics FOR INSERT
  WITH CHECK (true);
