# 🏗️ Comprehensive Architecture Guide
## Real-Time Blockchain Analytics Engine - Cubic Builders 2025

### Repository: `Sana-Sajid97/cubic-builders-2025`

---

## 📑 Table of Contents
1. [Branch Overview](#branch-overview)
2. [Qubic-Agent Branch (Agentic AI)](#qubic-agent-branch)
3. [Develop Branch](#develop-branch)
4. [Complete Data Flow Architecture](#data-flow-architecture)
5.  [Integration Points](#integration-points)
6. [Deployment Strategy](#deployment-strategy)

---

## 🌿 Branch Overview

### Branch Structure
```
main (production)
  │
  └── develop (integration/beta)
        │
        ├── Qubic-Agent (AI agent for Qubic blockchain)
        ├── feature/analytics-engine
        ├── feature/backend-api
        ├── feature/frontend-dashboard
        ├── feature/json-cpp-contract
        └── feature/websocket-engine
```

### Active Branches

| Branch | SHA | Status | Purpose |
|--------|-----|--------|---------|
| `main` | 4098ce6 | 🟢 Stable | Production code |
| `develop` | 25442af | 🟡 Active | Integration/Testing |
| `Qubic-Agent` | d463b32 | 🟡 Active | AI agent + Qubic integration |
| `feature/analytics-engine` | 07afcc3 | 🟡 Active | Analytics algorithms |
| `feature/backend-api` | c3e831d | 🟡 Active | REST API endpoints |
| `feature/frontend-dashboard` | d8fe623 | 🟡 Active | Web UI dashboard |

---

## 🤖 Qubic-Agent Branch (Agentic AI)

### Purpose
The **Qubic-Agent** branch implements AI-powered autonomous agents specifically designed for the Qubic blockchain ecosystem. This branch combines:
- **Agentic AI capabilities** (autonomous decision-making)
- **Qubic blockchain integration** (smart contract interaction)
- **Real-time analytics** (data processing and insights)

### Core Components

#### 1. **AI Agent System**
```
Qubic-Agent/
├── src/
│   ├── agents/
│   │   ├── QubicAgent.ts           # Main AI agent class
│   │   ├── decisionEngine.ts       # Decision-making logic
│   │   └── taskScheduler.ts        # Task orchestration
│   │
│   ├── qubic/
│   │   ├── contractInterface.ts    # Qubic smart contract interface
│   │   ├── transactionBuilder.ts   # Transaction preparation
│   │   └── networkAdapter.ts       # Qubic network connection
│   │
│   ├── analytics/
│   │   ├── patternRecognition.ts   # Detect trading patterns
│   │   ├── anomalyDetection.ts     # Identify unusual activity
│   │   └── predictiveModels.ts     # ML-based predictions
│   │
│   └── routes/
│       └── agent.route.ts          # AI agent API endpoints
```

#### 2. **Key Features**

**Autonomous Trading Intelligence:**
- Pattern recognition for whale movements
- Automated slippage prediction
- Risk assessment algorithms
- Market trend analysis

**Qubic Blockchain Integration:**
- Direct smart contract interaction
- Transaction signing and preparation
- Event monitoring and response
- Multi-signature transaction support

**Agent API Endpoints:**
```typescript
// Query token analytics via AI agent
GET /api/agent/query/:token

// Prepare unsigned multisig transaction
POST /api/agent/prepare_multisig_tx

// Get AI-driven insights
GET /api/agent/insights/:token

// Execute automated trading strategy
POST /api/agent/execute_strategy
```

#### 3. **Data Flow in Qubic-Agent**

```
┌─────────────────────────────────────────────────────┐
│              QUBIC BLOCKCHAIN                       │
│  (Smart Contracts, Events, Transactions)            │
└──────────────────┬──────────────────────────────────┘
                   │
                   ▼
         ┌─────────────────────┐
         │  Network Adapter    │ ← Listens to Qubic events
         └──────────┬──────────┘
                    │
                    ▼
         ┌─────────────────────┐
         │  Event Normalizer   │ ← Standardizes event format
         └──────────┬──────────┘
                    │
                    ▼
         ┌─────────────────────┐
         │   AI Agent Core     │
         │  ┌───────────────┐  │
         │  │ Decision      │  │ ← Analyzes patterns
         │  │ Engine        │  │
         │  └───────┬───────┘  │
         │          │           │
         │  ┌───────▼───────┐  │
         │  │ Analytics     │  │ ← Computes metrics
         │  │ Engine        │  │
         │  └───────┬───────┘  │
         │          │           │
         │  ┌───────▼───────┐  │
         │  │ Action        │  │ ← Determines actions
         │  │ Planner       │  │
         │  └───────────────┘  │
         └──────────┬──────────┘
                    │
        ┌───────────┴───────────┐
        │                       │
        ▼                       ▼
┌───────────────┐      ┌────────────────┐
│ Transaction   │      │  Alert System  │
│ Builder       │      │  (Telegram,    │
│               │      │   Discord)     │
└───────┬───────┘      └────────────────┘
        │
        ▼
┌───────────────────┐
│ Unsigned TX Ready │
│ for Signing       │
└───────────────────┘
```

#### 4. **Agent Decision Logic**

```typescript
// Pseudocode for AI Agent decision-making
class QubicAgent {
  async analyzeAndAct(event: NormalizedEvent) {
    // 1. Pattern Recognition
    const patterns = await this.detectPatterns(event);
    
    // 2. Risk Assessment
    const riskScore = await this.assessRisk(event);
    
    // 3. Decision Making
    if (patterns.isWhaleMovement && riskScore < 0.3) {
      // Prepare defensive action
      const tx = await this.prepareTransaction({
        action: 'HEDGE',
        token: event.metadata.token,
        amount: this.calculateOptimalAmount(event)
      });
      
      // Alert humans for approval
      await this.sendAlert('WHALE_DETECTED', tx);
    }
    
    // 4. Execute or Queue
    if (this.isAutomatedMode && riskScore < 0.2) {
      await this.executeTransaction(tx);
    } else {
      await this.queueForApproval(tx);
    }
  }
}
```

---

## 🔧 Develop Branch

### Purpose
The **develop** branch serves as the integration hub where all feature branches merge for testing before production deployment. 

### Architecture Components

#### 1. **Backend API Layer**
```
develop/
├── src/
│   ├── controllers/
│   │   ├── webhook.controller.ts    # Process incoming events
│   │   ├── analytics.controller.ts  # Serve analytics data
│   │   └── agent.controller.ts      # AI agent endpoints
│   │
│   ├── services/
│   │   ├── eventProcessor.service.ts  # Event handling logic
│   │   ├── analytics.service.ts       # Analytics computation
│   │   └── cache.service.ts           # Caching layer
│   │
│   ├── routes/
│   │   ├── webhook.route.ts           # POST /api/webhook
│   │   ├── analytics.route.ts         # GET /api/analytics/*
│   │   └── agent.route.ts             # /api/agent/*
│   │
│   └── core/
│       ├── analytics/
│       │   ├── computeTVL.ts          # TVL calculation
│       │   ├── detectWhales.ts        # Whale detection
│       │   ├── estimateSlippage.ts    # Slippage estimation
│       │   └── computeVolume.ts       # Volume metrics
│       │
│       ├── blockchain/
│       │   └── eventNormalizer.ts     # Normalize blockchain events
│       │
│       └── cache/
│           └── EventCache.ts          # TTL-based caching
```

#### 2. **WebSocket Engine**
```
develop/src/sockets/
├── websocket. ts              # WebSocket server
├── connectionManager.ts      # Client connection handling
└── broadcaster.ts            # Event broadcasting
```

#### 3. **Frontend Dashboard**
```
develop/frontend/
├── components/
│   ├── Dashboard.tsx         # Main dashboard view
│   ├── EventStream.tsx       # Real-time event feed
│   ├── Analytics.tsx         # Charts and metrics
│   └── WhaleTracker.tsx      # Whale activity monitor
│
├── hooks/
│   ├── useWebSocket.ts       # WebSocket connection hook
│   └── useAnalytics.ts       # Analytics data fetching
│
└── services/
    └── api.ts                # REST API client
```

---

## 🔄 Complete Data Flow Architecture

### End-to-End System Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                    EXTERNAL DATA SOURCES                         │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌──────────────┐    ┌──────────────┐    ┌─────────────────┐  │
│  │ Qubic Smart  │    │ EasyConnect  │    │  Other Chains   │  │
│  │  Contracts   │    │   Platform   │    │   (ETH, BSC)    │  │
│  └──────┬───────┘    └──────┬───────┘    └────────┬────────┘  │
│         │                   │                      │            │
│         └───────────────────┴──────────────────────┘            │
│                             │                                   │
└─────────────────────────────┼───────────────────────────────────┘
                              │
                              ▼
        ┌──────────────────────────────────────┐
        │     WEBHOOK INGESTION LAYER          │
        │  POST /api/webhook                   │
        │  - Receives blockchain events        │
        │  - Validates payload                 │
        │  - Rate limiting                     │
        └──────────────┬───────────────────────┘
                       │
                       ▼
        ┌──────────────────────────────────────┐
        │     EVENT NORMALIZATION              │
        │  - Standardizes event format         │
        │  - Enriches with metadata            │
        │  - Categorizes events                │
        └──────────────┬───────────────────────┘
                       │
        ┌──────────────┴──────────────┐
        │                             │
        ▼                             ▼
┌────────────────┐          ┌──────────────────┐
│  EVENT CACHE   │          │  QUBIC AI AGENT  │
│  (TTL-based)   │          │  - Pattern detect│
│  - In-memory   │          │  - Risk analysis │
│  - 60s TTL     │          │  - Decision make │
└────────┬───────┘          └────────┬─────────┘
         │                           │
         │                  ┌────────▼─────────┐
         │                  │ Transaction      │
         │                  │ Preparation      │
         │                  └──────────────────┘
         │
         ▼
┌─────────────────────────────────────────┐
│       ANALYTICS PROCESSING              │
│  ┌────────────┐  ┌────────────────┐    │
│  │ TVL Engine │  │ Whale Detector │    │
│  └────────────┘  └────────────────┘    │
│  ┌────────────┐  ┌────────────────┐    │
│  │  Slippage  │  │  Volume Calc   │    │
│  └────────────┘  └────────────────┘    │
└─────────────┬───────────────────────────┘
              │
    ┌─────────┴──────────┐
    │                    │
    ▼                    ▼
┌────────────┐    ┌──────────────────┐
│ WebSocket  │    │   REST API       │
│ Broadcast  │    │   Endpoints      │
│            │    │                  │
│ - Events   │    │ GET /analytics/* │
│ - Updates  │    │ GET /agent/*     │
│ - 2s cycle │    │ GET /health      │
└─────┬──────┘    └────────┬─────────┘
      │                    │
      │     ┌──────────────┴────────┐
      │     │                       │
      ▼     ▼                       ▼
┌──────────────────┐      ┌──────────────────┐
│  FRONTEND        │      │  ALERT SYSTEM    │
│  DASHBOARD       │      │                  │
│                  │      │ - Telegram Bot   │
│ - Charts         │      │ - Discord Webhook│
│ - Tables         │      │ - Email Alerts   │
│ - Real-time feed │      └──────────────────┘
└──────────────────┘
```

### Detailed Data Flow Steps

#### **Step 1: Event Ingestion**
```javascript
// Blockchain event arrives via webhook
POST /api/webhook
{
  "event": "transfer",
  "token": "0xQubicToken123",
  "value": 50000,
  "from": "0xWhaleAddress",
  "to": "0xDEX_Pool",
  "timestamp": 1733544000,
  "blockNumber": 12345678
}
```

#### **Step 2: Normalization**
```typescript
// Event gets normalized to standard format
const normalizedEvent: NormalizedEvent = {
  id: "0xQubicToken123-1733544000",
  category: "transaction",
  type: "transfer",
  timestamp: 1733544000,
  amount: 50000,
  from: "0xWhaleAddress",
  to: "0xDEX_Pool",
  metadata: {
    token: "0xQubicToken123",
    blockNumber: 12345678,
    chain: "qubic"
  }
};
```

#### **Step 3: Caching & Distribution**
```typescript
// Event stored in cache (60s TTL)
eventCache.set(normalizedEvent.id, normalizedEvent);

// Broadcast to WebSocket clients
wsServer.broadcast({
  type: 'new_event',
  event: normalizedEvent
});

// Send to AI Agent for analysis
qubicAgent.analyze(normalizedEvent);
```

#### **Step 4: Analytics Processing**
```typescript
// Real-time analytics computation
const analytics = {
  tvl: computeTVL(allEvents),              // $500,000
  whales: detectWhales(allEvents, 10000),  // 3 whale txs
  slippage: estimateSlippage(normalizedEvent), // 2.5%
  volume24h: computeVolume(allEvents),     // $1.2M
  topTransfers: getTopTransfers(allEvents, 5)
};
```

#### **Step 5: AI Agent Decision**
```typescript
// Qubic Agent analyzes the event
if (normalizedEvent.amount > 10000) {
  const risk = await agent.assessRisk(normalizedEvent);
  
  if (risk.score > 0.7) {
    // High risk - alert immediately
    await alertSystem.send({
      channel: 'telegram',
      message: '🚨 WHALE ALERT: 50K tokens moved to DEX',
      priority: 'HIGH'
    });
    
    // Prepare defensive transaction
    const tx = await agent.prepareHedgeTx(normalizedEvent);
    await agent.queueForApproval(tx);
  }
}
```

#### **Step 6: Frontend Update**
```typescript
// WebSocket client receives update
ws.onmessage = (event) => {
  const data = JSON. parse(event.data);
  
  // Update dashboard in real-time
  updateDashboard({
    latestEvent: data.event,
    tvl: data.analytics.tvl,
    whaleCount: data.analytics.whales. length
  });
  
  // Show notification
  if (data.event. amount > 10000) {
    showNotification('Whale detected!', 'warning');
  }
};
```

#### **Step 7: REST API Access**
```bash
# External systems can query via REST API
curl http://localhost:3000/api/analytics/metrics

# Response:
{
  "tvl": 500000,
  "whales": [... ],
  "slippage": 0.025,
  "volume24h": 1200000,
  "lastUpdate": "2025-12-07T03:54:12.273Z"
}
```

---

## 🔗 Integration Points

### 1.  **Qubic-Agent ↔ Develop Integration**

```typescript
// In develop branch: Import Qubic Agent
import { QubicAgent } from './agents/QubicAgent';

// Initialize agent with analytics service
const agent = new QubicAgent({
  analyticsService: analyticsService,
  network: 'qubic-mainnet',
  autoMode: false  // Require human approval
});

// Hook agent into webhook processing
webhookController.on('event', async (event) => {
  // Regular processing
  await eventProcessor.process(event);
  
  // AI agent analysis
  await agent.analyzeAndAct(event);
});
```

### 2. **EasyConnect Integration**

```javascript
// EasyConnect webhook configuration
const easyConnectConfig = {
  webhookUrl: 'https://your-domain.com/api/webhook',
  events: [
    'qubic.transfer',
    'qubic.swap',
    'qubic. liquidity_add',
    'qubic. liquidity_remove'
  ],
  filters: {
    minAmount: 1000,  // Only track significant transactions
    tokens: ['0xQubicToken123', '0xQubicToken456']
  }
};
```

### 3. **Alert System Integration**

```typescript
// Telegram Bot Setup
const telegramBot = new TelegramBot(process.env. TELEGRAM_TOKEN);

// Alert routing
class AlertRouter {
  async route(alert: Alert) {
    if (alert.priority === 'HIGH') {
      // Send to Telegram immediately
      await telegramBot.sendMessage(
        WHALE_ALERT_CHANNEL,
        `🚨 ${alert.message}`
      );
    }
    
    if (alert.priority === 'MEDIUM') {
      // Send to Discord
      await discordWebhook.send(alert. message);
    }
    
    // Always log to database
    await db.alerts.insert(alert);
  }
}
```

---

## 📊 Data Models

### **Normalized Event Schema**
```typescript
interface NormalizedEvent {
  id: string;                    // Unique identifier
  category: 'transaction' | 'liquidity' | 'swap';
  type: string;                  // transfer, add_liquidity, etc.
  timestamp: number;             // Unix timestamp
  amount: number;                // Transaction amount
  from: string;                  // Source address
  to: string;                    // Destination address
  metadata: {
    token?: string;              // Token contract address
    blockNumber?: number;        // Block number
    chain?: string;              // Blockchain name
    txHash?: string;             // Transaction hash
    [key: string]: any;          // Flexible metadata
  };
}
```

### **Analytics Metrics Schema**
```typescript
interface AnalyticsMetrics {
  tvl: number;                   // Total Value Locked
  whales: WhaleTransaction[];    // Large transactions
  slippage: number;              // Estimated slippage %
  topTransfers: Transaction[];   // Top N transfers
  volume: number;                // Trading volume
  uniqueParticipants: number;    // Unique addresses
  changePercent?: number;        // % change in TVL
}
```

### **AI Agent Decision Schema**
```typescript
interface AgentDecision {
  eventId: string;
  timestamp: number;
  riskScore: number;             // 0-1 scale
  confidence: number;            // 0-1 scale
  recommendedAction: 'HOLD' | 'HEDGE' | 'ALERT' | 'EXECUTE';
  reasoning: string;
  preparedTransaction?: UnsignedTransaction;
}
```

---

## 🚀 Deployment Strategy

### **Development Workflow**

```bash
# 1. Work on feature branch
git checkout Qubic-Agent
# ... make changes ...
git commit -m "feat: improve whale detection"
git push origin Qubic-Agent

# 2.  Merge to develop for integration testing
git checkout develop
git merge --no-ff Qubic-Agent
npm run build
npm run test
git push origin develop

# 3.  Deploy develop to staging environment
# Test all integrations

# 4. Merge to main for production
git checkout main
git merge --no-ff develop
git tag -a v1.0.0 -m "Production release"
git push origin main --tags
```

### **Environment Configuration**

**Development (develop branch):**
```env
NODE_ENV=development
PORT=3000
WS_PORT=8080
QUBIC_RPC=https://testnet.qubic.org
AGENT_AUTO_MODE=false
WHALE_THRESHOLD=10000
CACHE_TTL=60000
```

**Production (main branch):**
```env
NODE_ENV=production
PORT=80
WS_PORT=443
QUBIC_RPC=https://mainnet.qubic.org
AGENT_AUTO_MODE=false  # Always require approval
WHALE_THRESHOLD=50000
CACHE_TTL=300000
ENABLE_RATE_LIMITING=true
```

---

## 🎯 Key Differences: Qubic-Agent vs Develop

| Aspect | Qubic-Agent Branch | Develop Branch |
|--------|-------------------|----------------|
| **Focus** | AI agent + Qubic blockchain | General backend + integrations |
| **Intelligence** | Autonomous decision-making | Rule-based processing |
| **Blockchain** | Qubic-specific | Multi-chain support |
| **Transaction** | Prepares unsigned Qubic txs | Monitors only |
| **Analytics** | Predictive + pattern recognition | Real-time computation |
| **Deployment** | Merged into develop first | Integration hub |

---

## 📈 Performance Metrics

### **Target Performance**
- **Event Processing**: <50ms per event
- **WebSocket Latency**: <2s update cycle
- **Analytics Computation**: <100ms for all metrics
- **AI Agent Decision**: <500ms analysis time
- **API Response Time**: <200ms for GET requests

### **Scalability**
- **Concurrent WebSocket Connections**: 10,000+
- **Events Per Second**: 1,000+
- **Cache Size**: 10,000 events (configurable)
- **API Rate Limit**: 100 requests/minute per client

---

## 🔐 Security Considerations

### **API Security**
- Rate limiting on webhook endpoints
- API key authentication for sensitive endpoints
- Input validation and sanitization
- CORS configuration

### **Agent Security**
- Never auto-execute high-risk transactions
- Multi-signature requirement for large amounts
- Audit log for all agent decisions
- Human approval workflow

### **Data Security**
- No private keys stored on server
- Encrypted environment variables
- Secure WebSocket connections (WSS in production)
- Regular security audits

---

## 🤝 Team Collaboration

### **Branch Ownership**
- `Qubic-Agent`: AI/ML team + Blockchain team
- `feature/analytics-engine`: Data science team
- `feature/backend-api`: Backend team
- `feature/frontend-dashboard`: Frontend team
- `feature/websocket-engine`: Real-time systems team
- `develop`: Integration team (all)

### **Communication Channels**
- **Slack/Discord**: Daily standups
- **GitHub Issues**: Feature requests & bugs
- **Pull Requests**: Code reviews
- **Wiki**: Technical documentation

---

## 📞 Support & Resources

- **Repository**: https://github.com/Sana-Sajid97/cubic-builders-2025
- **Documentation**: See README.md in each branch
- **Issues**: GitHub Issues
- **Qubic Docs**: [Qubic Documentation](https://qubic.org/docs)
- **EasyConnect**: [EasyConnect Platform](https://github.com/NevTrace-org/Easy-Connect)

---

**Built for Cubic Hackathon 2025** 🚀
**Team**: Cubic Builders
**Goal**: Practical, user-centric blockchain analytics with AI-powered insights