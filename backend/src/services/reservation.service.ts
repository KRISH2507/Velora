import prisma from '../prisma/client';
import { Prisma } from '@prisma/client';

export class ReservationService {
  async getAll(statusFilter?: string) {
    const where = statusFilter ? { status: statusFilter as any } : {};
    return await prisma.reservation.findMany({
      where,
      orderBy: { reservation_time: 'asc' }
    });
  }

  async getById(id: string) {
    return await prisma.reservation.findUnique({ where: { id } });
  }

  async create(data: Prisma.ReservationCreateInput) {
    const dt = new Date(data.reservation_time);
    return await prisma.reservation.create({
      data: { ...data, reservation_time: dt }
    });
  }

  async update(id: string, data: Prisma.ReservationUpdateInput) {
    if (data.reservation_time && typeof data.reservation_time === 'string') {
      data.reservation_time = new Date(data.reservation_time as string);
    }
    return await prisma.reservation.update({
      where: { id },
      data
    });
  }

  async delete(id: string) {
    return await prisma.reservation.delete({ where: { id } });
  }
}
