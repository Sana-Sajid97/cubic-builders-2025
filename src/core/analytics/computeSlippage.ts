import type { NormalizedEvent } from '../../utils/types.js';

export function computeSlippage(events: NormalizedEvent[]): number {
  const swapEvents = events.filter((e) => e.type.includes('swap'));
  
  if (swapEvents.length === 0) return 0;

  let totalSlippage = 0;
  let count = 0;

  for (const event of swapEvents) {
    const expectedPrice = event.metadata?.expectedPrice;
    const actualPrice = event.metadata?.actualPrice;

    if (expectedPrice && actualPrice) {
      const slippage = Math.abs(actualPrice - expectedPrice) / expectedPrice;
      totalSlippage += slippage;
      count++;
    }
  }

  return count > 0 ? totalSlippage / count : 0;
}
