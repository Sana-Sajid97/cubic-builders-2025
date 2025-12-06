import type { WebhookEvent, NormalizedEvent } from '../../utils/types.js';

export function normalizeEvent(event: WebhookEvent): NormalizedEvent {
  return {
    id: event.id,
    category: categorizeEventType(event.type),
    type: event.type,
    timestamp: event.timestamp,
    amount: event.data?.amount || event.data?.value, // Support both 'amount' and 'value' fields
    from: event.data?.from,
    to: event.data?.to,
    metadata: event.data || {},
  };
}

function categorizeEventType(type: string): string {
  if (type.includes('transfer') || type.includes('swap')) return 'transaction';
  if (type.includes('stake') || type.includes('unstake')) return 'staking';
  if (type.includes('mint') || type.includes('burn')) return 'supply';
  return 'other';
}
