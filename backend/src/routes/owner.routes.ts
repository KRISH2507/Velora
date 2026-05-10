import { Router } from 'express';
import { createManagerInvite, getManagerInvites } from '../controllers/owner.controller';
import { requireAuth, requireOwner } from '../middleware/auth';

const router = Router();

// Protect all routes with Owner requirement
router.use(requireAuth, requireOwner);

router.post('/create-manager-invite', createManagerInvite);
router.get('/manager-invites', getManagerInvites);

export default router;
