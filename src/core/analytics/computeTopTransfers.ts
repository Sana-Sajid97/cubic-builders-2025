import type { NormalizedEvent } from '../../utils/types.js';

export function computeTopTransfers(
  events: NormalizedEvent[],
  limit: number = 10
): NormalizedEvent[] {
  return events
    .filter((e) => e.category === 'transaction' && e.amount)
    .sort((a, b) => (b.amount || 0) - (a.amount || 0))
    .slice(0, limit);
}
