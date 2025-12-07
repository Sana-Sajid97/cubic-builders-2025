import WebSocket from 'ws';

export interface WebSocketMessage {
  type: string;
  payload?: any;
  timestamp: number;
}

export interface ClientSubscription {
  channels: Set<string>;
  filters?: Record<string, any>;
}

export interface WebSocketClient {
  id: string;
  ws: WebSocket;
  subscription: ClientSubscription;
  connectedAt: number;
  lastPing?: number;
}

export enum MessageType {
  CONNECTED = 'connected',
  SUBSCRIBE = 'subscribe',
  UNSUBSCRIBE = 'unsubscribe',
  EVENTS_UPDATE = 'EVENTS_UPDATE',
  ANALYTICS_UPDATE = 'ANALYTICS_UPDATE',
  WHALE_ALERT = 'WHALE_ALERT',
  TVL_UPDATE = 'TVL_UPDATE',
  SLIPPAGE_ALERT = 'SLIPPAGE_ALERT',
  ERROR = 'error',
  PING = 'ping',
  PONG = 'pong'
}

export enum Channel {
  EVENTS = 'events',
  ANALYTICS = 'analytics',
  WHALES = 'whales',
  TVL = 'tvl',
  SLIPPAGE = 'slippage',
  ALL = 'all'
}
