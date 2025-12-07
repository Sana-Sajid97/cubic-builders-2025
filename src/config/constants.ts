// filepath: /Users/hanatawfik/cubic-builders-2025/src/config/constants.ts
export const CACHE_TTL = 60 * 1000; // 1 minute
export const DEFAULT_CACHE_TTL = 1800000; // 30 minutes in milliseconds
export const MAX_CACHE_SIZE = 1000;
export const WHALE_THRESHOLD = 10000; // Define what constitutes a "whale" transaction
export const SLIPPAGE_THRESHOLD = 0.05; // 5% slippage threshold

// EasyConnect Alert Thresholds
export const ALERT_THRESHOLDS = {
  WHALE_TRANSFER: 10000, // Large transfer threshold
  LIQUIDITY_CHANGE: 5000, // Significant liquidity change
  HIGH_VOLUME_SPIKE: 50000, // Volume spike detection
  UNUSUAL_SLIPPAGE: 0.03, // 3% slippage alert
  RAPID_TRANSFERS: 5, // Number of transfers in time window
  TIME_WINDOW_MS: 60000, // 1 minute time window for rapid transfers
};

// EasyConnect Event Types to Monitor
export const MONITORED_EVENT_TYPES = {
  LIQUIDITY: ['addLiquidity', 'removeLiquidity', 'liquidityChange'],
  TRANSFERS: ['transfer', 'swap', 'exchange'],
  WHALE_ACTIVITY: ['largeTransfer', 'whaleMovement'],
  STAKING: ['stake', 'unstake', 'claim'],
  GOVERNANCE: ['vote', 'proposal'],
};

// Qubic-specific Configuration
export const QUBIC_CONFIG = {
  MIN_CONFIRMATIONS: 3,
  SUPPORTED_TOKENS: ['QUBIC', 'QBC'],
  DEFAULT_TOKEN: 'QUBIC',
  NETWORK: 'qubic-mainnet',
};
