import { Router } from 'express';
import { getLiveService, updateTableStatus, getServiceTimeline } from '../controllers/service.controller';

const router = Router();

router.get('/live', getLiveService);
router.patch('/table/:id/status', updateTableStatus);
router.get('/timeline', getServiceTimeline);

export default router;
