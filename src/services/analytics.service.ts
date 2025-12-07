// filepath: /Users/hanatawfik/cubic-builders-2025/src/services/analytics.service.ts
import type { NormalizedEvent, AnalyticsMetrics } from '../utils/types.js';
import { databaseService } from './database.service.js';
import { eventProcessorService } from './eventProcessor.service.js';
import { WHALE_THRESHOLD, SLIPPAGE_THRESHOLD } from '../config/constants.js';
import { Logger } from '../utils/logger.js';

class AnalyticsService {
  async computeMetrics(): Promise<AnalyticsMetrics> {
    const events = await this.getAllEvents();

    const metrics: AnalyticsMetrics = {
      tvl: this.computeTVL(events),
      whales: this.computeWhales(events),
      slippage: this.computeSlippage(events),
      topTransfers: this.computeTopTransfers(events),
    };

    // Save metrics to database
    await databaseService.saveMetrics('all', metrics);

    return metrics;
  }

  private computeTVL(events: NormalizedEvent[]): number {
    return events.reduce((total, event) => {
      if (event.category === 'transaction' && event.amount) {
        return total + event.amount;
      }
      return total;
    }, 0);
  }

  private computeWhales(events: NormalizedEvent[]): NormalizedEvent[] {
    return events
      .filter((event) => event.amount && event.amount >= WHALE_THRESHOLD)
      .sort((a, b) => (b.amount || 0) - (a.amount || 0))
      .slice(0, 10);
  }

  private computeSlippage(events: NormalizedEvent[]): number {
    const prices = events
      .filter((e) => e.amount && e.amount > 0)
      .map((e) => e.amount || 0);

    if (prices.length < 2) return 0;

    const latest = prices[0];
    if (latest === undefined) return 0;
    
    const average = prices.reduce((a, b) => a + b, 0) / prices.length;

    return ((latest - average) / average) * 100;
  }

  private computeTopTransfers(events: NormalizedEvent[]): NormalizedEvent[] {
    return events
      .filter((event) => event.category === 'transaction' && event.amount)
      .sort((a, b) => (b.amount || 0) - (a.amount || 0))
      .slice(0, 10);
  }

  async getTVL(): Promise<number> {
    const events = await this.getAllEvents();
    return this.computeTVL(events);
  }

  async getWhales(): Promise<NormalizedEvent[]> {
    const events = await this.getAllEvents();
    return this.computeWhales(events);
  }

  async getTokenMetrics(token: string): Promise<any> {
    const events = await databaseService.getEventsByToken(token);

    return {
      token,
      totalVolume: this.computeTVL(events),
      topTransfers: this.computeTopTransfers(events),
      slippage: this.computeSlippage(events),
      eventCount: events.length,
    };
  }

  async getTokenVolume(token: string): Promise<number> {
    const events = await databaseService.getEventsByToken(token);
    return this.computeTVL(events);
  }

  async getTokenParticipants(token: string): Promise<number> {
    const events = await databaseService.getEventsByToken(token);
    const participants = new Set<string>();

    events.forEach((event) => {
      if (event.from) participants.add(event.from);
      if (event.to) participants.add(event.to);
    });

    return participants.size;
  }

  private async getAllEvents(): Promise<NormalizedEvent[]> {
    // Combine cached and database events
    const cached = eventProcessorService.getCachedEvents();
    const fromDb = await databaseService.getEvents();

    // Merge and deduplicate
    const eventMap = new Map<string, NormalizedEvent>();
    [...fromDb, ...cached].forEach((event) => {
      eventMap.set(event.id, event);
    });

    return Array.from(eventMap.values());
  }
}

export const analyticsService = new AnalyticsService();
