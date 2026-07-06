import prisma from '../prisma/client';
import { OCCUPIED_STATUSES } from '../utils/tableStatus';

export async function getOperationalAlerts() {
  const [tables, reservations] = await Promise.all([
    prisma.table.findMany(),
    prisma.reservation.findMany({
      where: { status: { notIn: ['CANCELLED', 'COMPLETED'] } },
      include: { table: true },
      orderBy: { reservation_time: 'asc' },
    }),
  ]);

  const total = tables.length;
  const occupied = tables.filter((t) =>
    (OCCUPIED_STATUSES as readonly string[]).includes(t.status)
  ).length;
  const reserved = tables.filter((t) => t.status === 'RESERVED').length;
  const inUse = occupied + reserved;
  const occupancyRate = total > 0 ? inUse / total : 0;

  const now = new Date();
  const in30 = new Date(now.getTime() + 30 * 60 * 1000);

  const vipArriving = reservations.filter(
    (r) =>
      r.vip &&
      new Date(r.reservation_time) >= now &&
      new Date(r.reservation_time) <= in30
  );

  const alerts: Array<{
    id: string;
    type: 'vip' | 'occupancy' | 'conflict' | 'info';
    title: string;
    message: string;
  }> = [];

  if (occupancyRate >= 0.8) {
    alerts.push({
      id: 'occupancy-high',
      type: 'occupancy',
      title: 'High Occupancy',
      message: `Floor at ${Math.round(occupancyRate * 100)}% capacity. Consider pacing arrivals and extending turn times.`,
    });
  }

  for (const r of vipArriving) {
    const timeStr = new Date(r.reservation_time).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
    const tableNum = r.table ? `Table ${r.table.tableNumber}` : 'Unassigned';
    alerts.push({
      id: `vip-${r.id}`,
      type: 'vip',
      title: 'VIP Arriving Soon',
      message: `${r.guest_name} (${tableNum}) at ${timeStr}. Prepare VIP service.`,
    });
  }

  const totalTonight = reservations.length;
  let peakCongestion = {
    message: 'Occupancy steady. No major peaks expected.',
  };
  if (totalTonight > 15) {
    peakCongestion = {
      message: `High volume: ${totalTonight} active reservations. Expect kitchen delays.`,
    };
  } else if (totalTonight > 8) {
    peakCongestion = {
      message: `Moderate volume (${totalTonight} reservations). Flow should remain balanced.`,
    };
  }

  let vipArrivals = { message: 'No VIPs arriving in the next 30 minutes.' };
  if (vipArriving.length > 0) {
    const r = vipArriving[0];
    const timeStr = new Date(r.reservation_time).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
    const tableInfo = r.table ? `(T${r.table.tableNumber}) ` : '';
    vipArrivals = {
      message: `${r.guest_name} ${tableInfo}arriving at ${timeStr}. Staff notified.`,
    };
  }

  const seated = reservations.filter((r) => r.status === 'SEATED').length;
  let turnoverRate = {
    message: 'Turnover rate is tracking at standard operational pacing.',
  };
  if (seated > 5) {
    turnoverRate = {
      message: `${seated} tables currently seated. High turnover required in the next 90 minutes.`,
    };
  }

  return {
    alerts,
    stats: { peakCongestion, vipArrivals, turnoverRate },
    occupancy: {
      total,
      occupied,
      reserved,
      available: tables.filter(
        (t) => t.status === 'AVAILABLE' || t.status === 'CLEANING'
      ).length,
      occupancyRate: Math.round(occupancyRate * 100),
    },
  };
}
