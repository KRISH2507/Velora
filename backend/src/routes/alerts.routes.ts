import { Router } from 'express';
import { getOperationalAlerts } from '../controllers/alerts.controller';
import { requireAuth, requireManager } from '../middleware/auth';

const router = Router();

router.use(requireAuth, requireManager);
router.get('/', getOperationalAlerts);

export default router;
