// filepath: /Users/hanatawfik/cubic-builders-2025/src/services/database.service.ts
import { createClient } from '@supabase/supabase-js';
import { config } from '../config/env.js';
import type { NormalizedEvent, AnalyticsMetrics } from '../utils/types.js';
import { Logger } from '../utils/logger.js';

class DatabaseService {
  private supabase;

  constructor() {
    this.supabase = createClient(config.supabase.url, config.supabase.anonKey);
  }

  async saveEvent(event: NormalizedEvent): Promise<void> {
    try {
      const { error } = await this.supabase.from('blockchain_events').insert({
        id: event.id,
        category: event.category,
        type: event.type,
        timestamp: event.timestamp,
        amount: event.amount,
        from: event.from,
        to: event.to,
        metadata: event.metadata,
      });

      if (error) throw error;
      Logger.info(`Event saved to database: ${event.id}`);
    } catch (error) {
      Logger.error('Failed to save event to database:', error);
      throw error;
    }
  }

  async getEvents(limit: number = 100): Promise<NormalizedEvent[]> {
    try {
      const { data, error } = await this.supabase
        .from('blockchain_events')
        .select('*')
        .order('timestamp', { ascending: false })
        .limit(limit);

      if (error) throw error;
      return data || [];
    } catch (error) {
      Logger.error('Failed to fetch events:', error);
      return [];
    }
  }

  async getEventsByToken(token: string, limit: number = 100): Promise<NormalizedEvent[]> {
    try {
      const { data, error } = await this.supabase
        .from('blockchain_events')
        .select('*')
        .eq('metadata->>token', token)
        .order('timestamp', { ascending: false })
        .limit(limit);

      if (error) throw error;
      return data || [];
    } catch (error) {
      Logger.error(`Failed to fetch events for token ${token}:`, error);
      return [];
    }
  }

  async saveMetrics(metricType: string, value: any, token?: string): Promise<void> {
    try {
      const { error } = await this.supabase.from('analytics_metrics').insert({
        metric_type: metricType,
        token: token,
        value: value,
        calculated_at: Date.now(),
        metadata: {},
      });

      if (error) throw error;
      Logger.info(`Metrics saved: ${metricType}`);
    } catch (error) {
      Logger.error('Failed to save metrics:', error);
    }
  }

  async getMetrics(metricType?: string): Promise<any[]> {
    try {
      let query = this.supabase
        .from('analytics_metrics')
        .select('*')
        .order('calculated_at', { ascending: false });

      if (metricType) {
        query = query.eq('metric_type', metricType);
      }

      const { data, error } = await query.limit(100);

      if (error) throw error;
      return data || [];
    } catch (error) {
      Logger.error('Failed to fetch metrics:', error);
      return [];
    }
  }
}

export const databaseService = new DatabaseService();
