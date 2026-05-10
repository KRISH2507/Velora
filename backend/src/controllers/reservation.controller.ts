import { Request, Response } from 'express';
import { ReservationService } from '../services/reservation.service';
import { createReservationSchema, updateReservationSchema } from '../validators/reservation.validator';
import { formatResponse, ApiError } from '../utils/apiResponse';

const service = new ReservationService();

export const getReservations = async (req: Request, res: Response) => {
  const { status } = req.query;
  const reservations = await service.getAll(status as string);
  res.json(formatResponse('Reservations fetched successfully', reservations));
};

export const getReservation = async (req: Request, res: Response) => {
  const rs = await service.getById(req.params.id);
  if (!rs) throw new ApiError(404, 'Reservation not found');
  res.json(formatResponse('Reservation fetched successfully', rs));
};

export const createReservation = async (req: Request, res: Response) => {
  const parsed = createReservationSchema.safeParse(req.body);
  if (!parsed.success) throw new ApiError(400, 'Validation failed', parsed.error.errors);
  
  const rs = await service.create(parsed.data as any);
  res.status(201).json(formatResponse('Reservation created successfully', rs));
};

export const updateReservation = async (req: Request, res: Response) => {
  const parsed = updateReservationSchema.safeParse(req.body);
  if (!parsed.success) throw new ApiError(400, 'Validation failed', parsed.error.errors);
  
  const rs = await service.update(req.params.id, parsed.data);
  res.json(formatResponse('Reservation updated successfully', rs));
};

export const deleteReservation = async (req: Request, res: Response) => {
  await service.delete(req.params.id);
  res.json(formatResponse('Reservation cancelled successfully'));
};
