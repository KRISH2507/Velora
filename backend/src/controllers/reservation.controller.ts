import { Request, Response } from 'express';
import { ReservationService } from '../services/reservation.service';
import { createReservationSchema, updateReservationSchema } from '../validators/reservation.validator';
import { ApiResponse, ApiError } from '../utils/apiResponse';

const service = new ReservationService();

export const getReservations = async (req: Request, res: Response) => {
  const { status } = req.query;
  const reservations = await service.getAll(status as string);
  res.status(200).json(new ApiResponse(200, reservations, 'Reservations fetched successfully'));
};

export const getReservation = async (req: Request, res: Response) => {
  const rs = await service.getById(req.params.id as string);
  if (!rs) throw new ApiError(404, 'Reservation not found');
  res.status(200).json(new ApiResponse(200, rs, 'Reservation fetched successfully'));
};

export const createReservation = async (req: Request, res: Response) => {
  const parsed = createReservationSchema.safeParse(req.body);
  if (!parsed.success) throw new ApiError(400, 'Validation failed', parsed.error.issues);

  const rs = await service.create(parsed.data as any);
  res.status(201).json(new ApiResponse(201, rs, 'Reservation created successfully'));
};

export const updateReservation = async (req: Request, res: Response) => {
  const parsed = updateReservationSchema.safeParse(req.body);
  if (!parsed.success) throw new ApiError(400, 'Validation failed', parsed.error.issues);

  const rs = await service.update(req.params.id as string, parsed.data);
  res.status(200).json(new ApiResponse(200, rs, 'Reservation updated successfully'));
};

export const deleteReservation = async (req: Request, res: Response) => {
  const rs = await service.cancel(req.params.id as string);
  res.status(200).json(new ApiResponse(200, rs, 'Reservation cancelled successfully'));
};
