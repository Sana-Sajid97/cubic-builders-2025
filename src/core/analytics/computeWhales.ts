import type { NormalizedEvent } from '../../utils/types.js';
import { WHALE_THRESHOLD } from '../../config/constants.js';

export function computeWhales(events: NormalizedEvent[]): NormalizedEvent[] {
  return events.filter(
    (event) =>
      event.category === 'transaction' &&
      event.amount &&
      event.amount >= WHALE_THRESHOLD
  );
}
