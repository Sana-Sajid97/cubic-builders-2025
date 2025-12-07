// filepath: /Users/hanatawfik/cubic-builders-2025/src/services/easyConnect.service.ts
import { QUBIC_CONFIG, MONITORED_EVENT_TYPES, ALERT_THRESHOLDS } from '../config/constants.js';
import { Logger } from '../utils/logger.js';

export interface EasyConnectConfig {
  webhookUrl: string;
  contractAddresses: string[];
  eventTypes: string[];
  filters: {
    minAmount?: number;
    tokens?: string[];
    includeMetadata?: boolean;
  };
}

export interface SmartContractMonitor {
  contractAddress: string;
  network: string;
  eventTypes: string[];
  active: boolean;
}

class EasyConnectService {
  private monitors: Map<string, SmartContractMonitor> = new Map();
  private webhookUrl: string = '';

  /**
   * Initialize EasyConnect configuration
   */
  initialize(webhookUrl: string): void {
    this.webhookUrl = webhookUrl;
    Logger.info(`EasyConnect initialized with webhook: ${webhookUrl}`);
  }

  /**
   * Configure smart contract monitor for Qubic
   */
  configureQubicMonitor(contractAddress: string): SmartContractMonitor {
    const monitor: SmartContractMonitor = {
      contractAddress,
      network: QUBIC_CONFIG.NETWORK,
      eventTypes: [
        ...MONITORED_EVENT_TYPES.LIQUIDITY,
        ...MONITORED_EVENT_TYPES.TRANSFERS,
        ...MONITORED_EVENT_TYPES.WHALE_ACTIVITY,
        ...MONITORED_EVENT_TYPES.STAKING,
      ],
      active: true,
    };

    this.monitors.set(contractAddress, monitor);
    Logger.info(`Configured monitor for contract: ${contractAddress}`);

    return monitor;
  }

  /**
   * Get EasyConnect webhook configuration
   */
  getWebhookConfig(): EasyConnectConfig {
    const allEventTypes = Object.values(MONITORED_EVENT_TYPES).flat();

    return {
      webhookUrl: this.webhookUrl,
      contractAddresses: Array.from(this.monitors.keys()),
      eventTypes: allEventTypes,
      filters: {
        minAmount: ALERT_THRESHOLDS.WHALE_TRANSFER,
        tokens: QUBIC_CONFIG.SUPPORTED_TOKENS,
        includeMetadata: true,
      },
    };
  }

  /**
   * Generate EasyConnect configuration JSON
   */
  generateConfigJSON(): string {
    const config = {
      version: '1.0',
      network: QUBIC_CONFIG.NETWORK,
      webhook: {
        url: this.webhookUrl,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        retryPolicy: {
          maxRetries: 3,
          backoffMs: 1000,
        },
      },
      monitors: Array.from(this.monitors.values()).map((monitor) => ({
        contractAddress: monitor.contractAddress,
        events: monitor.eventTypes,
        filters: {
          minConfirmations: QUBIC_CONFIG.MIN_CONFIRMATIONS,
          tokens: QUBIC_CONFIG.SUPPORTED_TOKENS,
        },
      })),
      alertThresholds: {
        whaleTransfer: ALERT_THRESHOLDS.WHALE_TRANSFER,
        liquidityChange: ALERT_THRESHOLDS.LIQUIDITY_CHANGE,
        volumeSpike: ALERT_THRESHOLDS.HIGH_VOLUME_SPIKE,
        slippage: ALERT_THRESHOLDS.UNUSUAL_SLIPPAGE,
      },
    };

    return JSON.stringify(config, null, 2);
  }

  /**
   * Add a custom smart contract monitor
   */
  addMonitor(contractAddress: string, eventTypes?: string[]): void {
    const monitor: SmartContractMonitor = {
      contractAddress,
      network: QUBIC_CONFIG.NETWORK,
      eventTypes: eventTypes || Object.values(MONITORED_EVENT_TYPES).flat(),
      active: true,
    };

    this.monitors.set(contractAddress, monitor);
    Logger.info(`Added custom monitor for: ${contractAddress}`);
  }

  /**
   * Remove a monitor
   */
  removeMonitor(contractAddress: string): boolean {
    const deleted = this.monitors.delete(contractAddress);
    if (deleted) {
      Logger.info(`Removed monitor for: ${contractAddress}`);
    }
    return deleted;
  }

  /**
   * Get all active monitors
   */
  getActiveMonitors(): SmartContractMonitor[] {
    return Array.from(this.monitors.values()).filter((m) => m.active);
  }

  /**
   * Validate webhook payload format
   */
  validateWebhookPayload(payload: any): boolean {
    return !!(
      payload &&
      payload.event &&
      payload.token &&
      typeof payload.event === 'string' &&
      typeof payload.token === 'string'
    );
  }

  /**
   * Get monitoring statistics
   */
  getStats(): {
    activeMonitors: number;
    monitoredEventTypes: number;
    supportedTokens: string[];
  } {
    return {
      activeMonitors: this.getActiveMonitors().length,
      monitoredEventTypes: Object.values(MONITORED_EVENT_TYPES).flat().length,
      supportedTokens: QUBIC_CONFIG.SUPPORTED_TOKENS,
    };
  }
}

export const easyConnectService = new EasyConnectService();
