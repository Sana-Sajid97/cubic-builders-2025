import 'dotenv/config';
import { createApp } from './app.js';
import { config } from './config/env.js';
import { Logger } from './utils/logger.js';
import { wsManager } from './sockets/websocket.js';

const app = createApp();

app.listen(config.port, () => {
  Logger.info(`🚀 Server running on port ${config.port}`);
  Logger.info(`📊 WebSocket server running on port ${config.wsPort}`);
  Logger.info(`🌍 Environment: ${config.nodeEnv}`);
  
  // Start real-time broadcasting of events
  wsManager.startBroadcast(2000);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  Logger.info('SIGTERM received, shutting down gracefully...');
  wsManager.stopBroadcast();
  process.exit(0);
});
