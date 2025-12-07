# WebSocket Engine

Real-time communication engine for Qubic blockchain events and analytics.

## Features

- **Channel-based Broadcasting**: Subscribe to specific event types (events, analytics, whales, TVL, slippage)
- **Client Management**: Track and manage WebSocket connections with unique IDs
- **Subscription System**: Clients can subscribe/unsubscribe to specific channels
- **Health Monitoring**: Automatic ping/pong for connection health checks
- **Scalable Architecture**: Supports multiple concurrent connections

## Architecture

```
src/
├── sockets/
│   └── websocket.ts          # Main WebSocket server and manager
├── services/
│   └── clientManager.service.ts  # Client connection management
├── types/
│   └── websocket.types.ts    # TypeScript interfaces and enums
├── utils/
│   └── logger.ts             # Logging utility
└── config/
    └── env.ts                # Environment configuration
```

## Available Channels

- `all` - Receive all events (default)
- `events` - Blockchain events
- `analytics` - Analytics updates
- `whales` - Whale transaction alerts
- `tvl` - Total Value Locked updates
- `slippage` - Slippage alerts

## Message Types

### Client → Server

**Subscribe to channels:**
```json
{
  "type": "subscribe",
  "payload": {
    "channels": ["whales", "tvl"]
  }
}
```

**Unsubscribe from channels:**
```json
{
  "type": "unsubscribe",
  "payload": {
    "channels": ["events"]
  }
}
```

**Ping:**
```json
{
  "type": "ping"
}
```

### Server → Client

**Connection confirmation:**
```json
{
  "type": "connected",
  "payload": {
    "message": "Connected to real-time blockchain updates",
    "clientId": "uuid-here",
    "availableChannels": ["events", "analytics", "whales", "tvl", "slippage", "all"]
  },
  "timestamp": 1701964800000
}
```

**Events update:**
```json
{
  "type": "EVENTS_UPDATE",
  "payload": { /* event data */ },
  "timestamp": 1701964800000
}
```

**Whale alert:**
```json
{
  "type": "WHALE_ALERT",
  "payload": { /* whale transaction data */ },
  "timestamp": 1701964800000
}
```

## Usage

### Starting the WebSocket Server

```typescript
import { wsManager } from './sockets/websocket.js';

// Server starts automatically on initialization
// Default port from config.wsPort

// Get server stats
const stats = wsManager.getStats();
console.log(stats);
// { connectedClients: 5, uptime: 1234, port: 8080 }
```

### Broadcasting to Clients

```typescript
import { wsManager } from './sockets/websocket.js';
import { Channel, MessageType } from './types/websocket.types.js';

// Broadcast to all clients
wsManager.broadcast({
  type: MessageType.EVENTS_UPDATE,
  payload: { events: [...] }
});

// Broadcast to specific channel
wsManager.broadcastToChannel(
  Channel.WHALES,
  MessageType.WHALE_ALERT,
  { amount: 1000000, from: '0x...', to: '0x...' }
);

// Start periodic broadcasting
wsManager.startBroadcast(2000, () => {
  return { events: getLatestEvents() };
});

// Stop periodic broadcasting
wsManager.stopBroadcast();
```

### Integration with Other Services

```typescript
// Example: Analytics Engine Integration
import { wsManager } from './sockets/websocket.js';
import { Channel, MessageType } from './types/websocket.types.js';

// When TVL is computed
function onTVLComputed(tvlData: any) {
  wsManager.broadcastToChannel(
    Channel.TVL,
    MessageType.TVL_UPDATE,
    tvlData
  );
}

// When whale is detected
function onWhaleDetected(whaleData: any) {
  wsManager.broadcastToChannel(
    Channel.WHALES,
    MessageType.WHALE_ALERT,
    whaleData
  );
}
```

## Client Example (JavaScript)

```javascript
const ws = new WebSocket('ws://localhost:8080');

ws.onopen = () => {
  console.log('Connected to WebSocket server');
  
  // Subscribe to specific channels
  ws.send(JSON.stringify({
    type: 'subscribe',
    payload: {
      channels: ['whales', 'tvl']
    }
  }));
};

ws.onmessage = (event) => {
  const data = JSON.parse(event.data);
  console.log('Received:', data.type, data.payload);
  
  if (data.type === 'WHALE_ALERT') {
    // Handle whale alert
    console.log('Whale detected!', data.payload);
  }
};

ws.onerror = (error) => {
  console.error('WebSocket error:', error);
};

ws.onclose = () => {
  console.log('Disconnected from WebSocket server');
};
```

## Environment Variables

```env
WS_PORT=8080  # WebSocket server port
```

## Integration Points

This WebSocket engine is designed to work with:

- **Backend API** (`feature/backend-api`) - Receives blockchain events from webhook processing
- **Analytics Engine** (`feature/analytics-engine`) - Broadcasts computed analytics (TVL, whales, slippage)
- **Frontend Dashboard** (`feature/frontend-dashboard`) - Provides real-time updates to UI

## Development

### Run the WebSocket Server

```bash
npm install
npm run dev
```

### Test WebSocket Connection

```bash
# Using wscat
npm install -g wscat
wscat -c ws://localhost:8080

# Subscribe to whales channel
> {"type":"subscribe","payload":{"channels":["whales"]}}
```

## API

### WebSocketManager

- `broadcast(data, channel?)` - Broadcast message to all or specific channel
- `broadcastToChannel(channel, type, payload)` - Broadcast typed message to channel
- `startBroadcast(intervalMs, dataCallback)` - Start periodic broadcasting
- `stopBroadcast()` - Stop periodic broadcasting
- `getStats()` - Get server statistics
- `shutdown()` - Gracefully shutdown server

### ClientManager

- `addClient(ws)` - Add new WebSocket client
- `removeClient(clientId)` - Remove client
- `getClient(clientId)` - Get client by ID
- `getAllClients()` - Get all connected clients
- `getClientsByChannel(channel)` - Get clients subscribed to channel
- `subscribe(clientId, channels)` - Subscribe client to channels
- `unsubscribe(clientId, channels)` - Unsubscribe client from channels
- `getClientCount()` - Get total number of clients

## Future Enhancements

- [ ] Authentication/Authorization for WebSocket connections
- [ ] Rate limiting per client
- [ ] Message queue for offline clients
- [ ] Redis adapter for horizontal scaling
- [ ] Compression for large payloads
- [ ] Binary message support
- [ ] Room-based broadcasting
