import { Router } from 'express';
import reservationRoutes from './reservation.routes';
import tableRoutes from './table.routes';
import serviceRoutes from './service.routes';
import authRoutes from './auth.routes';
import ownerRoutes from './owner.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/owner', ownerRoutes);
router.use('/reservations', reservationRoutes);
router.use('/tables', tableRoutes);
router.use('/service', serviceRoutes);

export default router;
