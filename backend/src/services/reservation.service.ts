import prisma from '../prisma/client';
import { Prisma } from '@prisma/client';
import { ApiError } from '../utils/apiResponse';

export class ReservationService {
  async getAll(statusFilter?: string) {
    const where = statusFilter ? { status: statusFilter as any } : {};
    return await prisma.reservation.findMany({
      where,
      include: { table: true },
      orderBy: { reservation_time: 'asc' }
    });
  }

  async getById(id: string) {
    return await prisma.reservation.findUnique({
      where: { id },
      include: { table: true }
    });
  }

  async create(data: any) {
    const dt = new Date(data.reservation_time);
    let tableId = data.table_id;
    
    // Auto-assign table if not provided
    if (!tableId && data.guest_count) {
      const suitableTables = await prisma.table.findMany({
        where: {
          capacity: { gte: data.guest_count },
          status: 'AVAILABLE',
        },
      });

      if (suitableTables.length === 0) {
        throw new ApiError(400, 'No available tables for this party size');
      }

      // Check for conflicts with suitable tables
      const twoHoursBefore = new Date(dt.getTime() - 2 * 60 * 60 * 1000);
      const twoHoursAfter = new Date(dt.getTime() + 2 * 60 * 60 * 1000);

      const availableTableIds = suitableTables.map(t => t.id);
      const conflictingTableIds = (await prisma.reservation.findMany({
        where: {
          table_id: { in: availableTableIds },
          status: { notIn: ['CANCELLED', 'COMPLETED'] },
          reservation_time: {
            gte: twoHoursBefore,
            lte: twoHoursAfter
          }
        },
        select: { table_id: true }
      })).map(r => r.table_id);

      const freeTables = suitableTables.filter(t => !conflictingTableIds.includes(t.id));

      if (freeTables.length === 0) {
        throw new ApiError(400, 'No available tables for this time slot');
      }

      // Select the smallest suitable table to optimize seating
      tableId = freeTables.sort((a, b) => a.capacity - b.capacity)[0].id;
    }
    
    if (tableId) {
      const table = await prisma.table.findUnique({ where: { id: tableId } });
      if (!table) throw new ApiError(404, 'Table not found');
      if (table.capacity < data.guest_count) throw new ApiError(400, 'Table capacity exceeded');

      const twoHoursBefore = new Date(dt.getTime() - 2 * 60 * 60 * 1000);
      const twoHoursAfter = new Date(dt.getTime() + 2 * 60 * 60 * 1000);

      const conflict = await prisma.reservation.findFirst({
        where: {
          table_id: tableId,
          status: { notIn: ['CANCELLED', 'COMPLETED'] },
          reservation_time: {
            gte: twoHoursBefore,
            lte: twoHoursAfter
          }
        }
      });

      if (conflict) throw new ApiError(400, 'Table is already booked during this time');
    }

    const rs = await prisma.reservation.create({
      data: {
        guest_name: data.guest_name,
        guest_phone: data.guest_phone,
        guest_email: data.guest_email,
        guest_count: data.guest_count,
        reservation_time: dt,
        status: data.status || 'PENDING',
        special_request: data.special_request,
        vip: data.vip || false,
        table_id: tableId
      },
      include: { table: true }
    });

    if (tableId && ['PENDING', 'CONFIRMED'].includes(rs.status)) {
      await prisma.table.update({ where: { id: tableId }, data: { status: 'RESERVED' } });
    } else if (tableId && rs.status === 'SEATED') {
       await prisma.table.update({ where: { id: tableId }, data: { status: 'SEATED' } });
    }

    return rs;
  }

  async update(id: string, data: any) {
    if (data.reservation_time && typeof data.reservation_time === 'string') {
      data.reservation_time = new Date(data.reservation_time as string);
    }

    const existingRow = await prisma.reservation.findUnique({ where: { id } });
    if (!existingRow) throw new ApiError(404, 'Reservation not found');
    
    if (data.table_id || data.guest_count || data.reservation_time) {
      const existing = existingRow;
      
      const newTableId = data.table_id || existing.table_id;
      if (newTableId) {
        const targetTable = await prisma.table.findUnique({ where: { id: newTableId } });
        if (!targetTable) throw new ApiError(404, 'Target table not found');

        const newGuestCount = data.guest_count || existing.guest_count;
        if (targetTable.capacity < newGuestCount) {
          throw new ApiError(400, 'Table capacity exceeded');
        }

        const newTime = data.reservation_time || existing.reservation_time;
        const twoHoursBefore = new Date(newTime.getTime() - 2 * 60 * 60 * 1000);
        const twoHoursAfter = new Date(newTime.getTime() + 2 * 60 * 60 * 1000);

        const conflict = await prisma.reservation.findFirst({
          where: {
            id: { not: id },
            table_id: newTableId,
            status: { notIn: ['CANCELLED', 'COMPLETED'] },
            reservation_time: {
              gte: twoHoursBefore,
              lte: twoHoursAfter
            }
          }
        });

        if (conflict) {
          throw new ApiError(400, 'Table is already booked during this time');
        }
      }
    }

    const { table_id, ...updateData } = data;
    const dbUpdate: any = { ...updateData };
    if (table_id) {
      dbUpdate.table = { connect: { id: table_id } };
    }

    if (table_id && existingRow.table_id && table_id !== existingRow.table_id) {
      await prisma.table.update({
        where: { id: existingRow.table_id },
        data: { status: 'AVAILABLE' },
      });
    }

    const rs = await prisma.reservation.update({
      where: { id },
      data: dbUpdate,
      include: { table: true }
    });

    if (rs.table_id) {
      if (rs.status === 'CANCELLED' || rs.status === 'COMPLETED') {
        await prisma.table.update({ where: { id: rs.table_id }, data: { status: 'AVAILABLE' }});
      } else if (rs.status === 'SEATED') {
        await prisma.table.update({ where: { id: rs.table_id }, data: { status: 'SEATED' }});
      } else if (['PENDING', 'CONFIRMED'].includes(rs.status)) {
        await prisma.table.update({ where: { id: rs.table_id }, data: { status: 'RESERVED' }});
      }
    }

    return rs;
  }

  async cancel(id: string) {
    return this.update(id, { status: 'CANCELLED' });
  }

  async delete(id: string) {
    return this.cancel(id);
  }
}
