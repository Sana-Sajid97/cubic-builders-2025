// filepath: /Users/hanatawfik/cubic-builders-2025/src/routes/easyconnect.route.ts
import { Router } from 'express';
import { easyConnectService } from '../services/easyConnect.service.js';
import { Logger } from '../utils/logger.js';

const router = Router();

// Get EasyConnect configuration
router.get('/config', (req, res) => {
  try {
    const config = easyConnectService.getWebhookConfig();
    res.json(config);
  } catch (error) {
    Logger.error('Failed to get EasyConnect config:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Generate EasyConnect JSON configuration
router.get('/config/json', (req, res) => {
  try {
    const configJSON = easyConnectService.generateConfigJSON();
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Content-Disposition', 'attachment; filename="easyconnect-config.json"');
    res.send(configJSON);
  } catch (error) {
    Logger.error('Failed to generate config JSON:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get monitoring statistics
router.get('/stats', (req, res) => {
  try {
    const stats = easyConnectService.getStats();
    res.json(stats);
  } catch (error) {
    Logger.error('Failed to get stats:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Add a new contract monitor
router.post('/monitor', (req, res) => {
  try {
    const { contractAddress, eventTypes } = req.body;
    
    if (!contractAddress) {
      res.status(400).json({ error: 'contractAddress is required' });
      return;
    }

    easyConnectService.addMonitor(contractAddress, eventTypes);
    res.json({ success: true, contractAddress });
  } catch (error) {
    Logger.error('Failed to add monitor:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Remove a contract monitor
router.delete('/monitor/:contractAddress', (req, res) => {
  try {
    const { contractAddress } = req.params;
    const deleted = easyConnectService.removeMonitor(contractAddress);
    
    if (deleted) {
      res.json({ success: true, message: 'Monitor removed' });
    } else {
      res.status(404).json({ error: 'Monitor not found' });
    }
  } catch (error) {
    Logger.error('Failed to remove monitor:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get all active monitors
router.get('/monitors', (req, res) => {
  try {
    const monitors = easyConnectService.getActiveMonitors();
    res.json({ monitors, count: monitors.length });
  } catch (error) {
    Logger.error('Failed to get monitors:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
