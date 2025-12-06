import type { NormalizedEvent } from '../../utils/types.js';

export function computeTVL(events: NormalizedEvent[]): number {
  let tvl = 0;

  for (const event of events) {
    if (event.category === 'staking' && event.amount) {
      if (event.type.includes('stake')) {
        tvl += event.amount;
      } else if (event.type.includes('unstake')) {
        tvl -= event.amount;
      }
    }
  }

  return Math.max(0, tvl);
}
