# 🚀 Real-Time Blockchain Analytics Engine

AI-powered real-time analytics solution developed for the Cubic Hackathon to solve blockchain data processing and analytics challenges.

## 📋 Overview

This project provides a comprehensive real-time analytics engine for blockchain events, featuring webhook processing, WebSocket broadcasting, and advanced analytics capabilities. It normalizes events from multiple blockchain sources, caches them efficiently, and provides real-time insights through WebSocket connections and REST APIs.

## ✨ Features

### Core Functionality
- **🔄 Real-Time Event Processing**: Webhook-based event ingestion with instant processing
- **📡 WebSocket Broadcasting**: Live event streaming to connected clients
- **💾 Intelligent Caching**: TTL-based caching system for optimal performance
- **📊 Advanced Analytics**: TVL computation, whale tracking, slippage estimation, and more
- **🔍 Token-Specific Insights**: Detailed analytics per token/asset

### Analytics Capabilities
- **Total Value Locked (TVL)**: Real-time TVL tracking and changes
- **Whale Detection**: Identify large transactions above configurable thresholds
- **Top Transfers**: Track highest-value transactions
- **Slippage Estimation**: Calculate estimated slippage for swap events
- **Volume Metrics**: Compute trading volumes per token
- **Participant Analysis**: Track unique addresses interacting with tokens

## 🏗️ Architecture

```
┌─────────────────┐
│  Webhook API    │ ──→ Event Normalization ──→ Cache
└─────────────────┘                               │
                                                  ↓
┌─────────────────┐                         ┌──────────┐
│  WebSocket      │ ←─── Broadcast ←────── │ Analytics│
│  Clients        │                         │ Service  │
└─────────────────┘                         └──────────┘
                                                  ↑
┌─────────────────┐                               │
│  Analytics API  │ ──────────────────────────────┘
└─────────────────┘
```

### Tech Stack
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **WebSockets**: ws library
- **HTTP Client**: Axios
- **Type Safety**: Full TypeScript with strict mode

## 📁 Project Structure

```
cubic-builders-2025/
├── src/
│   ├── config/              # Configuration files
│   │   ├── env.ts          # Environment variables
│   │   └── constants.ts    # Application constants
│   ├── controllers/         # Request handlers
│   │   ├── webhook.controller.ts
│   │   └── analytics.controller.ts
│   ├── services/           # Business logic
│   │   ├── eventProcessor.service.ts
│   │   └── analytics.service.ts
│   ├── routes/             # API routes
│   │   ├── webhook.route.ts
│   │   ├── analytics.route.ts
│   │   └── agent.route.ts
│   ├── core/               # Core functionality
│   │   ├── analytics/      # Analytics algorithms
│   │   ├── blockchain/     # Blockchain integrations
│   │   ├── cache/          # Caching system
│   │   └── normalization/  # Event normalization
│   ├── sockets/            # WebSocket management
│   │   └── websocket.ts
│   ├── utils/              # Utilities
│   │   ├── logger.ts
│   │   ├── validator.ts
│   │   └── types.ts
│   ├── app.ts              # Express app setup
│   └── server.ts           # Server entry point
├── dist/                   # Compiled JavaScript (generated)
├── .env                    # Environment variables
├── .gitignore             # Git ignore rules
├── tsconfig.json          # TypeScript configuration
├── package.json           # Dependencies and scripts
└── README.md              # Project documentation
```

## 🌿 Git Branches

This repository uses a comprehensive branching strategy to organize development work across multiple features:

### Main Branches

#### `main`
- **Purpose**: Production-ready code
- **Description**: The main branch contains stable, tested code ready for deployment
- **Protection**: Protected from direct commits
- **Merging**: Only merge thoroughly tested and reviewed code from feature branches

#### `develop(BETA)`
- **Purpose**: Development integration branch
- **Description**: Beta development branch where all feature branches are merged for integration testing
- **Status**: Active development
- **Base Branch**: `main`
- **Workflow**: Feature branches merge here first before going to main

### Feature Branches

#### `Qubic-Agent`
- **Purpose**: Qubic blockchain agent integration
- **Description**: AI agent capabilities specific to Qubic blockchain
- **Features**:
  - Qubic network integration
  - Smart contract interaction for Qubic
  - Agent-based transaction preparation
  - Qubic-specific analytics and monitoring
- **Status**: Active development
- **Base Branch**: `develop(BETA)`

#### `feature/analytics-engine`
- **Purpose**: Core analytics engine implementation
- **Description**: Advanced analytics algorithms and data processing
- **Features**:
  - TVL computation algorithms
  - Whale detection system
  - Slippage estimation
  - Volume metrics calculation
  - Top transfers tracking
- **Status**: Active development
- **Base Branch**: `develop(BETA)`

#### `feature/backend-api`
- **Purpose**: Backend REST API development
- **Description**: Express.js API endpoints and server logic
- **Features**:
  - Webhook endpoints for event ingestion
  - Analytics API routes
  - Agent API endpoints
  - Health check endpoints
  - Request validation and error handling
- **Status**: Active development
- **Base Branch**: `develop(BETA)`

#### `feature/frontend-dashboard`
- **Purpose**: Frontend dashboard UI
- **Description**: Web-based dashboard for visualizing blockchain analytics
- **Features**:
  - Real-time event visualization
  - Interactive charts and graphs
  - Token-specific analytics views
  - WebSocket integration for live updates
  - Responsive design
- **Status**: Active development
- **Base Branch**: `develop(BETA)`

#### `feature/json-cpp-contract`
- **Purpose**: Smart contract integration (C++)
- **Description**: JSON-based smart contract handling with C++ implementation
- **Features**:
  - Contract interaction layer
  - JSON-RPC communication
  - Transaction encoding/decoding
  - Contract event parsing
- **Status**: Active development
- **Base Branch**: `develop(BETA)`

#### `feature/websocket-engine`
- **Purpose**: WebSocket real-time broadcasting system
- **Description**: WebSocket server for live event streaming
- **Features**:
  - Real-time event broadcasting
  - Client connection management
  - Periodic updates system
  - Message queuing and delivery
  - Connection health monitoring
- **Status**: Active development
- **Base Branch**: `develop(BETA)`

### Branch Workflow

```
main (production)
  │
  └── develop(BETA) (integration)
        │
        ├── Qubic-Agent
        │     └── Qubic blockchain integration
        │
        ├── feature/analytics-engine
        │     └── Analytics algorithms
        │
        ├── feature/backend-api
        │     └── REST API endpoints
        │
        ├── feature/frontend-dashboard
        │     └── Web dashboard UI
        │
        ├── feature/json-cpp-contract
        │     └── Smart contract layer
        │
        └── feature/websocket-engine
              └── Real-time broadcasting
```

### Development Workflow

**1. Start working on a feature:**
```bash
# Fetch latest changes
git fetch --all

# Checkout the feature branch you want to work on
git checkout feature/analytics-engine

# Or create a new feature branch from develop
git checkout -b feature/new-feature develop(BETA)
```

**2. Keep your branch updated:**
```bash
# Switch to your feature branch
git checkout feature/your-feature

# Pull latest changes from develop
git fetch origin
git merge origin/develop(BETA)
```

**3. Merge feature to develop (after review):**
```bash
git checkout develop(BETA)
git merge --no-ff feature/your-feature
git push origin develop(BETA)
```

**4. Release to production:**
```bash
# After testing on develop, merge to main
git checkout main
git merge --no-ff develop(BETA)
git push origin main
```

### Branch Status Overview

| Branch | Status | Purpose | Base |
|--------|--------|---------|------|
| `main` | 🟢 Stable | Production code | - |
| `develop(BETA)` | 🟡 Active | Integration/Testing | `main` |
| `Qubic-Agent` | 🟡 Active | Qubic blockchain agent | `develop(BETA)` |
| `feature/analytics-engine` | 🟡 Active | Analytics algorithms | `develop(BETA)` |
| `feature/backend-api` | 🟡 Active | REST API | `develop(BETA)` |
| `feature/frontend-dashboard` | 🟡 Active | Web dashboard | `develop(BETA)` |
| `feature/json-cpp-contract` | 🟡 Active | Smart contracts | `develop(BETA)` |
| `feature/websocket-engine` | 🟡 Active | WebSocket server | `develop(BETA)` |

### Useful Git Commands

**View all branches:**
```bash
git branch -a
```

**Switch branches:**
```bash
git checkout <branch-name>
```

**Create and switch to new branch:**
```bash
git checkout -b feature/new-feature develop(BETA)
```

**Update all remote branches:**
```bash
git fetch --all
```

**Delete local branch:**
```bash
git branch -d feature/old-feature
```

**View branch commits:**
```bash
git log --oneline --graph --all
```

## 🚀 Getting Started

### Prerequisites
- **Node.js** 18+ ([Download](https://nodejs.org/))
- **npm** or **yarn**
- TypeScript knowledge (recommended)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/cubic-hackathon-x.git
cd cubic-hackathon-x
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**

Create a `.env` file in the root directory:
```env
PORT=3000
WS_PORT=8080
NODE_ENV=development
RPC_URL=https://your-rpc-endpoint.com
```

4. **Run in development mode**
```bash
npm run dev
```

The server will start on:
- **HTTP API**: `http://localhost:3000`
- **WebSocket**: `ws://localhost:8080`

5. **Build for production**
```bash
npm run build
npm start
```

## 📡 API Documentation

### Base URLs
- **REST API**: `http://localhost:3000`
- **WebSocket**: `ws://localhost:8080`

---

### Webhook Endpoints

#### POST `/api/webhook`
Process incoming blockchain events.

**Request Body:**
```json
{
  "event": "transfer",
  "token": "0x123...",
  "value": 1000,
  "from": "0xabc...",
  "to": "0xdef...",
  "timestamp": 1234567890
}
```

**Response:**
```json
{
  "success": true,
  "event": {
    "id": "0x123...-1234567890",
    "category": "transaction",
    "type": "transfer",
    "timestamp": 1234567890,
    "amount": 1000,
    "from": "0xabc...",
    "to": "0xdef...",
    "metadata": {
      "token": "0x123..."
    }
  }
}
```

**Example:**
```bash
curl -X POST http://localhost:3000/api/webhook \
  -H "Content-Type: application/json" \
  -d '{
    "event": "transfer",
    "token": "0x123abc",
    "value": 5000,
    "from": "0xaaa111",
    "to": "0xbbb222"
  }'
```

---

### Analytics Endpoints

#### GET `/api/analytics/metrics`
Get all analytics metrics across all tokens.

**Response:**
```json
{
  "tvl": 50000,
  "whales": [
    {
      "id": "0x...-123",
      "amount": 15000,
      "from": "0x...",
      "to": "0x...",
      "timestamp": 1234567890
    }
  ],
  "slippage": 0.02,
  "topTransfers": [
    {
      "id": "0x...",
      "amount": 20000,
      "timestamp": 1234567890
    }
  ]
}
```

#### GET `/api/analytics/tvl`
Get Total Value Locked across all events.

**Response:**
```json
{
  "tvl": 50000
}
```

#### GET `/api/analytics/whales`
Get whale transactions (amounts above threshold).

**Query Parameters:**
- `threshold` (optional): Minimum amount (default: 10000)

**Response:**
```json
{
  "whales": [
    {
      "id": "0x...-1234567890",
      "amount": 15000,
      "from": "0xabc...",
      "to": "0xdef...",
      "timestamp": 1234567890,
      "type": "transfer"
    }
  ],
  "count": 5
}
```

#### GET `/api/analytics/events`
Get all cached events.

**Response:**
```json
{
  "events": [
    {
      "id": "0x...",
      "category": "transaction",
      "type": "transfer",
      "amount": 1000,
      "timestamp": 1234567890
    }
  ],
  "count": 42
}
```

#### GET `/api/analytics/token/:token`
Get all events for a specific token address.

**Parameters:**
- `token`: Token contract address

**Response:**
```json
{
  "token": "0x123...",
  "count": 10,
  "totalValue": 5000,
  "events": [
    {
      "id": "0x...",
      "amount": 500,
      "type": "transfer",
      "timestamp": 1234567890
    }
  ]
}
```

#### GET `/api/analytics/metrics/:token`
Get detailed analytics metrics for a specific token.

**Parameters:**
- `token`: Token contract address

**Response:**
```json
{
  "token": "0x123...",
  "tvl": {
    "token": "0x123...",
    "totalValue": 5000,
    "changePercent": 12.5,
    "eventCount": 10
  },
  "topTransfers": [
    {
      "id": "0x...",
      "amount": 2000,
      "from": "0x...",
      "to": "0x...",
      "timestamp": 1234567890
    }
  ],
  "estimatedSlippage": 0.03,
  "volume": 5000,
  "uniqueParticipants": 15
}
```

---

### Agent Endpoints

#### GET `/api/agent/query/:token`
Query comprehensive token data for AI agents.

**Parameters:**
- `token`: Token contract address

**Response:**
```json
{
  "token": "0x123...",
  "tvl": {
    "totalValue": 5000,
    "changePercent": 12.5
  },
  "topTransfers": [...],
  "estimatedSlippage": 0.03,
  "recentEvents": [...],
  "volume": 5000,
  "participants": 15
}
```

#### POST `/api/agent/prepare_multisig_tx`
Prepare unsigned multisig transaction (demo endpoint).

**Request Body:**
```json
{
  "token": "0x123...",
  "amount": 1000,
  "to": "0xabc..."
}
```

**Response:**
```json
{
  "success": true,
  "unsignedTx": {
    "to": "0xabc...",
    "value": "1000",
    "data": "0x...",
    "nonce": 42
  }
}
```

---

### Health Check

#### GET `/health`
Check server health status.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T12:00:00.000Z",
  "uptime": 3600
}
```

---

## 🔌 WebSocket Connection

### Connect to WebSocket

**JavaScript/Node.js:**
```javascript
const WebSocket = require('ws');
const ws = new WebSocket('ws://localhost:8080');

ws.on('open', () => {
  console.log('✅ Connected to real-time blockchain updates');
});

ws.on('message', (data) => {
  const event = JSON.parse(data);
  console.log('📡 Received:', event);
});

ws.on('error', (error) => {
  console.error('❌ WebSocket error:', error);
});
```

**Browser:**
```javascript
const ws = new WebSocket('ws://localhost:8080');

ws.onopen = () => {
  console.log('✅ Connected to WebSocket');
};

ws.onmessage = (event) => {
  const data = JSON.parse(event.data);
  console.log('📡 New event:', data);
};
```

**Python:**
```python
import websocket
import json

def on_message(ws, message):
    data = json.loads(message)
    print(f"📡 Received: {data}")

def on_open(ws):
    print("✅ Connected to WebSocket")

ws = websocket.WebSocketApp(
    "ws://localhost:8080",
    on_message=on_message,
    on_open=on_open
)

ws.run_forever()
```

### WebSocket Events

**Connection Event:**
```json
{
  "type": "connected",
  "message": "Connected to real-time blockchain updates"
}
```

**New Event Broadcast:**
```json
{
  "type": "new_event",
  "event": {
    "id": "0x...-1234567890",
    "category": "transaction",
    "type": "transfer",
    "amount": 1000,
    "from": "0xabc...",
    "to": "0xdef...",
    "timestamp": 1234567890,
    "metadata": {}
  }
}
```

**Periodic Updates (every 2 seconds):**
```json
{
  "type": "EVENTS_UPDATE",
  "payload": [
    {
      "id": "0x...",
      "amount": 1000,
      "type": "transfer"
    }
  ],
  "timestamp": 1234567890,
  "count": 42
}
```

---

## ⚙️ Configuration

### Environment Variables

Create a `.env` file in the project root:

```env
# Server Configuration
PORT=3000                    # HTTP server port
WS_PORT=8080                # WebSocket server port
NODE_ENV=development        # Environment: development | production

# Blockchain Configuration
RPC_URL=https://eth-mainnet.g.alchemy.com/v2/your-api-key

# Analytics Configuration (optional)
WHALE_THRESHOLD=10000       # Minimum amount for whale detection
CACHE_TTL=60000            # Cache TTL in milliseconds
```

### Constants

Edit `src/config/constants.ts` to customize:

```typescript
export const CACHE_TTL = 60000;           // 1 minute cache TTL
export const MAX_CACHE_SIZE = 1000;       // Maximum cached events
export const WHALE_THRESHOLD = 10000;     // Whale transaction threshold
export const SLIPPAGE_THRESHOLD = 0.05;   // 5% slippage threshold
export const BROADCAST_INTERVAL = 2000;   // WebSocket broadcast interval (ms)
```

---

## 🧪 Testing

### Manual Testing

**1. Start the server:**
```bash
npm run dev
```

**2. Test webhook endpoint:**
```bash
curl -X POST http://localhost:3000/api/webhook \
  -H "Content-Type: application/json" \
  -d '{
    "event": "transfer",
    "token": "0x123abc",
    "value": 15000,
    "from": "0xaaa111",
    "to": "0xbbb222"
  }'
```

**3. Check analytics:**
```bash
# Get all metrics
curl http://localhost:3000/api/analytics/metrics

# Get TVL
curl http://localhost:3000/api/analytics/tvl

# Get whale transactions
curl http://localhost:3000/api/analytics/whales

# Get token-specific data
curl http://localhost:3000/api/analytics/token/0x123abc
```

**4. Test WebSocket:**
```bash
# Install wscat for testing
npm install -g wscat

# Connect to WebSocket
wscat -c ws://localhost:8080
```

---

## 🔧 Development

### Scripts

```bash
# Development mode with auto-reload
npm run dev

# Build TypeScript to JavaScript
npm run build

# Run production build
npm start

# Run tests (when implemented)
npm test

# Type checking
npm run type-check
```

### Adding New Analytics

**1. Create analytics function in `src/core/analytics/`:**
```typescript
// src/core/analytics/computeNewMetric.ts
import type { NormalizedEvent } from '../../utils/types.js';

export function computeNewMetric(events: NormalizedEvent[]): number {
  // Your analytics logic here
  const result = events.reduce((sum, e) => sum + e.amount, 0);
  return result;
}
```

**2. Export in `src/core/analytics/index.ts`:**
```typescript
export { computeNewMetric } from './computeNewMetric.js';
```

**3. Use in `AnalyticsService`:**
```typescript
import { computeNewMetric } from '../core/analytics/index.js';

public getNewMetric(): number {
  const events = this.eventCache.getAll();
  return computeNewMetric(events);
}
```

### Adding New Routes

**1. Create route file:**
```typescript
// src/routes/custom.route.ts
import { Router } from 'express';

const router = Router();

router.get('/custom', (req, res) => {
  res.json({ message: 'Custom endpoint' });
});

export default router;
```

**2. Import in `src/app.ts`:**
```typescript
import customRoutes from './routes/custom.route.js';

app.use('/api/custom', customRoutes);
```

---

## 📊 Use Cases

### DeFi Dashboards
Real-time TVL tracking, volume metrics, and liquidity insights for DeFi protocols.

### Whale Alerts
Monitor and alert on large transactions above configurable thresholds for trading signals.

### Trading Bots
Access real-time market data, slippage estimates, and transaction patterns for automated trading.

### Portfolio Trackers
Track token movements, holdings, and transaction history across multiple wallets.

### Risk Management
Monitor slippage, volatility, and unusual transaction patterns for risk assessment.

### Compliance & Monitoring
Transaction monitoring, reporting, and audit trail for regulatory compliance.

---

## 🐛 Troubleshooting

### Port Already in Use Error

**Error:**
```
EADDRINUSE: address already in use :::8080
```

**Solution:**
```bash
# Find and kill process on port 8080
lsof -ti:8080 | xargs kill -9

# Or change WS_PORT in .env
WS_PORT=8081
```

### TypeScript Compilation Errors

**Solution:**
```bash
# Clean build directory
rm -rf dist

# Rebuild
npm run build

# Check for type errors
npx tsc --noEmit
```

### WebSocket Connection Issues

**Symptoms:**
- Cannot connect to WebSocket
- Connection immediately closes

**Solutions:**
1. Ensure WebSocket server is running (`npm run dev`)
2. Check firewall isn't blocking the port
3. Verify correct port in connection string
4. Check browser console for CORS errors

### Module Not Found Errors

**Solution:**
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Ensure .js extensions in imports
import { something } from './file.js';  // ✅ Correct
import { something } from './file';     // ❌ Wrong
```

---

## 🚀 Deployment

### Production Build

```bash
# Build the project
npm run build

# Start in production
NODE_ENV=production npm start
```

### Docker Deployment

**Dockerfile:**
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000 8080

CMD ["npm", "start"]
```

**Build and run:**
```bash
docker build -t blockchain-analytics .
docker run -p 3000:3000 -p 8080:8080 blockchain-analytics
```

### Environment-Specific Configs

**Development:**
```env
NODE_ENV=development
PORT=3000
WS_PORT=8080
```

**Production:**
```env
NODE_ENV=production
PORT=80
WS_PORT=8080
RPC_URL=https://mainnet.infura.io/v3/your-key
```

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Style

- Use TypeScript strict mode
- Follow existing code patterns
- Add comments for complex logic
- Use meaningful variable names
- Write self-documenting code

---

## 📝 License

ISC License

---

## 👥 Team

Developed for the **Cubic Hackathon**

---

## 🔮 Future Enhancements

- [ ] Add authentication/API keys
- [ ] Implement rate limiting
- [ ] Add database persistence (PostgreSQL/MongoDB)
- [ ] Multi-chain support (Ethereum, Polygon, BSC)
- [ ] Advanced AI-powered predictions
- [ ] GraphQL API
- [ ] Monitoring and alerting (Prometheus/Grafana)
- [ ] Docker containerization
- [ ] Kubernetes deployment configs
- [ ] Unit and integration tests
- [ ] API documentation with Swagger/OpenAPI
- [ ] Admin dashboard
- [ ] Event replay functionality
- [ ] Historical data analysis

---

## 📞 Support

For issues and questions:
- Open an issue on GitHub
- Contact the development team
- Check the troubleshooting section above

---

## 🙏 Acknowledgments

- Built with ❤️ for the Cubic Hackathon
- Powered by TypeScript, Node.js, and Express
- WebSocket real-time capabilities with ws library

---

**Made with 💙 for the blockchain community**
