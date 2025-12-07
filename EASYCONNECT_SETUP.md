# EasyConnect Integration Guide

Complete guide for setting up EasyConnect to monitor Qubic smart contract events with automatic filtering and alerts.

## 🎯 Features

- ✅ **Smart Contract Monitoring** - Monitor multiple Qubic contracts simultaneously
- ✅ **Event Filtering** - Filter events based on configurable thresholds
- ✅ **Alert System** - Automatic alerts for whale movements, liquidity changes, and volume spikes
- ✅ **Real-time Broadcasting** - WebSocket notifications for critical events
- ✅ **Configurable Thresholds** - Customize alert parameters for your needs

## 🚀 Quick Start

### 1. Configure Environment Variables

Edit your `.env` file:

```bash
# Enable EasyConnect
EASYCONNECT_ENABLED=true

# Optional: Add webhook secret for security
EASYCONNECT_WEBHOOK_SECRET=your-secret-key

# Add your Qubic smart contract addresses (comma-separated)
EASYCONNECT_CONTRACTS=0xYourContract1,0xYourContract2
```

### 2. Start the Server

```bash
npm run dev
```

The server will automatically:
- Initialize EasyConnect
- Configure monitors for your contracts
- Start listening for webhooks on `/api/webhook`

### 3. Configure EasyConnect Platform

Point your EasyConnect webhook to:
```
http://your-server:3000/api/webhook
```

Or download the auto-generated configuration:
```bash
curl http://localhost:3000/api/easyconnect/config/json > easyconnect-config.json
```

## 📊 Alert Thresholds

Configure these in `src/config/constants.ts`:

```typescript
export const ALERT_THRESHOLDS = {
  WHALE_TRANSFER: 10000,        // Large transfer alert
  LIQUIDITY_CHANGE: 5000,       // Liquidity change alert
  HIGH_VOLUME_SPIKE: 50000,     // Volume spike alert
  UNUSUAL_SLIPPAGE: 0.03,       // 3% slippage alert
  RAPID_TRANSFERS: 5,           // Rapid transfer count
  TIME_WINDOW_MS: 60000,        // Time window (1 minute)
};
```

## 🎚️ Monitored Event Types

The system monitors these event categories:

### Liquidity Events
- `addLiquidity` - Pool liquidity added
- `removeLiquidity` - Pool liquidity removed
- `liquidityChange` - Any liquidity change

### Transfer Events
- `transfer` - Token transfers
- `swap` - Token swaps
- `exchange` - Exchange transactions

### Whale Activity
- `largeTransfer` - Transfers above threshold
- `whaleMovement` - Known whale activity

### Staking Events
- `stake` - Staking events
- `unstake` - Unstaking events
- `claim` - Reward claims

## 🔧 API Endpoints

### Get EasyConnect Configuration
```bash
GET /api/easyconnect/config
```

Returns current webhook configuration and monitored contracts.

### Download Configuration JSON
```bash
GET /api/easyconnect/config/json
```

Downloads a ready-to-use EasyConnect configuration file.

### Get Monitoring Statistics
```bash
GET /api/easyconnect/stats
```

Returns:
- Number of active monitors
- Monitored event types count
- Supported tokens

### Add Contract Monitor
```bash
POST /api/easyconnect/monitor
Content-Type: application/json

{
  "contractAddress": "0xYourContract",
  "eventTypes": ["transfer", "swap", "addLiquidity"]  // optional
}
```

### Remove Contract Monitor
```bash
DELETE /api/easyconnect/monitor/:contractAddress
```

### List Active Monitors
```bash
GET /api/easyconnect/monitors
```

## 📥 Webhook Payload Format

EasyConnect should send webhooks in this format:

```json
{
  "event": "transfer",
  "token": "QUBIC",
  "value": 15000,
  "from": "0xSenderAddress",
  "to": "0xRecipientAddress",
  "slippage": 0.025,
  "timestamp": 1733567890
}
```

The system accepts both `amount` and `value` fields.

## 🚨 Alert Types & Severity

### Critical Alerts
- **Volume Spike**: Transactions >= 50,000 units
- **Whale Activity** (2x threshold): Transfers >= 20,000 units

### High Severity
- **Whale Activity**: Transfers >= 10,000 units
- **Liquidity Change**: Changes >= 5,000 units
- **High Slippage**: Slippage >= 3%

### Medium Severity
- **Rapid Transfers**: 5+ transfers in 60 seconds (bot detection)

### Low Severity
- Normal operations below thresholds

## 📡 WebSocket Integration

Connect to receive real-time alerts:

```javascript
const ws = new WebSocket('ws://localhost:8080');

ws.onmessage = (event) => {
  const data = JSON.parse(event.data);
  
  if (data.type === 'new_event' && data.alert) {
    console.log(`🚨 ALERT [${data.alert.severity}]:`, data.alert.reason);
    console.log('Event:', data.event);
  }
};
```

## 🧪 Testing

### Test Whale Alert
```bash
curl -X POST http://localhost:3000/api/webhook \
  -H "Content-Type: application/json" \
  -d '{
    "event": "transfer",
    "token": "QUBIC",
    "value": 15000,
    "from": "0xWhaleAddress",
    "to": "0xRecipient"
  }'
```

Expected: High severity whale activity alert

### Test Liquidity Change
```bash
curl -X POST http://localhost:3000/api/webhook \
  -H "Content-Type: application/json" \
  -d '{
    "event": "removeLiquidity",
    "token": "QUBIC",
    "value": 7500,
    "from": "0xPoolAddress"
  }'
```

Expected: High severity liquidity change alert

### Test Volume Spike
```bash
curl -X POST http://localhost:3000/api/webhook \
  -H "Content-Type: application/json" \
  -d '{
    "event": "swap",
    "token": "QUBIC",
    "value": 60000,
    "from": "0xTrader",
    "to": "0xPool"
  }'
```

Expected: Critical severity volume spike alert

### Test Rapid Transfers
Run this script to simulate bot activity:
```bash
for i in {1..6}; do
  curl -X POST http://localhost:3000/api/webhook \
    -H "Content-Type: application/json" \
    -d "{\"event\": \"transfer\", \"token\": \"QUBIC\", \"value\": 100}"
  sleep 5
done
```

Expected: Medium severity rapid transfers alert

## 🔐 Security Recommendations

1. **Enable Webhook Secret**: Set `EASYCONNECT_WEBHOOK_SECRET` and validate in webhook handler
2. **Use HTTPS**: Deploy with SSL/TLS in production
3. **Rate Limiting**: Add rate limiting middleware
4. **IP Whitelisting**: Restrict webhook endpoint to EasyConnect IPs
5. **Signature Verification**: Implement webhook signature validation

## 📈 Advanced Configuration

### Custom Event Filters

Modify `src/services/eventFilter.service.ts` to add custom filtering logic:

```typescript
private checkCustomCondition(event: NormalizedEvent): FilterResult {
  // Your custom logic here
  if (/* your condition */) {
    return {
      shouldAlert: true,
      alertType: 'custom_alert',
      severity: 'high',
      reason: 'Custom condition triggered',
    };
  }
  return { shouldAlert: false, severity: 'low' };
}
```

### Multi-Token Support

Add tokens to `src/config/constants.ts`:

```typescript
export const QUBIC_CONFIG = {
  SUPPORTED_TOKENS: ['QUBIC', 'QBC', 'YOUR_TOKEN'],
};
```

## 📊 Monitoring Dashboard

View real-time statistics:

```bash
# Get monitoring stats
curl http://localhost:3000/api/easyconnect/stats

# Get recent events with alerts
curl http://localhost:3000/api/analytics/events?limit=10

# Get whale activity
curl http://localhost:3000/api/analytics/whales
```

## 🐛 Troubleshooting

### Events Not Being Received
1. Check EasyConnect webhook URL is correct
2. Verify `EASYCONNECT_ENABLED=true` in `.env`
3. Check server logs for errors
4. Test webhook endpoint manually with curl

### Alerts Not Triggering
1. Verify thresholds in `constants.ts`
2. Check event amounts meet threshold criteria
3. Ensure event types are in `MONITORED_EVENT_TYPES`
4. Review logs for filter decisions

### WebSocket Not Broadcasting
1. Check WebSocket server is running on port 8080
2. Verify firewall allows WebSocket connections
3. Test with `websocat ws://localhost:8080`

## 📝 Example Integration

Here's a complete example:

```typescript
// In your application
import { WebSocket } from 'ws';

const ws = new WebSocket('ws://localhost:8080');

ws.on('open', () => {
  console.log('✅ Connected to analytics engine');
});

ws.on('message', (data) => {
  const message = JSON.parse(data.toString());
  
  if (message.type === 'new_event') {
    const { event, alert } = message;
    
    if (alert) {
      // Handle alert
      switch (alert.severity) {
        case 'critical':
          sendCriticalNotification(alert);
          break;
        case 'high':
          sendHighPriorityAlert(alert);
          break;
        case 'medium':
          logWarning(alert);
          break;
      }
    }
    
    // Process event data
    updateDashboard(event);
  }
});
```

## 🎓 Next Steps

1. ✅ Set up environment variables
2. ✅ Configure your Qubic contracts
3. ✅ Adjust alert thresholds for your needs
4. ✅ Test with sample webhooks
5. ✅ Connect your WebSocket client
6. ✅ Monitor alerts and optimize thresholds
7. 🚀 Deploy to production!

---

For more information, see [Backend_README.md](./Backend_README.md)
