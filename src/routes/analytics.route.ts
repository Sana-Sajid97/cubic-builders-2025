import { Router } from 'express';
import { analyticsController } from '../controllers/analytics.controller.js';

const router = Router();

router.get('/metrics', (req, res) => analyticsController.getMetrics(req, res));
router.get('/metrics/:token', (req, res) => analyticsController.getTokenMetrics(req, res));
router.get('/tvl', (req, res) => analyticsController.getTVL(req, res));
router.get('/whales', (req, res) => analyticsController.getWhales(req, res));
router.get('/events', (req, res) => analyticsController.getAllEvents(req, res));
router.get('/token/:token', (req, res) => analyticsController.getTokenAnalytics(req, res));

export default router;
