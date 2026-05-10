import prisma from '../prisma/client';
import { TableStatus, ServiceEventType } from '@prisma/client';

export const getLiveServiceState = async () => {
  const tables = await prisma.table.findMany({
    include: {
      Reservation: {
        where: {
          status: {
            in: ['SEATED', 'CONFIRMED']
          }
        },
        take: 1
      }
    }
  });

  return tables.map(table => {
    const activeReservation = table.Reservation[0];
    return {
      ...table,
      activeReservation,
      isVip: activeReservation?.vip || false
    };
  });
};

export const updateTableDiningStatus = async (tableId: string, status: TableStatus) => {
  const table = await prisma.table.update({
    where: { id: tableId },
    data: { status }
  });

  // Create timeline event
  await prisma.serviceEvent.create({
    data: {
      table_id: tableId,
      type: 'STATUS_CHANGE',
      message: `Table ${table.tableNumber} status updated to ${status.replace('_', ' ')}`
    }
  });

  // Example of delay detection (mock simple paced logic)
  if (status === 'DELAYED_SERVICE') {
    await prisma.serviceEvent.create({
      data: {
        table_id: tableId,
        type: 'ALERT',
        message: `Table ${table.tableNumber} is experiencing delayed service`
      }
    });
  }

  return table;
};

export const getRecentServiceEvents = async () => {
  return await prisma.serviceEvent.findMany({
    orderBy: { created_at: 'desc' },
    take: 50,
    include: {
      table: {
        select: {
          tableNumber: true
        }
      }
    }
  });
};
