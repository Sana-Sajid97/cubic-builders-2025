import 'dotenv/config';
import { createApp } from './app.js';
import { config } from './config/env.js';
import { Logger } from './utils/logger.js';
import { wsManager } from './sockets/websocket.js';
import { easyConnectService } from './services/easyConnect.service.js';

const app = createApp();

app.listen(config.port, () => {
  Logger.info(`🚀 Server running on port ${config.port}`);
  Logger.info(`📊 WebSocket server running on port ${config.wsPort}`);
  Logger.info(`🌍 Environment: ${config.nodeEnv}`);
  
  // Initialize EasyConnect
  if (config.easyConnect.enabled) {
    const webhookUrl = `http://localhost:${config.port}/api/webhook`;
    easyConnectService.initialize(webhookUrl);
    
    // Configure default monitors if provided
    config.easyConnect.defaultContracts.forEach((contract) => {
      easyConnectService.configureQubicMonitor(contract);
    });
    
    Logger.info(`✅ EasyConnect initialized with ${config.easyConnect.defaultContracts.length} monitors`);
  }
  
  // Start real-time broadcasting of events
  wsManager.startBroadcast(2000);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  Logger.info('SIGTERM received, shutting down gracefully...');
  wsManager.stopBroadcast();
  process.exit(0);
});
