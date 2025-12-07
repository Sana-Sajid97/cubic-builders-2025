import WebSocket, { WebSocketServer } from 'ws';
import { Logger } from '../utils/logger.js';
import { config } from '../config/env.js';
import { clientManager } from '../services/clientManager.service.js';
import { MessageType, Channel, WebSocketMessage } from '../types/websocket.types.js';

export class WebSocketManager {
  private wss: WebSocketServer;
  private broadcastInterval: NodeJS.Timeout | null = null;
  private pingInterval: NodeJS.Timeout | null = null;
  private clientIdMap: WeakMap<WebSocket, string>;

  constructor(port: number = Number(config.wsPort)) {
    this.wss = new WebSocketServer({ port });
    this.clientIdMap = new WeakMap();
    this.initialize();
  }

  private initialize(): void {
    this.wss.on('connection', (ws: WebSocket) => {
      const clientId = clientManager.addClient(ws);
      this.clientIdMap.set(ws, clientId);
      
      Logger.info(`New WebSocket connection: ${clientId}`);

      ws.on('message', (message: string) => {
        this.handleMessage(clientId, message);
      });

      ws.on('close', () => {
        Logger.info(`WebSocket connection closed: ${clientId}`);
        clientManager.removeClient(clientId);
      });

      ws.on('error', (error) => {
        Logger.error(`WebSocket error for client ${clientId}: ${error.message}`);
      });

      this.sendToClient(clientId, {
        type: MessageType.CONNECTED,
        payload: { 
          message: 'Connected to real-time blockchain updates',
          clientId,
          availableChannels: Object.values(Channel)
        },
        timestamp: Date.now()
      });
    });

    this.startPingInterval();
    Logger.info(`WebSocket server started on port ${config.wsPort}`);
  }

  private handleMessage(clientId: string, message: string): void {
    try {
      const data = JSON.parse(message);
      Logger.info(`Received from ${clientId}: ${data.type}`);

      switch (data.type) {
        case MessageType.SUBSCRIBE:
          this.handleSubscribe(clientId, data.payload?.channels || []);
          break;
        case MessageType.UNSUBSCRIBE:
          this.handleUnsubscribe(clientId, data.payload?.channels || []);
          break;
        case MessageType.PING:
          this.handlePing(clientId);
          break;
        default:
          Logger.warn(`Unknown message type: ${data.type}`);
      }
    } catch (error) {
      Logger.error(`Error parsing message from ${clientId}: ${error}`);
      this.sendToClient(clientId, {
        type: MessageType.ERROR,
        payload: { message: 'Invalid message format' },
        timestamp: Date.now()
      });
    }
  }

  private handleSubscribe(clientId: string, channels: string[]): void {
    const success = clientManager.subscribe(clientId, channels);
    this.sendToClient(clientId, {
      type: MessageType.SUBSCRIBE,
      payload: { 
        success,
        channels,
        message: success ? 'Subscribed successfully' : 'Subscription failed'
      },
      timestamp: Date.now()
    });
  }

  private handleUnsubscribe(clientId: string, channels: string[]): void {
    const success = clientManager.unsubscribe(clientId, channels);
    this.sendToClient(clientId, {
      type: MessageType.UNSUBSCRIBE,
      payload: { 
        success,
        channels,
        message: success ? 'Unsubscribed successfully' : 'Unsubscribe failed'
      },
      timestamp: Date.now()
    });
  }

  private handlePing(clientId: string): void {
    clientManager.updateLastPing(clientId);
    this.sendToClient(clientId, {
      type: MessageType.PONG,
      payload: {},
      timestamp: Date.now()
    });
  }

  private sendToClient(clientId: string, message: WebSocketMessage): void {
    const client = clientManager.getClient(clientId);
    if (client && client.ws.readyState === WebSocket.OPEN) {
      client.ws.send(JSON.stringify(message));
    }
  }

  broadcast(data: any, channel: Channel = Channel.ALL): void {
    const message: WebSocketMessage = {
      type: data.type || MessageType.EVENTS_UPDATE,
      payload: data.payload || data,
      timestamp: data.timestamp || Date.now()
    };

    const clients = channel === Channel.ALL 
      ? clientManager.getAllClients()
      : clientManager.getClientsByChannel(channel);

    const messageStr = JSON.stringify(message);
    let sentCount = 0;

    clients.forEach((client) => {
      if (client.ws.readyState === WebSocket.OPEN) {
        client.ws.send(messageStr);
        sentCount++;
      }
    });

    Logger.info(`Broadcast to ${sentCount}/${clients.length} clients on channel: ${channel}`);
  }

  broadcastToChannel(channel: Channel, type: MessageType, payload: any): void {
    this.broadcast({
      type,
      payload,
      timestamp: Date.now()
    }, channel);
  }

  // Push events periodically (for backwards compatibility)
  startBroadcast(intervalMs: number = 2000, dataCallback?: () => any): void {
    if (this.broadcastInterval) {
      Logger.warn('Broadcast interval already running');
      return;
    }

    this.broadcastInterval = setInterval(() => {
      if (dataCallback) {
        const data = dataCallback();
        this.broadcast({ 
          type: MessageType.EVENTS_UPDATE, 
          payload: data,
          timestamp: Date.now()
        });
      }
    }, intervalMs);

    Logger.info(`Started auto-broadcast with ${intervalMs}ms interval`);
  }

  stopBroadcast(): void {
    if (this.broadcastInterval) {
      clearInterval(this.broadcastInterval);
      this.broadcastInterval = null;
      Logger.info('Stopped auto-broadcast');
    }
  }

  private startPingInterval(): void {
    this.pingInterval = setInterval(() => {
      const clients = clientManager.getAllClients();
      clients.forEach(client => {
        if (client.ws.readyState === WebSocket.OPEN) {
          client.ws.ping();
        }
      });
    }, 30000); // Ping every 30 seconds
  }

  getStats() {
    return {
      connectedClients: clientManager.getClientCount(),
      uptime: process.uptime(),
      port: config.wsPort
    };
  }

  shutdown(): void {
    this.stopBroadcast();
    if (this.pingInterval) {
      clearInterval(this.pingInterval);
    }
    this.wss.close();
    Logger.info('WebSocket server shut down');
  }
}

export const wsManager = new WebSocketManager();
