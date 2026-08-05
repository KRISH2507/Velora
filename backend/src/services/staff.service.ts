import prisma from '../prisma/client';
import { ShiftStatus } from '@prisma/client';
import { ApiError } from '../utils/apiResponse';

export async function getAllStaff() {
  const staff = await prisma.staff.findMany({
    include: {
      Shift: {
        where: {
          start_time: { gte: startOfWeek() },
        },
        orderBy: { start_time: 'asc' },
      },
    },
    orderBy: { name: 'asc' },
  });

  return staff.map((s) => ({
    ...s,
    hoursThisWeek: computeHours(s.Shift),
    currentShift: s.Shift.find((sh) => sh.status === 'WORKING' || sh.status === 'CHECKED_IN'),
    statusLabel: deriveStatus(s),
  }));
}

export async function getStaffLaborSummary() {
  const staff = await getAllStaff();
  const activeShifts = await prisma.shift.findMany({
    where: { start_time: { gte: startOfWeek() } },
    include: { staff: true },
  });

  const weeklyPayroll = activeShifts.reduce((sum, sh) => {
    const hours =
      (new Date(sh.end_time).getTime() - new Date(sh.start_time).getTime()) /
      3600000;
    return sum + hours * (sh.staff.hourlyRate || 25);
  }, 0);

  const completed = activeShifts.filter((s) => s.status === 'COMPLETED').length;
  const scheduled = activeShifts.length;
  const completionRate =
    scheduled > 0 ? Math.round((completed / scheduled) * 1000) / 10 : 100;

  const weekStart = startOfWeek();
  const weeklyRevenue = await prisma.dailyRevenue.aggregate({
    where: { date: { gte: weekStart } },
    _sum: { revenue: true },
  });
  const revenueTotal = weeklyRevenue._sum.revenue || 0;
  const laborToRevenueRatio =
    revenueTotal > 0
      ? Math.round((weeklyPayroll / revenueTotal) * 1000) / 10
      : 0;

  return {
    weeklyPayroll,
    shiftCompletionRate: completionRate,
    laborToRevenueRatio,
    staff,
    action:
      completionRate < 95
        ? 'Shift completion below target — review tardiness on Fri/Sat closes.'
        : weeklyPayroll > 28000
          ? 'Payroll trending high — align labor to reservation forecast.'
          : 'Labor metrics optimal for current volume.',
  };
}

export async function createShift(data: {
  staff_id: string;
  start_time: string;
  end_time: string;
  section?: string;
  status?: ShiftStatus;
}) {
  const staff = await prisma.staff.findUnique({ where: { id: data.staff_id } });
  if (!staff) throw new ApiError(404, 'Staff member not found');

  return prisma.shift.create({
    data: {
      staff_id: data.staff_id,
      start_time: new Date(data.start_time),
      end_time: new Date(data.end_time),
      section: data.section,
      status: data.status || 'SCHEDULED',
    },
    include: { staff: true },
  });
}

export async function updateShiftStatus(id: string, status: ShiftStatus) {
  return prisma.shift.update({
    where: { id },
    data: { status },
    include: { staff: true },
  });
}

export async function checkInShift(shiftId: string) {
  return updateShiftStatus(shiftId, 'CHECKED_IN');
}

function startOfWeek() {
  const d = new Date();
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  const monday = new Date(d.setDate(diff));
  monday.setHours(0, 0, 0, 0);
  return monday;
}

function computeHours(shifts: { start_time: Date; end_time: Date }[]) {
  return Math.round(
    shifts.reduce((sum, sh) => {
      return (
        sum +
        (new Date(sh.end_time).getTime() - new Date(sh.start_time).getTime()) / 3600000
      );
    }, 0)
  );
}

function deriveStatus(s: {
  active: boolean;
  Shift: { status: ShiftStatus }[];
}) {
  if (!s.active) return 'Off';
  if (s.Shift.some((sh) => sh.status === 'WORKING' || sh.status === 'CHECKED_IN')) return 'On Shift';
  if (s.Shift.some((sh) => sh.status === 'ON_BREAK')) return 'On Break';
  if (s.Shift.some((sh) => sh.status === 'LATE')) return 'Late';
  if (s.Shift.some((sh) => sh.status === 'SCHEDULED')) return 'Scheduled';
  return 'Off';
}
