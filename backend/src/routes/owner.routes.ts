import { Router } from 'express';
import {
  createManagerInvite,
  getManagerInvites,
  revokeManagerInvite,
  getManagers,
  deactivateManager,
  getOverview,
  getSatisfaction,
  getSatisfactionInsight,
  getAnalytics,
  getOwnerStaff,
} from '../controllers/owner.controller';
import { requireAuth, requireOwner } from '../middleware/auth';

const router = Router();

// Protect all routes with Owner requirement
router.use(requireAuth, requireOwner);

router.post('/create-manager-invite', createManagerInvite);
router.get('/manager-invites', getManagerInvites);
router.delete('/manager-invites/:id', revokeManagerInvite);
router.get('/managers', getManagers);
router.patch('/managers/:id/deactivate', deactivateManager);
router.get('/overview', getOverview);
router.get('/satisfaction/insight', getSatisfactionInsight);
router.get('/satisfaction', getSatisfaction);
router.get('/analytics', getAnalytics);
router.get('/staff', getOwnerStaff);

export default router;
