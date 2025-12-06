import type { AnalyticsMetrics } from '../utils/types.js';
import { eventProcessorService } from './eventProcessor.service.js';
import {
  computeTVL,
  computeWhales,
  computeSlippage,
  computeTopTransfers,
} from '../core/analytics/index.js';

export class AnalyticsService {
  computeMetrics(): AnalyticsMetrics {
    const events = eventProcessorService.getAllEvents();

    return {
      tvl: computeTVL(events),
      whales: computeWhales(events),
      slippage: computeSlippage(events),
      topTransfers: computeTopTransfers(events),
    };
  }

  getTVL(): number {
    const events = eventProcessorService.getAllEvents();
    return computeTVL(events);
  }

  getWhales(): any[] {
    const events = eventProcessorService.getAllEvents();
    return computeWhales(events);
  }

  computeTVLChange(token: string): { token: string; totalValue: number; changePercent: number } {
    const events = eventProcessorService.getByToken(token);
    const totalValue = events.reduce((sum, e) => sum + (e.amount || 0), 0);
    const firstValue = events[0]?.amount || 0;
    const changePercent = firstValue ? ((totalValue - firstValue) / firstValue) * 100 : 0;
    
    return { token, totalValue, changePercent };
  }

  topTransfers(token: string, topN: number = 5): any[] {
    const events = eventProcessorService.getByToken(token);
    return events
      .filter(e => e.amount !== undefined)
      .sort((a, b) => (b.amount || 0) - (a.amount || 0))
      .slice(0, topN);
  }

  estimateSlippage(token: string): number {
    const events = eventProcessorService.getByToken(token);
    if (events.length < 2) return 0;
    
    const total = events.reduce((acc, e) => acc + (e.amount || 0), 0);
    const avg = total / events.length;
    const latest = events[events.length - 1]?.amount || 0;
    
    return avg > 0 ? ((latest - avg) / avg) * 100 : 0;
  }

  getTokenVolume(token: string): number {
    const events = eventProcessorService.getByToken(token);
    return events
      .filter(e => e.category === 'transaction')
      .reduce((sum, e) => sum + (e.amount || 0), 0);
  }

  getUniqueParticipants(token: string): number {
    const events = eventProcessorService.getByToken(token);
    const participants = new Set<string>();
    
    events.forEach(e => {
      if (e.from) participants.add(e.from);
      if (e.to) participants.add(e.to);
    });
    
    return participants.size;
  }
}

export const analyticsService = new AnalyticsService();
