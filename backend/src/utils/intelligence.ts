import prisma from '../prisma/client';

export const getOccupancyIntelligence = async () => {
  const today = new Date();
  today.setHours(0,0,0,0);
  const tmrw = new Date(today);
  tmrw.setDate(today.getDate() + 1);

  const todaysReservations = await prisma.reservation.findMany({
    where: {
      reservation_time: { gte: today, lt: tmrw }
    }
  });

  const vipCount = todaysReservations.filter(r => r.vip).length;
  return {
    totalBookings: todaysReservations.length,
    vipExpected: vipCount,
    peakHour: "19:00" // Mocked computed peak
  };
};
