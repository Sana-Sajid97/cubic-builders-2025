// filepath: /Users/hanatawfik/cubic-builders-2025/src/services/database.service.ts
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { config } from '../config/env.js';
import { NormalizedEvent, AnalyticsMetrics } from '../utils/types.js';
import { Logger } from '../utils/logger.js';

export interface DatabaseEvent extends NormalizedEvent {
  created_at?: string;
}

export interface StoredMetrics {
  id?: string;
  metric_type: string;
  token?: string | undefined;
  value: any;
  calculated_at: string;
  metadata?: Record<string, any> | undefined;
}

class DatabaseService {
  private supabase: SupabaseClient | null = null;
  private isInitialized = false;

  constructor() {
    this.initialize();
  }

  private initialize(): void {
    try {
      if (!config.supabase.url || !config.supabase.anonKey) {
        Logger.warn('⚠️  Supabase credentials not configured. Database features disabled.');
        return;
      }

      this.supabase = createClient(config.supabase.url, config.supabase.anonKey);
      this.isInitialized = true;
      Logger.info('✅ Supabase client initialized');
    } catch (error) {
      Logger.error('Failed to initialize Supabase:', error);
    }
  }

  async saveEvent(event: NormalizedEvent): Promise<void> {
    if (!this.isInitialized || !this.supabase) {
      Logger.warn('Database not initialized, skipping event save');
      return;
    }

    try {
      const dbEvent: DatabaseEvent = {
        ...event,
        created_at: new Date().toISOString(),
      };

      const { error } = await this.supabase
        .from('blockchain_events')
        .insert(dbEvent);

      if (error) {
        Logger.error('Error saving event to database:', error);
      }
    } catch (error) {
      Logger.error('Failed to save event:', error);
    }
  }

  async getEvents(filters?: {
    category?: string;
    type?: string;
    limit?: number;
    startTime?: number;
    endTime?: number;
  }): Promise<NormalizedEvent[]> {
    if (!this.isInitialized || !this.supabase) {
      return [];
    }

    try {
      let query = this.supabase
        .from('blockchain_events')
        .select('*')
        .order('timestamp', { ascending: false });

      if (filters?.category) {
        query = query.eq('category', filters.category);
      }
      if (filters?.type) {
        query = query.eq('type', filters.type);
      }
      if (filters?.startTime) {
        query = query.gte('timestamp', filters.startTime);
      }
      if (filters?.endTime) {
        query = query.lte('timestamp', filters.endTime);
      }
      if (filters?.limit) {
        query = query.limit(filters.limit);
      }

      const { data, error } = await query;

      if (error) {
        Logger.error('Error fetching events:', error);
        return [];
      }

      return data || [];
    } catch (error) {
      Logger.error('Failed to fetch events:', error);
      return [];
    }
  }

  async getEventsByToken(token: string, limit = 100): Promise<NormalizedEvent[]> {
    if (!this.isInitialized || !this.supabase) {
      return [];
    }

    try {
      const { data, error } = await this.supabase
        .from('blockchain_events')
        .select('*')
        .contains('metadata', { token })
        .order('timestamp', { ascending: false })
        .limit(limit);

      if (error) {
        Logger.error('Error fetching token events:', error);
        return [];
      }

      return data || [];
    } catch (error) {
      Logger.error('Failed to fetch token events:', error);
      return [];
    }
  }

  async saveMetrics(metricType: string, value: any, token?: string, metadata?: Record<string, any>): Promise<void> {
    if (!this.isInitialized || !this.supabase) {
      return;
    }

    try {
      const metrics: StoredMetrics = {
        metric_type: metricType,
        token,
        value,
        calculated_at: new Date().toISOString(),
        metadata,
      };

      const { error } = await this.supabase
        .from('analytics_metrics')
        .insert(metrics);

      if (error) {
        Logger.error('Error saving metrics:', error);
      }
    } catch (error) {
      Logger.error('Failed to save metrics:', error);
    }
  }

  async getLatestMetrics(metricType: string, token?: string): Promise<any> {
    if (!this.isInitialized || !this.supabase) {
      return null;
    }

    try {
      let query = this.supabase
        .from('analytics_metrics')
        .select('*')
        .eq('metric_type', metricType)
        .order('calculated_at', { ascending: false })
        .limit(1);

      if (token) {
        query = query.eq('token', token);
      }

      const { data, error } = await query;

      if (error) {
        Logger.error('Error fetching metrics:', error);
        return null;
      }

      return data?.[0]?.value || null;
    } catch (error) {
      Logger.error('Failed to fetch metrics:', error);
      return null;
    }
  }

  async getMetricsHistory(metricType: string, token?: string, limit = 100): Promise<StoredMetrics[]> {
    if (!this.isInitialized || !this.supabase) {
      return [];
    }

    try {
      let query = this.supabase
        .from('analytics_metrics')
        .select('*')
        .eq('metric_type', metricType)
        .order('calculated_at', { ascending: false })
        .limit(limit);

      if (token) {
        query = query.eq('token', token);
      }

      const { data, error } = await query;

      if (error) {
        Logger.error('Error fetching metrics history:', error);
        return [];
      }

      return data || [];
    } catch (error) {
      Logger.error('Failed to fetch metrics history:', error);
      return [];
    }
  }

  isReady(): boolean {
    return this.isInitialized;
  }
}

export const databaseService = new DatabaseService();
