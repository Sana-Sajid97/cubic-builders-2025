import type { WebhookEvent, NormalizedEvent } from '../utils/types.js';
import { normalizeEvent } from '../core/normalization/normalizeEvent.js';
import { EventCache } from '../core/cache/eventCache.js';
import { Logger } from '../utils/logger.js';

const CACHE_DURATION_MS = 30 * 60 * 1000; // 30 minutes

export class EventProcessorService {
  private eventCache: EventCache<NormalizedEvent>;

  constructor() {
    this.eventCache = new EventCache<NormalizedEvent>({ ttl: CACHE_DURATION_MS });
  }

  processEvent(event: WebhookEvent): NormalizedEvent {
    Logger.info(`Processing event: ${event.id}`);
    
    const normalized = normalizeEvent(event);
    this.eventCache.set(event.id, normalized);
    
    return normalized;
  }

  getAllEvents(): NormalizedEvent[] {
    return this.eventCache.getAll();
  }

  getByToken(token: string): NormalizedEvent[] {
    return this.eventCache.getAll().filter(e => 
      e.metadata?.token === token || e.from === token || e.to === token
    );
  }

  clearCache(): void {
    this.eventCache.clear();
  }
}

export const eventProcessorService = new EventProcessorService();
