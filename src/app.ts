import express from 'express';
import type { Application } from 'express';
import cors from 'cors';
import webhookRoutes from './routes/webhook.route.js';
import analyticsRoutes from './routes/analytics.route.js';
import agentRoutes from './routes/agent.route.js';
import easyConnectRoutes from './routes/easyconnect.route.js';

export function createApp(): Application {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Routes
  app.use('/api', webhookRoutes);
  app.use('/api/analytics', analyticsRoutes);
  app.use('/api/agent', agentRoutes);
  app.use('/api/easyconnect', easyConnectRoutes);

  // Health check
  app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  return app;
}
