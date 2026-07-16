import { Router } from 'express';
import reservationRoutes from './reservation.routes';
import guestReservationRoutes from './guest-reservation.routes';
import tableRoutes from './table.routes';
import serviceRoutes from './service.routes';
import authRoutes from './auth.routes';
import ownerRoutes from './owner.routes';
import alertsRoutes from './alerts.routes';
import staffRoutes from './staff.routes';
import reviewsRoutes from './reviews.routes';
import menuRoutes from './menu.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/owner', ownerRoutes);
router.use('/reservations', guestReservationRoutes);
router.use('/reservations', reservationRoutes);
router.use('/tables', tableRoutes);
router.use('/service', serviceRoutes);
router.use('/alerts', alertsRoutes);
router.use('/staff', staffRoutes);
router.use('/reviews', reviewsRoutes);
router.use('/menu', menuRoutes);

export default router;
