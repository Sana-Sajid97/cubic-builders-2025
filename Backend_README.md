# Cubic Builders 2025 - Blockchain Analytics Backend

Real-time blockchain analytics processing service with Supabase integration.

## Features

✅ **Webhook Reception**: Receives blockchain events from EasyConnect  
✅ **Event Processing**: Normalizes and categorizes blockchain events  
✅ **Real-Time Analytics**: TVL, whale detection, slippage calculation, top transfers  
✅ **Persistent Storage**: Supabase PostgreSQL database  
✅ **WebSocket Broadcasting**: Real-time event updates to clients  
✅ **RESTful API**: Complete analytics endpoints  

## Architecture

```
EasyConnect Webhook → Process & Normalize → Supabase Database
                                           ↓
                                    In-Memory Cache
                                           ↓
                            Analytics Engine + WebSocket Broadcast
```

## Tech Stack

- **Runtime**: Node.js + TypeScript
- **Framework**: Express.js
- **Database**: Supabase (PostgreSQL)
- **Real-Time**: WebSocket (ws)
- **Analytics**: Custom algorithms

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Supabase

1. Go to [Supabase](https://app.supabase.com) and create a new project
2. Copy your project URL and anon key from Settings → API
3. Run the SQL migration in Supabase SQL Editor:

```bash
# Open supabase/migration.sql and run it in your Supabase SQL Editor
```

### 3. Environment Variables

Create a `.env` file (copy from `.env.example`):

```bash
cp .env.example .env
```

Edit `.env` with your Supabase credentials:

```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key-here
```

### 4. Run the Server

```bash
# Development
npm run dev

# Build
npm run build

# Production
npm start
```

## API Endpoints

### Webhook
- `POST /api/webhook` - Receive EasyConnect events

### Analytics
- `GET /api/analytics/metrics` - Get all metrics (TVL, whales, slippage, top transfers)
- `GET /api/analytics/tvl` - Get Total Value Locked
- `GET /api/analytics/whales` - Get whale activity
- `GET /api/analytics/events` - Get all blockchain events
- `GET /api/analytics/token/:token` - Get token-specific analytics
- `GET /api/analytics/token/:token/metrics` - Get token metrics (TVL change, top transfers, slippage)

### Agent (AI-Ready)
- `GET /api/agent/query/token/:token/volume` - Get token trading volume
- `GET /api/agent/query/token/:token/participants` - Get unique participants count

### Health
- `GET /health` - Server health check

## WebSocket

Connect to `ws://localhost:8080` to receive real-time events:

```javascript
const ws = new WebSocket('ws://localhost:8080');

ws.onmessage = (event) => {
  const data = JSON.parse(event.data);
  console.log('New event:', data);
};
```

## EasyConnect Webhook Format

Send POST requests to `/api/webhook` with:

```json
{
  "event": "transfer",
  "token": "QBC",
  "value": 1000,
  "from": "0x123...",
  "to": "0x456..."
}
```

## Database Schema

### blockchain_events
- `id` - Unique event identifier
- `category` - Event category (transaction, liquidity, etc.)
- `type` - Event type
- `timestamp` - Event timestamp (Unix)
- `amount` - Transaction amount
- `from` - Sender address
- `to` - Recipient address
- `metadata` - Additional event data (JSONB)
- `created_at` - Database insert time

### analytics_metrics
- `id` - UUID
- `metric_type` - Type of metric (tvl, slippage, whales, etc.)
- `token` - Token symbol (optional)
- `value` - Metric value (JSONB)
- `calculated_at` - Calculation timestamp
- `metadata` - Additional metric data (JSONB)

## Analytics Algorithms

### TVL (Total Value Locked)
Sums all deposit/liquidity events minus withdrawals

### Whale Detection
Identifies transactions above threshold (default: 10,000 units)

### Slippage Calculation
Compares latest price to average: `((latest - avg) / avg) * 100`

### Top Transfers
Sorts and returns top N transfers by amount

## Project Structure

```
src/
├── app.ts                  # Express app setup
├── server.ts              # Server entry point
├── config/
│   ├── constants.ts       # App constants
│   └── env.ts            # Environment config
├── controllers/
│   ├── analytics.controller.ts
│   └── webhook.controller.ts
├── core/
│   ├── analytics/        # Analytics algorithms
│   ├── blockchain/       # RPC client (placeholder)
│   ├── cache/           # In-memory cache
│   └── normalization/   # Event normalization
├── routes/
│   ├── agent.route.ts
│   ├── analytics.route.ts
│   └── webhook.route.ts
├── services/
│   ├── analytics.service.ts      # Analytics logic
│   ├── database.service.ts       # Supabase integration
│   └── eventProcessor.service.ts # Event processing
├── sockets/
│   └── websocket.ts      # WebSocket server
└── utils/
    ├── logger.ts         # Logging utility
    ├── types.ts          # TypeScript types
    └── validator.ts      # Input validation
```

## Next Steps / Roadmap

### Phase 1: Production Ready (Recommended)
- [x] ✅ Supabase database integration
- [ ] Add authentication (JWT/API keys)
- [ ] Add rate limiting
- [ ] Write unit tests
- [ ] Enhanced error handling

### Phase 2: Enhanced Analytics
- [ ] Historical trend analysis
- [ ] Custom alert rules
- [ ] Advanced whale tracking
- [ ] Market indicators

### Phase 3: Blockchain Integration
- [ ] Real RPC client implementation
- [ ] On-chain data fetching
- [ ] Multi-chain support
- [ ] Smart contract event parsing

### Phase 4: AI Agent Features
- [ ] Natural language queries
- [ ] Predictive analytics
- [ ] Anomaly detection
- [ ] Trading signals

## Contributing

This is a hackathon project for Cubic Builders 2025.

## License

MIT
