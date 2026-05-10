import { Router } from 'express';
import { getReservations, getReservation, createReservation, updateReservation, deleteReservation } from '../controllers/reservation.controller';
import { asyncHandler } from '../utils/asyncHandler';

const router = Router();

router.get('/', asyncHandler(getReservations));
router.get('/:id', asyncHandler(getReservation));
router.post('/', asyncHandler(createReservation));
router.patch('/:id', asyncHandler(updateReservation));
router.delete('/:id', asyncHandler(deleteReservation));

export default router;
