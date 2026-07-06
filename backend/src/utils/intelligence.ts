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

  const hourCounts: Record<number, number> = {};
  for (const r of todaysReservations) {
    const h = new Date(r.reservation_time).getHours();
    hourCounts[h] = (hourCounts[h] || 0) + 1;
  }
  let peakHour = '19:00';
  let max = 0;
  for (const [h, count] of Object.entries(hourCounts)) {
    if (count > max) {
      max = count;
      peakHour = `${String(h).padStart(2, '0')}:00`;
    }
  }

  return {
    totalBookings: todaysReservations.length,
    vipExpected: vipCount,
    peakHour,
  };
};
