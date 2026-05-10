import { Router } from 'express';
import { login, registerManager, getMe, setupOwner } from '../controllers/auth.controller';
import { requireAuth } from '../middleware/auth';

const router = Router();

router.post('/login', login);
router.post('/manager-register', registerManager);
router.post('/setup-owner', setupOwner); // Manual seeding utility
router.get('/me', requireAuth, getMe);

export default router;
