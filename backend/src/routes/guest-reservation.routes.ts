import { Router, Request, Response } from 'express';
import rateLimit from 'express-rate-limit';
import { asyncHandler } from '../utils/asyncHandler';
import { ReservationService } from '../services/reservation.service';
import { ApiResponse } from '../utils/apiResponse';

const router = Router();
const reservationService = new ReservationService();

const guestReservationLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 10, // 10 requests per IP per hour
  message: 'Too many reservation requests from this IP, please try again later',
  standardHeaders: true,
  legacyHeaders: false,
});

// POST /api/reservations/guest - Create a guest reservation (no auth)
router.post(
  '/guest',
  guestReservationLimiter,
  asyncHandler(async (req: Request, res: Response) => {
    const { guestName, phone, email, date, time, partySize, specialRequests } = req.body;

    // Validation
    if (!guestName || typeof guestName !== 'string' || guestName.trim().length === 0) {
      return res.status(400).json(new ApiResponse(400, null, 'Guest name is required'));
    }

    if (!phone || typeof phone !== 'string' || phone.trim().length === 0) {
      return res.status(400).json(new ApiResponse(400, null, 'Phone number is required'));
    }

    if (!date || typeof date !== 'string') {
      return res.status(400).json(new ApiResponse(400, null, 'Date is required'));
    }

    if (!time || typeof time !== 'string') {
      return res.status(400).json(new ApiResponse(400, null, 'Time is required'));
    }

    if (!partySize || typeof partySize !== 'number' || partySize < 1) {
      return res.status(400).json(new ApiResponse(400, null, 'Party size must be at least 1'));
    }

    // Combine date and time into reservation_time
    const reservationTime = new Date(`${date}T${time}`);

    // Reuse existing reservation creation service
    const reservation = await reservationService.create({
      guest_name: guestName.trim(),
      guest_phone: phone.trim(),
      guest_email: email?.trim(),
      guest_count: partySize,
      reservation_time: reservationTime,
      special_request: specialRequests?.trim(),
      platform: 'mobile-app',
    });

    return res.status(201).json(new ApiResponse(201, reservation, 'Reservation created successfully'));
  })
);

// GET /api/reservations/lookup - Lookup reservation by id and phone (no auth)
router.get(
  '/lookup',
  guestReservationLimiter,
  asyncHandler(async (req: Request, res: Response) => {
    const { id, phone } = req.query;

    if (!id || typeof id !== 'string') {
      return res.status(400).json(new ApiResponse(400, null, 'Reservation ID is required'));
    }

    if (!phone || typeof phone !== 'string') {
      return res.status(400).json(new ApiResponse(400, null, 'Phone number is required'));
    }

    // Lookup reservation - only return if both id and phone match
    const reservation = await reservationService.getById(id as string);

    if (!reservation) {
      return res.status(404).json(new ApiResponse(404, null, 'Reservation not found'));
    }

    // Verify phone matches
    if (reservation.guest_phone !== phone.trim()) {
      return res.status(404).json(new ApiResponse(404, null, 'Reservation not found'));
    }

    return res.status(200).json(new ApiResponse(200, reservation, 'Reservation found'));
  })
);

// DELETE /api/reservations/guest/:id - Cancel reservation by id and phone (no auth)
router.delete(
  '/guest/:id',
  guestReservationLimiter,
  asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const { phone } = req.query;

    if (!id || typeof id !== 'string') {
      return res.status(400).json(new ApiResponse(400, null, 'Reservation ID is required'));
    }

    if (!phone || typeof phone !== 'string') {
      return res.status(400).json(new ApiResponse(400, null, 'Phone number is required'));
    }

    // Lookup reservation first to verify ownership
    const reservation = await reservationService.getById(id);

    if (!reservation) {
      return res.status(404).json(new ApiResponse(404, null, 'Reservation not found'));
    }

    // Verify phone matches
    if (reservation.guest_phone !== phone.trim()) {
      return res.status(404).json(new ApiResponse(404, null, 'Reservation not found'));
    }

    // Reuse existing cancel logic
    const cancelledReservation = await reservationService.cancel(id);

    return res.status(200).json(new ApiResponse(200, cancelledReservation, 'Reservation cancelled successfully'));
  })
);

export default router;
