import type { Request, Response } from 'express';
import { analyticsService } from '../services/analytics.service.js';
import { eventProcessorService } from '../services/eventProcessor.service.js';
import { Logger } from '../utils/logger.js';

export class AnalyticsController {
  async getMetrics(req: Request, res: Response): Promise<void> {
    try {
      const metrics = await analyticsService.computeMetrics();
      res.status(200).json(metrics);
    } catch (error) {
      Logger.error('Failed to compute metrics:', error);
      res.status(500).json({ error: 'Failed to compute metrics' });
    }
  }

  async getTVL(req: Request, res: Response): Promise<void> {
    try {
      const tvl = await analyticsService.getTVL();
      res.status(200).json({ tvl });
    } catch (error) {
      Logger.error('Failed to get TVL:', error);
      res.status(500).json({ error: 'Failed to get TVL' });
    }
  }

  async getWhales(req: Request, res: Response): Promise<void> {
    try {
      const whales = await analyticsService.getWhales();
      res.status(200).json({ whales });
    } catch (error) {
      Logger.error('Failed to get whales:', error);
      res.status(500).json({ error: 'Failed to get whales' });
    }
  }

  async getAllEvents(req: Request, res: Response): Promise<void> {
    try {
      const events = await eventProcessorService.getAllEvents();
      res.status(200).json({ events, count: events.length });
    } catch (error) {
      Logger.error('Failed to get events:', error);
      res.status(500).json({ error: 'Failed to get events' });
    }
  }

  async getTokenAnalytics(req: Request, res: Response): Promise<void> {
    try {
      const token = req.params.token;
      if (!token) {
        res.status(400).json({ error: 'Token parameter is required' });
        return;
      }

      const tokenEvents = await eventProcessorService.getByToken(token);
      const totalValue = tokenEvents.reduce((sum, e) => sum + (e.amount || 0), 0);
      const count = tokenEvents.length;

      res.status(200).json({
        token,
        count,
        totalValue,
        events: tokenEvents
      });
    } catch (error) {
      Logger.error('Failed to get token analytics:', error);
      res.status(500).json({ error: 'Failed to get token analytics' });
    }
  }

  async getTokenMetrics(req: Request, res: Response): Promise<void> {
    try {
      const token = req.params.token;
      if (!token) {
        res.status(400).json({ error: 'Token parameter is required' });
        return;
      }

      const tvl = await analyticsService.computeTVLChange(token);
      const top = await analyticsService.topTransfers(token);
      const slippage = await analyticsService.estimateSlippage(token);

      res.status(200).json({ 
        tvl, 
        topTransfers: top, 
        estimatedSlippage: slippage 
      });
    } catch (error) {
      Logger.error('Failed to get token metrics:', error);
      res.status(500).json({ error: 'Failed to get token metrics' });
    }
  }
}

export const analyticsController = new AnalyticsController();
