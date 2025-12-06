import { Router } from 'express';
import { webhookController } from '../controllers/webhook.controller.js';

const router = Router();

router.post('/webhook', (req, res) => webhookController.handleWebhook(req, res));

export default router;
