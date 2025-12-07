// filepath: /Users/hanatawfik/cubic-builders-2025/src/services/eventProcessor.service.ts
import type { WebhookEvent, NormalizedEvent } from '../utils/types.js';
import { normalizeEvent } from '../core/normalization/normalizeEvent.js';
import { EventCache } from '../core/cache/eventCache.js';
import { databaseService } from './database.service.js';
import { Logger } from '../utils/logger.js';

class EventProcessorService {
  private eventCache: EventCache<NormalizedEvent>;

  constructor() {
    this.eventCache = new EventCache<NormalizedEvent>();
  }

  async processEvent(event: WebhookEvent): Promise<NormalizedEvent> {
    try {
      // Normalize the event
      const normalized = normalizeEvent(event);

      // Cache the event
      this.eventCache.set(normalized.id, normalized);

      // Save to database asynchronously
      databaseService.saveEvent(normalized).catch((error) => {
        Logger.error('Database save failed:', error);
      });

      Logger.info(`Event processed: ${normalized.id}`);
      return normalized;
    } catch (error) {
      Logger.error('Event processing failed:', error);
      throw error;
    }
  }

  getCachedEvents(): NormalizedEvent[] {
    return this.eventCache.getAll();
  }

  clearCache(): void {
    this.eventCache.clear();
  }
}

export const eventProcessorService = new EventProcessorService();
