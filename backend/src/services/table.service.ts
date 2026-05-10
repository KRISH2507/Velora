import { TableStatus } from '@prisma/client';
import prisma from '../prisma/client';

export const tableService = {
  async getAllTables() {
    return prisma.table.findMany({
      include: {
        Reservation: true
      }
    });
  },

  async getTableById(id: string) {
    return prisma.table.findUnique({
      where: { id },
      include: {
        Reservation: true
      }
    });
  },

  async createTable(data: any) {
    return prisma.table.create({
      data
    });
  },

  async updateTable(id: string, data: any) {
    return prisma.table.update({
      where: { id },
      data
    });
  },

  async deleteTable(id: string) {
    return prisma.table.delete({
      where: { id }
    });
  },
  
  async updateTableStatus(id: string, status: TableStatus) {
    return prisma.table.update({
      where: { id },
      data: { status }
    });
  }
};