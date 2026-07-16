import prisma from '../prisma/client';

export class MenuService {
  async getAvailableItems() {
    return await prisma.menuItem.findMany({
      where: {
        isAvailable: true,
      },
      orderBy: {
        category: 'asc',
      },
    });
  }

  async getAllItems() {
    return await prisma.menuItem.findMany({
      orderBy: {
        category: 'asc',
      },
    });
  }

  async updateAvailability(id: string, isAvailable: boolean) {
    return await prisma.menuItem.update({
      where: { id },
      data: { isAvailable },
    });
  }
}
