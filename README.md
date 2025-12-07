# Real-Time Analytics Engine with WebSocket Support

A comprehensive blockchain analytics platform integrating **Backend API**, **Analytics Engine**, and **WebSocket Engine** for real-time event streaming and analytics.

## 🚀 Features

### Backend API
- RESTful API endpoints for blockchain data
- Webhook integration for EasyConnect events
- Event processing and normalization
- Supabase integration for persistent storage

### Analytics Engine
- Real-time TVL (Total Value Locked) computation
- Whale detection and tracking
- Slippage estimation
- Top transfers analysis
- Token-specific metrics

### WebSocket Engine
- Real-time event broadcasting
- Channel-based subscriptions
- Client management with unique IDs
- Ping/pong heartbeat mechanism
- Multiple message types and channels

## 📡 WebSocket Channels

Connect to `ws://localhost:8080` and subscribe to specific channels:

- **`events`** - Real-time blockchain events
- **`analytics`** - General analytics updates
- **`whales`** - Whale transaction alerts
- **`tvl`** - Total Value Locked updates
- **`slippage`** - High slippage alerts
- **`all`** - All updates (default)

### WebSocket Message Types

```typescript
enum MessageType {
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
```

### Example WebSocket Client

```javascript
const ws = new WebSocket('ws://localhost:8080');

ws.onopen = () => {
  console.log('Connected to WebSocket server');
  
  // Subscribe to specific channels
  ws.send(JSON.stringify({
    type: 'subscribe',
    payload: {
      channels: ['whales', 'tvl', 'slippage']
    }
  }));
};

ws.onmessage = (event) => {
  const data = JSON.parse(event.data);
  console.log('Received:', data);
  
  switch(data.type) {
    case 'WHALE_ALERT':
      console.log('🐋 Whale detected:', data.payload);
      break;
    case 'TVL_UPDATE':
      console.log('💰 TVL updated:', data.payload);
      break;
    case 'SLIPPAGE_ALERT':
      console.log('⚠️ High slippage:', data.payload);
      break;
  }
};
```

## 🛠️ Setup

### Prerequisites
- Node.js 18+
- Supabase account (for persistence)
- RPC endpoint for blockchain queries

### Installation

```bash
npm install
```

### Environment Variables

Create a `.env` file:

```env
PORT=3000
WS_PORT=8080
NODE_ENV=development
RPC_URL=your_rpc_endpoint
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_supabase_key
```

### Run Development Server

```bash
npm run dev
```

### Build for Production

```bash
npm run build
npm start
```

## 📚 API Endpoints

### Webhooks
- `POST /api/webhook` - Receive blockchain events from EasyConnect

### Analytics
- `GET /api/analytics/metrics` - Get all analytics metrics
- `GET /api/analytics/tvl` - Get Total Value Locked
- `GET /api/analytics/whales` - Get whale transactions
- `GET /api/analytics/events` - Get all events
- `GET /api/analytics/tokens/:token` - Get token analytics
- `GET /api/analytics/tokens/:token/metrics` - Get detailed token metrics

### Agent (AI Integration)
- `POST /api/agent/query` - Query the AI agent for insights

## 🔄 Real-Time Integration Flow

1. **Webhook Receives Event** → Event is normalized and stored
2. **WebSocket Broadcasts** → Event sent to subscribed clients on `events` channel
3. **Analytics Computed** → Metrics calculated and broadcast on relevant channels
4. **Alerts Triggered** → Whale/Slippage alerts sent to specific channels

## 🏗️ Architecture

```
┌─────────────────┐
│  EasyConnect    │
│    Webhook      │
└────────┬────────┘
         │
         ▼
┌─────────────────┐      ┌──────────────────┐
│  Backend API    │─────▶│  Event Processor │
│  (Express)      │      │  & Normalizer    │
└────────┬────────┘      └────────┬─────────┘
         │                        │
         │                        ▼
         │               ┌─────────────────┐
         │               │    Supabase     │
         │               │    Database     │
         │               └─────────────────┘
         │
         ▼
┌─────────────────┐      ┌──────────────────┐
│ Analytics Engine│─────▶│  WebSocket       │
│ (TVL, Whales,   │      │  Broadcasting    │
│  Slippage)      │      │  Engine          │
└─────────────────┘      └────────┬─────────┘
                                  │
                                  ▼
                         ┌─────────────────┐
                         │  Connected      │
                         │  WebSocket      │
                         │  Clients        │
                         └─────────────────┘
```

## 🧩 Integration Summary

### ✅ Successfully Integrated:

1. **WebSocket Engine** from `feature/websocket-engine` branch
   - Advanced client management with UUIDs
   - Channel-based subscription system
   - Message type handling
   - Heartbeat/ping mechanism

2. **Backend API** from `feature/backend-api` branch
   - Express server with RESTful endpoints
   - Webhook processing
   - Event normalization

3. **Analytics Engine** from `feature/analytics-engine` branch
   - TVL computation
   - Whale detection
   - Slippage estimation
   - Token analytics

### 🔗 Integration Points:

- **Webhook Controller** → Broadcasts new events via WebSocket
- **Analytics Controller** → Broadcasts metrics updates via WebSocket channels
- **Server** → Integrates all components with auto-broadcast functionality
- **Event Processor** → Shared between API and WebSocket for real-time updates

## 📝 License

ISC
