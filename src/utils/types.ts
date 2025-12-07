export interface WebhookEvent {
  id: string;
  type: string;
  event?: string;
  timestamp: number;
  data?: any;
  token?: string;
  value?: number;
  from?: string;
  to?: string;
  [key: string]: any;
}

export interface EasyConnectPayload {
  event: string;
  token: string;
  value?: number;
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
  metadata: Record<string, any>;
}

export interface AnalyticsMetrics {
  tvl?: number;
  whales?: any[];
  slippage?: number;
  topTransfers?: any[];
}
