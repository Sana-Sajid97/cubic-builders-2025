// filepath: /Users/hanatawfik/cubic-builders-2025/src/controllers/analytics.controller.ts
import type { Request, Response } from 'express';
import { analyticsService } from '../services/analytics.service.js';
import { databaseService } from '../services/database.service.js';
import { Logger } from '../utils/logger.js';

class AnalyticsController {
  async getMetrics(req: Request, res: Response): Promise<void> {
    try {
      const metrics = await analyticsService.computeMetrics();
      res.json(metrics);
    } catch (error) {
      Logger.error('Failed to compute metrics:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async getTVL(req: Request, res: Response): Promise<void> {
    try {
      const tvl = await analyticsService.getTVL();
      res.json({ tvl });
    } catch (error) {
      Logger.error('Failed to get TVL:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async getWhales(req: Request, res: Response): Promise<void> {
    try {
      const whales = await analyticsService.getWhales();
      res.json({ whales });
    } catch (error) {
      Logger.error('Failed to get whales:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async getEvents(req: Request, res: Response): Promise<void> {
    try {
      const limit = parseInt(req.query.limit as string) || 100;
      const events = await databaseService.getEvents(limit);
      res.json({ events, count: events.length });
    } catch (error) {
      Logger.error('Failed to get events:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async getTokenAnalytics(req: Request, res: Response): Promise<void> {
    try {
      const { token } = req.params;
      if (!token) {
        res.status(400).json({ error: 'Token parameter is required' });
        return;
      }
      const limit = parseInt(req.query.limit as string) || 100;
      const events = await databaseService.getEventsByToken(token, limit);
      res.json({ token, events, count: events.length });
    } catch (error) {
      Logger.error('Failed to get token analytics:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async getTokenMetrics(req: Request, res: Response): Promise<void> {
    try {
      const { token } = req.params;
      if (!token) {
        res.status(400).json({ error: 'Token parameter is required' });
        return;
      }
      const metrics = await analyticsService.getTokenMetrics(token);
      res.json(metrics);
    } catch (error) {
      Logger.error('Failed to get token metrics:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
}

export const analyticsController = new AnalyticsController();
