// filepath: /Users/hanatawfik/cubic-builders-2025/src/routes/agent.route.ts
import { Router } from 'express';
import { analyticsService } from '../services/analytics.service.js';
import { Logger } from '../utils/logger.js';

const router = Router();

// AI Agent-friendly endpoints
router.get('/query/token/:token/volume', async (req, res) => {
  try {
    const { token } = req.params;
    const volume = await analyticsService.getTokenVolume(token);
    res.json({ token, volume });
  } catch (error) {
    Logger.error('Failed to get token volume:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/query/token/:token/participants', async (req, res) => {
  try {
    const { token } = req.params;
    const participants = await analyticsService.getTokenParticipants(token);
    res.json({ token, participants });
  } catch (error) {
    Logger.error('Failed to get token participants:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
