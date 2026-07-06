import { Router } from 'express';
import { login, registerManager, getMe, updateProfile, updatePassword, registerCustomer, loginCustomer } from '../controllers/auth.controller';
import { requireAuth } from '../middleware/auth';

const router = Router();

router.post('/login', login);
router.post('/manager-register', registerManager);
router.post('/customer/register', registerCustomer);
router.post('/customer/login', loginCustomer);
router.get('/me', requireAuth, getMe);
router.patch('/profile', requireAuth, updateProfile);
router.patch('/password', requireAuth, updatePassword);

export default router;
