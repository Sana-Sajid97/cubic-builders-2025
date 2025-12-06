import type { NormalizedEvent } from '../../utils/types.js';

export function categorizeEvent(event: NormalizedEvent): string {
  const { category, amount } = event;

  if (category === 'transaction' && amount && amount > 10000) {
    return 'whale';
  }

  if (category === 'staking') {
    return 'defi';
  }

  return category;
}
