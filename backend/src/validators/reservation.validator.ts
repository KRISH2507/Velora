import { z } from 'zod';
import { ReservationStatus } from '@prisma/client';

export const createReservationSchema = z.object({
  guest_name: z.string().min(1, 'Guest name is required'),
  guest_count: z.number().int().min(1, 'Guest count must be at least 1'),
  reservation_time: z.string().refine(val => !isNaN(Date.parse(val)), 'Invalid date format'),
  table_id: z.string().min(1, 'Table ID is required'),
  status: z.nativeEnum(ReservationStatus).optional(),
  special_request: z.string().optional(),
  vip: z.boolean().optional()
});

export const updateReservationSchema = createReservationSchema.partial();
