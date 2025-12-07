import type { Request, Response } from 'express';
import { eventProcessorService } from '../services/eventProcessor.service.js';
import { Validator } from '../utils/validator.js';
import { Logger } from '../utils/logger.js';
import { wsManager } from '../sockets/websocket.js';
import { MessageType, Channel } from '../types/websocket.types.js';

export class WebhookController {
  async handleWebhook(req: Request, res: Response): Promise<void> {
    try {
      const payload = req.body;

      // Validate EasyConnect payload format
      if (!payload || !payload.event || !payload.token) {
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
          ...payload
        }
      };

      // Validate the converted event
      if (!Validator.isValidWebhookEvent(event)) {
        res.status(400).json({ error: 'Invalid webhook event format' });
        return;
      }

      // Process and cache the event
      const normalized = await eventProcessorService.processEvent(event);
      
      // Broadcast to WebSocket clients on the EVENTS channel
      wsManager.broadcastToChannel(Channel.EVENTS, MessageType.EVENTS_UPDATE, {
        event: normalized,
        message: 'New blockchain event received'
      });

      Logger.info(`Webhook processed: ${event.id} for token ${payload.token}`);
      res.status(200).json({ success: true, event: normalized });
    } catch (error) {
      Logger.error('Webhook processing failed:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
}

export const webhookController = new WebhookController();
