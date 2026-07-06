import { Router } from 'express';
import { getReservations, getReservation, createReservation, updateReservation, deleteReservation } from '../controllers/reservation.controller';
import { asyncHandler } from '../utils/asyncHandler';
import { requireAuth, requireManager } from '../middleware/auth';

const router = Router();

router.use(requireAuth, requireManager);

router.get('/', asyncHandler(getReservations));
router.get('/:id', asyncHandler(getReservation));
router.post('/', asyncHandler(createReservation));
router.patch('/:id', asyncHandler(updateReservation));
router.delete('/:id', asyncHandler(deleteReservation));

export default router;
