import type { WebhookEvent, NormalizedEvent } from '../utils/types.js';
import { normalizeEvent } from '../core/normalization/normalizeEvent.js';
import { EventCache } from '../core/cache/eventCache.js';
import { Logger } from '../utils/logger.js';
import { databaseService } from './database.service.js';

const CACHE_DURATION_MS = 30 * 60 * 1000; // 30 minutes

export class EventProcessorService {
  private eventCache: EventCache<NormalizedEvent>;

  constructor() {
    this.eventCache = new EventCache<NormalizedEvent>({ ttl: CACHE_DURATION_MS });
  }

  async processEvent(event: WebhookEvent): Promise<NormalizedEvent> {
    Logger.info(`Processing event: ${event.id}`);
    
    const normalized = normalizeEvent(event);
    
    // Cache in memory
    this.eventCache.set(event.id, normalized);
    
    // Persist to Supabase
    await databaseService.saveEvent(normalized);
    
    return normalized;
  }

  async getAllEvents(): Promise<NormalizedEvent[]> {
    // Try database first, fallback to cache
    const dbEvents = await databaseService.getEvents({ limit: 1000 });
    return dbEvents.length > 0 ? dbEvents : this.eventCache.getAll();
  }

  async getByToken(token: string): Promise<NormalizedEvent[]> {
    // Try database first, fallback to cache
    const dbEvents = await databaseService.getEventsByToken(token);
    if (dbEvents.length > 0) {
      return dbEvents;
    }
    
    return this.eventCache.getAll().filter(e => 
      e.metadata?.token === token || e.from === token || e.to === token
    );
  }

  clearCache(): void {
    this.eventCache.clear();
  }
}

export const eventProcessorService = new EventProcessorService();
