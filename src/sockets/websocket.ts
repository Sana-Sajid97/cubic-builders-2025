import { WebSocketServer, WebSocket } from 'ws';
import { config } from '../config/env.js';
import { Logger } from '../utils/logger.js';

export class WebSocketManager {
  private wss: WebSocketServer;
  private clients: Set<WebSocket>;
  private broadcastInterval: NodeJS.Timeout | null;

  constructor() {
    this.clients = new Set();
    this.broadcastInterval = null;
    
    // Create WebSocket server
    this.wss = new WebSocketServer({ 
      port: Number(config.wsPort),
      perMessageDeflate: false 
    });

    this.setupWebSocketServer();
  }

  private setupWebSocketServer(): void {
    this.wss.on('connection', (ws: WebSocket) => {
      Logger.info('New WebSocket client connected');
      this.clients.add(ws);

      // Send welcome message
      ws.send(JSON.stringify({
        type: 'connection',
        message: 'Connected to real-time analytics engine',
        timestamp: Date.now()
      }));

      // Handle client messages
      ws.on('message', (data: Buffer) => {
        try {
          const message = JSON.parse(data.toString());
          Logger.debug('Received message from client:', message);
          // Handle client requests here if needed
        } catch (error) {
          Logger.error('Failed to parse client message:', error);
        }
      });

      // Handle client disconnect
      ws.on('close', () => {
        Logger.info('WebSocket client disconnected');
        this.clients.delete(ws);
      });

      // Handle errors
      ws.on('error', (error) => {
        Logger.error('WebSocket client error:', error);
        this.clients.delete(ws);
      });
    });

    this.wss.on('error', (error) => {
      Logger.error('WebSocket server error:', error);
    });

    Logger.info(`WebSocket server started on port ${config.wsPort}`);
  }

  /**
   * Broadcast data to all connected clients
   */
  broadcast(data: any): void {
    const message = JSON.stringify(data);
    let sentCount = 0;

    this.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        try {
          client.send(message);
          sentCount++;
        } catch (error) {
          Logger.error('Failed to send message to client:', error);
          this.clients.delete(client);
        }
      }
    });

    if (sentCount > 0) {
      Logger.debug(`Broadcasted to ${sentCount} clients`);
    }
  }

  /**
   * Start periodic broadcasting of cached events (optional)
   */
  startBroadcast(intervalMs: number = 2000): void {
    if (this.broadcastInterval) {
      Logger.warn('Broadcast already started');
      return;
    }

    Logger.info(`Starting periodic broadcast every ${intervalMs}ms`);
    
    this.broadcastInterval = setInterval(() => {
      // Send heartbeat/status to connected clients
      this.broadcast({
        type: 'heartbeat',
        timestamp: Date.now(),
        connectedClients: this.clients.size
      });
    }, intervalMs);
  }

  /**
   * Stop periodic broadcasting
   */
  stopBroadcast(): void {
    if (this.broadcastInterval) {
      clearInterval(this.broadcastInterval);
      this.broadcastInterval = null;
      Logger.info('Broadcast stopped');
    }
  }

  /**
   * Get number of connected clients
   */
  getClientCount(): number {
    return this.clients.size;
  }

  /**
   * Close all connections and shut down server
   */
  shutdown(): void {
    Logger.info('Shutting down WebSocket server...');
    
    this.stopBroadcast();
    
    // Close all client connections
    this.clients.forEach((client) => {
      client.close(1000, 'Server shutting down');
    });
    
    this.clients.clear();
    
    // Close the server
    this.wss.close(() => {
      Logger.info('WebSocket server closed');
    });
  }
}

// Export singleton instance
export const wsManager = new WebSocketManager();
