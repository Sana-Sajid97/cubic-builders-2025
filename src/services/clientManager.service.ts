import WebSocket from 'ws';
import { v4 as uuidv4 } from 'uuid';
import { WebSocketClient, ClientSubscription, Channel } from '../types/websocket.types.js';

export class ClientManager {
  private clients: Map<string, WebSocketClient>;

  constructor() {
    this.clients = new Map();
  }

  addClient(ws: WebSocket): string {
    const clientId = uuidv4();
    const client: WebSocketClient = {
      id: clientId,
      ws,
      subscription: {
        channels: new Set([Channel.ALL]),
        filters: {}
      },
      connectedAt: Date.now()
    };

    this.clients.set(clientId, client);
    return clientId;
  }

  removeClient(clientId: string): void {
    this.clients.delete(clientId);
  }

  getClient(clientId: string): WebSocketClient | undefined {
    return this.clients.get(clientId);
  }

  getAllClients(): WebSocketClient[] {
    return Array.from(this.clients.values());
  }

  getClientsByChannel(channel: Channel): WebSocketClient[] {
    return this.getAllClients().filter(client => 
      client.subscription.channels.has(channel) || 
      client.subscription.channels.has(Channel.ALL)
    );
  }

  subscribe(clientId: string, channels: string[]): boolean {
    const client = this.clients.get(clientId);
    if (!client) return false;

    channels.forEach(channel => {
      client.subscription.channels.add(channel as Channel);
    });

    return true;
  }

  unsubscribe(clientId: string, channels: string[]): boolean {
    const client = this.clients.get(clientId);
    if (!client) return false;

    channels.forEach(channel => {
      client.subscription.channels.delete(channel as Channel);
    });

    // If no channels left, add ALL channel
    if (client.subscription.channels.size === 0) {
      client.subscription.channels.add(Channel.ALL);
    }

    return true;
  }

  updateLastPing(clientId: string): void {
    const client = this.clients.get(clientId);
    if (client) {
      client.lastPing = Date.now();
    }
  }

  getClientCount(): number {
    return this.clients.size;
  }
}

export const clientManager = new ClientManager();
