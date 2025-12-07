#!/bin/bash

# Start server in background
echo "Starting server..."
npm run dev &

SERVER_PID=$!
sleep 3

# Test WebSocket with Node.js
node << 'EOL'
const ws = new (require('ws'))('ws://localhost:8080');
ws.on('open', () => console.log('✅ WebSocket connected'));
ws.on('message', data => console.log('📨', JSON.parse(data)));
EOL

# Send test webhook events
curl -X POST http://localhost:3000/api/webhook \
  -H "Content-Type: application/json" \
  -d '{"event": "transfer", "token": "QUBIC", "value": 5000, "from": "0xAlice", "to": "0xBob"}'

# Optional: stop server after test
kill $SERVER_PID
