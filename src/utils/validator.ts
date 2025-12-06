import type { WebhookEvent } from './types.js';

export class Validator {
  static isValidWebhookEvent(data: any): data is WebhookEvent {
    return (
      typeof data === 'object' &&
      typeof data.id === 'string' &&
      typeof data.type === 'string' &&
      typeof data.timestamp === 'number' &&
      data.data !== undefined
    );
  }

  static isValidAddress(address: string): boolean {
    // Basic validation - adjust based on your blockchain
    return typeof address === 'string' && address.length > 0;
  }
}
