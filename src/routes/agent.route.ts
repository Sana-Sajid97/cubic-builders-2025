import { Router } from 'express';
import { analyticsService } from '../services/analytics.service.js';
import { eventProcessorService } from '../services/eventProcessor.service.js';
import { Logger } from '../utils/logger.js';

const router = Router();

// Endpoint for agent to query latest metrics
router.get('/query/:token', (req, res) => {
  try {
    const token = req.params.token;

    const tvl = analyticsService.computeTVLChange(token);
    const top = analyticsService.topTransfers(token);
    const slippage = analyticsService.estimateSlippage(token);
    const recentEvents = eventProcessorService.getByToken(token);

    res.json({
      token,
      tvl,
      topTransfers: top,
      estimatedSlippage: slippage,
      recentEvents
    });
  } catch (error) {
    Logger.error('Agent query failed:', error);
    res.status(500).json({ error: 'Failed to query token data' });
  }
});

// Optional: simulate unsigned multisig tx for demo
router.post('/prepare_multisig_tx', (req, res) => {
  try {
    const { token, amount } = req.body;
    
    if (!token || amount === undefined) {
      res.status(400).json({ error: 'Token and amount are required' });
      return;
    }

    // This is a demo-only simulation
    res.json({
      token,
      amount,
      unsignedTx: {
        from: '0x123...',
        to: '0x456...',
        value: amount,
        timestamp: Date.now(),
        status: 'pending_signatures'
      }
    });
  } catch (error) {
    Logger.error('Multisig TX preparation failed:', error);
    res.status(500).json({ error: 'Failed to prepare multisig transaction' });
  }
});

export default router;
