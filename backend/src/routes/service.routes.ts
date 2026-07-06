import { Router } from 'express';
import { getLiveService, updateTableStatus, getServiceTimeline } from '../controllers/service.controller';
import { requireAuth, requireManager } from '../middleware/auth';

const router = Router();

router.use(requireAuth, requireManager);

router.get('/live', getLiveService);
router.patch('/table/:id/status', updateTableStatus);
router.get('/timeline', getServiceTimeline);

export default router;
