import WebSocket, { WebSocketServer } from 'ws';
import { Logger } from '../utils/logger.js';
import { config } from '../config/env.js';
import { eventProcessorService } from '../services/eventProcessor.service.js';

export class WebSocketManager {
  private wss: WebSocketServer;
  private clients: Set<WebSocket>;
  private broadcastInterval: NodeJS.Timeout | null = null;

  constructor(port: number = Number(config.wsPort)) {
    this.wss = new WebSocketServer({ port });
    this.clients = new Set();
    this.initialize();
  }

  private initialize(): void {
    this.wss.on('connection', (ws: WebSocket) => {
      Logger.info('New WebSocket connection');
      this.clients.add(ws);

      ws.on('message', (message: string) => {
        Logger.info(`Received: ${message}`);
      });

      ws.on('close', () => {
        Logger.info('WebSocket connection closed');
        this.clients.delete(ws);
      });

      ws.send(JSON.stringify({ 
        type: 'connected', 
        message: 'Connected to real-time blockchain updates' 
      }));
    });

    Logger.info(`WebSocket server started on port ${config.wsPort}`);
  }

  broadcast(data: any): void {
    const message = JSON.stringify(data);
    this.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message);
      }
    });
  }

  // Push recent events every few seconds
  startBroadcast(intervalMs: number = 2000): void {
    if (this.broadcastInterval) {
      Logger.warn('Broadcast interval already running');
      return;
    }

    this.broadcastInterval = setInterval(() => {
      const events = eventProcessorService.getAllEvents();
      this.broadcast({ 
        type: 'EVENTS_UPDATE', 
        payload: events,
        timestamp: Date.now()
      });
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
}

export const wsManager = new WebSocketManager();
