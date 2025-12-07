import type { Request, Response } from 'express';
import { eventProcessorService } from '../services/eventProcessor.service.js';
import { eventFilterService } from '../services/eventFilter.service.js';
import { easyConnectService } from '../services/easyConnect.service.js';
import { Validator } from '../utils/validator.js';
import { Logger } from '../utils/logger.js';
import { wsManager } from '../sockets/websocket.js';

export class WebhookController {
  async handleWebhook(req: Request, res: Response): Promise<void> {
    try {
      const payload = req.body;

      // Validate EasyConnect payload format
      if (!easyConnectService.validateWebhookPayload(payload)) {
        res.status(400).json({ error: 'Invalid payload - missing event or token' });
        return;
      }

      // Convert EasyConnect payload to internal WebhookEvent format
      const event = {
        id: `${payload.token}-${Date.now()}`,
        type: payload.event,
        timestamp: Date.now(),
        data: {
          token: payload.token,
          value: payload.value || 0,
          amount: payload.amount || payload.value || 0,
          from: payload.from,
          to: payload.to,
          slippage: payload.slippage,
          ...payload
        }
      };

      // Validate the converted event
      if (!Validator.isValidWebhookEvent(event)) {
        res.status(400).json({ error: 'Invalid webhook event format' });
        return;
      }

      // Check if event type should be monitored
      if (!eventFilterService.isMonitoredEventType(event.type)) {
        Logger.info(`Event type ${event.type} not monitored, skipping`);
        res.status(200).json({ success: true, message: 'Event type not monitored' });
        return;
      }

      // Process and cache the event
      const normalized = await eventProcessorService.processEvent(event);
      
      // Filter event based on alert thresholds
      const filterResult = eventFilterService.filterEvent(normalized);
      
      // Broadcast to WebSocket clients with filter result
      wsManager.broadcast({
        type: 'new_event',
        event: normalized,
        alert: filterResult.shouldAlert ? {
          type: filterResult.alertType,
          severity: filterResult.severity,
          reason: filterResult.reason,
        } : null,
      });

      // Log alerts
      if (filterResult.shouldAlert) {
        Logger.warn(
          `🚨 ALERT [${filterResult.severity.toUpperCase()}]: ${filterResult.reason}`
        );
      }

      Logger.info(`Webhook processed: ${event.id} for token ${payload.token}`);
      res.status(200).json({ 
        success: true, 
        event: normalized,
        alert: filterResult.shouldAlert ? filterResult : null,
      });
    } catch (error) {
      Logger.error('Webhook processing failed:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
}

export const webhookController = new WebhookController();
