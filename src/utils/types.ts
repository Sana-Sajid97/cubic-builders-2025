// filepath: /Users/hanatawfik/cubic-builders-2025/src/utils/types.ts
export interface WebhookEvent {
  id: string;
  event: string;
  token?: string;
  value?: number;
  from?: string;
  to?: string;
  timestamp?: number;
  [key: string]: any;
}

export interface NormalizedEvent {
  id: string;
  category: string;
  type: string;
  timestamp: number;
  amount?: number;
  from?: string;
  to?: string;
  metadata?: Record<string, any>;
}

export interface AnalyticsMetrics {
  tvl: number;
  whales: NormalizedEvent[];
  slippage: number;
  topTransfers: NormalizedEvent[];
}
