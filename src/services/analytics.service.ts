import type { AnalyticsMetrics } from '../utils/types.js';
import { eventProcessorService } from './eventProcessor.service.js';
import { databaseService } from './database.service.js';
import {
  computeTVL,
  computeWhales,
  computeSlippage,
  computeTopTransfers,
} from '../core/analytics/index.js';

export class AnalyticsService {
  async computeMetrics(): Promise<AnalyticsMetrics> {
    const events = await eventProcessorService.getAllEvents();

    const metrics = {
      tvl: computeTVL(events),
      whales: computeWhales(events),
      slippage: computeSlippage(events),
      topTransfers: computeTopTransfers(events),
    };

    // Save metrics to database
    await databaseService.saveMetrics('global_metrics', metrics);

    return metrics;
  }

  async getTVL(): Promise<number> {
    const events = await eventProcessorService.getAllEvents();
    const tvl = computeTVL(events);
    await databaseService.saveMetrics('tvl', tvl);
    return tvl;
  }

  async getWhales(): Promise<any[]> {
    const events = await eventProcessorService.getAllEvents();
    const whales = computeWhales(events);
    await databaseService.saveMetrics('whales', whales);
    return whales;
  }

  async computeTVLChange(token: string): Promise<{ token: string; totalValue: number; changePercent: number }> {
    const events = await eventProcessorService.getByToken(token);
    const totalValue = events.reduce((sum, e) => sum + (e.amount || 0), 0);
    const firstValue = events[0]?.amount || 0;
    const changePercent = firstValue ? ((totalValue - firstValue) / firstValue) * 100 : 0;
    
    const result = { token, totalValue, changePercent };
    await databaseService.saveMetrics('tvl_change', result, token);
    
    return result;
  }

  async topTransfers(token: string, topN: number = 5): Promise<any[]> {
    const events = await eventProcessorService.getByToken(token);
    const transfers = events
      .filter(e => e.amount !== undefined)
      .sort((a, b) => (b.amount || 0) - (a.amount || 0))
      .slice(0, topN);
    
    await databaseService.saveMetrics('top_transfers', transfers, token);
    return transfers;
  }

  async estimateSlippage(token: string): Promise<number> {
    const events = await eventProcessorService.getByToken(token);
    if (events.length < 2) return 0;
    
    const total = events.reduce((acc, e) => acc + (e.amount || 0), 0);
    const avg = total / events.length;
    const latest = events[events.length - 1]?.amount || 0;
    
    const slippage = avg > 0 ? ((latest - avg) / avg) * 100 : 0;
    await databaseService.saveMetrics('slippage', slippage, token);
    
    return slippage;
  }

  async getTokenVolume(token: string): Promise<number> {
    const events = await eventProcessorService.getByToken(token);
    const volume = events
      .filter(e => e.category === 'transaction')
      .reduce((sum, e) => sum + (e.amount || 0), 0);
    
    await databaseService.saveMetrics('volume', volume, token);
    return volume;
  }

  async getUniqueParticipants(token: string): Promise<number> {
    const events = await eventProcessorService.getByToken(token);
    const participants = new Set<string>();
    
    events.forEach(e => {
      if (e.from) participants.add(e.from);
      if (e.to) participants.add(e.to);
    });
    
    const count = participants.size;
    await databaseService.saveMetrics('unique_participants', count, token);
    
    return count;
  }
}

export const analyticsService = new AnalyticsService();
