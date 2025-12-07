// filepath: /Users/hanatawfik/cubic-builders-2025/src/services/eventFilter.service.ts
import type { NormalizedEvent } from '../utils/types.js';
import { ALERT_THRESHOLDS, MONITORED_EVENT_TYPES } from '../config/constants.js';
import { Logger } from '../utils/logger.js';

export interface FilterResult {
  shouldAlert: boolean;
  alertType?: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  reason?: string;
}

class EventFilterService {
  private recentTransfers: Map<string, number[]> = new Map(); // token -> timestamps

  /**
   * Filter event based on alert thresholds
   */
  filterEvent(event: NormalizedEvent): FilterResult {
    const filters: FilterResult[] = [
      this.checkVolumeSpike(event),      // Check volume spike first (critical priority)
      this.checkWhaleActivity(event),
      this.checkLiquidityChange(event),
      this.checkRapidTransfers(event),
      this.checkSlippage(event),
    ];

    // Find the highest severity alert
    const alerts = filters.filter((f) => f.shouldAlert);
    if (alerts.length === 0) {
      return { shouldAlert: false, severity: 'low' };
    }

    // Return highest severity alert (critical > high > medium > low)
    const severityOrder = { critical: 4, high: 3, medium: 2, low: 1 };
    alerts.sort((a, b) => severityOrder[b.severity] - severityOrder[a.severity]);
    return alerts[0]!;
  }

  /**
   * Check if event represents whale activity
   */
  private checkWhaleActivity(event: NormalizedEvent): FilterResult {
    if (!event.amount || event.amount < ALERT_THRESHOLDS.WHALE_TRANSFER) {
      return { shouldAlert: false, severity: 'low' };
    }

    // Skip whale alert if it's already a volume spike (handled separately)
    if (event.amount >= ALERT_THRESHOLDS.HIGH_VOLUME_SPIKE) {
      return { shouldAlert: false, severity: 'low' };
    }

    const isLargeTransfer = event.category === 'transaction';
    if (!isLargeTransfer) {
      return { shouldAlert: false, severity: 'low' };
    }

    const severity = event.amount >= ALERT_THRESHOLDS.WHALE_TRANSFER * 2 ? 'critical' : 'high';

    return {
      shouldAlert: true,
      alertType: 'whale_activity',
      severity,
      reason: `Large transfer detected: ${event.amount} units from ${event.from || 'unknown'}`,
    };
  }

  /**
   * Check for significant liquidity changes
   */
  private checkLiquidityChange(event: NormalizedEvent): FilterResult {
    const isLiquidityEvent =
      event.type.includes('liquidity') ||
      event.type.includes('addLiquidity') ||
      event.type.includes('removeLiquidity');

    if (!isLiquidityEvent || !event.amount) {
      return { shouldAlert: false, severity: 'low' };
    }

    if (event.amount >= ALERT_THRESHOLDS.LIQUIDITY_CHANGE) {
      return {
        shouldAlert: true,
        alertType: 'liquidity_change',
        severity: 'high',
        reason: `Significant liquidity change: ${event.amount} units (${event.type})`,
      };
    }

    return { shouldAlert: false, severity: 'low' };
  }

  /**
   * Check for volume spikes
   */
  private checkVolumeSpike(event: NormalizedEvent): FilterResult {
    if (!event.amount || event.amount < ALERT_THRESHOLDS.HIGH_VOLUME_SPIKE) {
      return { shouldAlert: false, severity: 'low' };
    }

    return {
      shouldAlert: true,
      alertType: 'volume_spike',
      severity: 'critical',
      reason: `Unusual volume spike detected: ${event.amount} units`,
    };
  }

  /**
   * Check for rapid succession of transfers (potential bot activity)
   */
  private checkRapidTransfers(event: NormalizedEvent): FilterResult {
    const token = event.metadata.token || 'UNKNOWN';
    const now = Date.now();

    // Only track transfers, not all events
    const isTransferEvent = event.category === 'transaction' || event.type.toLowerCase().includes('transfer');
    
    if (!isTransferEvent) {
      return { shouldAlert: false, severity: 'low' };
    }

    // Ignore very small transfers (likely dust or test transactions)
    // Only track transfers that could be meaningful bot activity
    const MIN_TRANSFER_AMOUNT = 1000; // Minimum amount to track for rapid transfers
    if (!event.amount || event.amount < MIN_TRANSFER_AMOUNT) {
      return { shouldAlert: false, severity: 'low' };
    }

    // Get recent transfers for this token
    if (!this.recentTransfers.has(token)) {
      this.recentTransfers.set(token, []);
    }

    const timestamps = this.recentTransfers.get(token)!;

    // Clean old timestamps outside the time window
    const validTimestamps = timestamps.filter(
      (ts) => now - ts < ALERT_THRESHOLDS.TIME_WINDOW_MS
    );

    // Add current event
    validTimestamps.push(now);
    this.recentTransfers.set(token, validTimestamps);

    // Check if threshold exceeded
    if (validTimestamps.length >= ALERT_THRESHOLDS.RAPID_TRANSFERS) {
      return {
        shouldAlert: true,
        alertType: 'rapid_transfers',
        severity: 'medium',
        reason: `${validTimestamps.length} transfers in ${
          ALERT_THRESHOLDS.TIME_WINDOW_MS / 1000
        }s for ${token}`,
      };
    }

    return { shouldAlert: false, severity: 'low' };
  }

  /**
   * Check for unusual slippage
   */
  private checkSlippage(event: NormalizedEvent): FilterResult {
    const slippage = event.metadata.slippage;

    if (typeof slippage !== 'number') {
      return { shouldAlert: false, severity: 'low' };
    }

    if (Math.abs(slippage) >= ALERT_THRESHOLDS.UNUSUAL_SLIPPAGE) {
      return {
        shouldAlert: true,
        alertType: 'high_slippage',
        severity: 'high',
        reason: `Unusual slippage detected: ${(slippage * 100).toFixed(2)}%`,
      };
    }

    return { shouldAlert: false, severity: 'low' };
  }

  /**
   * Check if event type should be monitored
   */
  isMonitoredEventType(eventType: string): boolean {
    return Object.values(MONITORED_EVENT_TYPES)
      .flat()
      .some((type) => eventType.toLowerCase().includes(type.toLowerCase()));
  }

  /**
   * Clear old transfer records (cleanup)
   */
  cleanup(): void {
    const now = Date.now();
    for (const [token, timestamps] of this.recentTransfers.entries()) {
      const valid = timestamps.filter((ts) => now - ts < ALERT_THRESHOLDS.TIME_WINDOW_MS);
      if (valid.length === 0) {
        this.recentTransfers.delete(token);
      } else {
        this.recentTransfers.set(token, valid);
      }
    }
  }
}

export const eventFilterService = new EventFilterService();

// Periodic cleanup
setInterval(() => {
  eventFilterService.cleanup();
}, 60000); // Every minute
