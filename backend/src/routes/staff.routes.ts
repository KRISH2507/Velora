import { Router } from 'express';
import {
  listStaff,
  listShiftsTonight,
  createShift,
  updateShiftStatus,
  checkIn,
} from '../controllers/staff.controller';
import { requireAuth, requireManager } from '../middleware/auth';

const router = Router();

router.use(requireAuth, requireManager);

router.get('/', listShiftsTonight);
router.post('/shifts', createShift);
router.patch('/shifts/:id/status', updateShiftStatus);
router.post('/shifts/:id/check-in', checkIn);

export default router;
