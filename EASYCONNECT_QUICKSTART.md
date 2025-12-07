# 🚀 EasyConnect Quick Start Guide

## 📋 Prerequisites Checklist

- [ ] Server running on port 3000
- [ ] Supabase configured
- [ ] `.env` file configured with EasyConnect settings

## ⚡ 5-Minute Setup

### 1. Configure `.env`
```bash
EASYCONNECT_ENABLED=true
EASYCONNECT_CONTRACTS=0xYourQubicContract
```

### 2. Start Server
```bash
npm run dev
```

### 3. Test Integration
```bash
./test-easyconnect.sh
```

## 🎯 Alert Thresholds (Default)

| Alert Type | Threshold | Severity |
|------------|-----------|----------|
| Whale Transfer | 10,000 units | High |
| Volume Spike | 50,000 units | Critical |
| Liquidity Change | 5,000 units | High |
| High Slippage | 3% | High |
| Rapid Transfers | 5 in 60s | Medium |

## 📡 Key Endpoints

```bash
# Get configuration
GET /api/easyconnect/config

# Download config JSON
GET /api/easyconnect/config/json

# Add monitor
POST /api/easyconnect/monitor
{"contractAddress": "0x...", "eventTypes": ["transfer", "swap"]}

# View stats
GET /api/easyconnect/stats

# Webhook endpoint (for EasyConnect)
POST /api/webhook
```

## 🧪 Quick Tests

### Test Whale Alert
```bash
curl -X POST http://localhost:3000/api/webhook \
  -H "Content-Type: application/json" \
  -d '{"event":"transfer","token":"QUBIC","value":15000,"from":"0xWhale","to":"0xUser"}'
```

### Test Liquidity Alert
```bash
curl -X POST http://localhost:3000/api/webhook \
  -H "Content-Type: application/json" \
  -d '{"event":"removeLiquidity","token":"QUBIC","value":7500,"from":"0xPool"}'
```

### Test Volume Spike
```bash
curl -X POST http://localhost:3000/api/webhook \
  -H "Content-Type: application/json" \
  -d '{"event":"swap","token":"QUBIC","value":60000,"from":"0xTrader","to":"0xPool"}'
```

## 🔧 Customize Thresholds

Edit `src/config/constants.ts`:

```typescript
export const ALERT_THRESHOLDS = {
  WHALE_TRANSFER: 10000,     // Change this
  LIQUIDITY_CHANGE: 5000,    // Change this
  HIGH_VOLUME_SPIKE: 50000,  // Change this
  UNUSUAL_SLIPPAGE: 0.03,    // Change this (3%)
};
```

## 📊 Monitor Activity

### WebSocket Connection
```javascript
const ws = new WebSocket('ws://localhost:8080');
ws.onmessage = (e) => {
  const data = JSON.parse(e.data);
  if (data.alert) console.log('🚨', data.alert);
};
```

### View Recent Alerts
```bash
# Check server logs for alerts marked with 🚨
tail -f logs/app.log | grep "ALERT"
```

## 🎯 Monitored Events

**Liquidity**: addLiquidity, removeLiquidity, liquidityChange  
**Transfers**: transfer, swap, exchange  
**Whale Activity**: largeTransfer, whaleMovement  
**Staking**: stake, unstake, claim

## 🐛 Troubleshooting

**No alerts?** → Check thresholds match your data  
**Events ignored?** → Verify event type in MONITORED_EVENT_TYPES  
**Can't connect?** → Ensure EASYCONNECT_ENABLED=true

## 📚 More Info

- Full guide: [EASYCONNECT_SETUP.md](./EASYCONNECT_SETUP.md)
- Backend docs: [Backend_README.md](./Backend_README.md)
