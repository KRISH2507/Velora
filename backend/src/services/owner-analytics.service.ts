import prisma from '../prisma/client';
import { OCCUPIED_STATUSES } from '../utils/tableStatus';
import { callGemini, GeminiError } from './ai.service';

const AVG_CHECK = 185;

function startOfDay(d: Date) {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}

function daysAgo(n: number) {
  const d = startOfDay(new Date());
  d.setDate(d.getDate() - n);
  return d;
}

function formatCurrency(n: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);
}

export async function getOwnerOverview() {
  const today = startOfDay(new Date());
  const weekStart = daysAgo(7);
  const prevWeekStart = daysAgo(14);

  const [reservations, tables, reviews, revenueRows, events] = await Promise.all([
    prisma.reservation.findMany({
      where: { reservation_time: { gte: weekStart } },
      include: { table: true },
      orderBy: { reservation_time: 'desc' },
    }),
    prisma.table.findMany(),
    prisma.review.findMany({ orderBy: { created_at: 'desc' }, take: 5 }),
    prisma.dailyRevenue.findMany({
      where: { date: { gte: weekStart } },
      orderBy: { date: 'asc' },
    }),
    prisma.serviceEvent.findMany({ orderBy: { created_at: 'desc' }, take: 5 }),
  ]);

  const todayRes = reservations.filter((r) => r.reservation_time >= today);
  const todayCovers = todayRes
    .filter((r) => !['CANCELLED'].includes(r.status))
    .reduce((s, r) => s + r.guest_count, 0);

  const todayRevenueRow = revenueRows.find(
    (r) => startOfDay(r.date).getTime() === today.getTime()
  );
  const todayRevenue = todayRevenueRow?.revenue ?? todayCovers * AVG_CHECK;

  const lastWeekRevenue = revenueRows
    .filter((r) => r.date < today && r.date >= weekStart)
    .reduce((s, r) => s + r.revenue, 0);
  const prevWeekRevenue = await prisma.dailyRevenue.aggregate({
    where: { date: { gte: prevWeekStart, lt: weekStart } },
    _sum: { revenue: true },
  });
  const revTrend =
    prevWeekRevenue._sum.revenue && prevWeekRevenue._sum.revenue > 0
      ? Math.round(
          ((lastWeekRevenue - (prevWeekRevenue._sum.revenue || 0)) /
            prevWeekRevenue._sum.revenue) *
            100
        )
      : 0;

  const vipGuests = new Set(
    reservations.filter((r) => r.vip).map((r) => r.guest_name.toLowerCase())
  );
  const repeatVip = reservations.filter(
    (r) =>
      r.vip &&
      reservations.filter(
        (x) =>
          x.guest_name.toLowerCase() === r.guest_name.toLowerCase() &&
          x.status === 'COMPLETED'
      ).length >= 1
  ).length;
  const vipRetention =
    vipGuests.size > 0 ? Math.round((repeatVip / vipGuests.size) * 100) : 0;

  const inUse = tables.filter(
    (t) =>
      t.status === 'RESERVED' ||
      (OCCUPIED_STATUSES as readonly string[]).includes(t.status)
  ).length;
  const occupancyPct = tables.length ? Math.round((inUse / tables.length) * 100) : 0;

  const kpis = [
    {
      label: "Today's Revenue",
      value: formatCurrency(todayRevenue),
      trend: `${revTrend >= 0 ? '+' : ''}${revTrend}%`,
      action:
        revTrend < 0
          ? 'Review pacing and premium upsells for tonight.'
          : 'Revenue on track — maintain VIP table allocation.',
    },
    {
      label: 'Avg Spend/Head',
      value: formatCurrency(AVG_CHECK),
      trend: 'Stable',
      action: 'Push tasting menu on tables seated before 7 PM.',
    },
    {
      label: 'VIP Retention',
      value: `${vipRetention}%`,
      trend: vipRetention >= 70 ? 'Strong' : 'At risk',
      action:
        vipRetention < 70
          ? 'Assign dedicated host for returning VIP names this week.'
          : 'Continue personalized pre-arrival notes for VIPs.',
    },
    {
      label: 'Floor Occupancy',
      value: `${occupancyPct}%`,
      trend: `${inUse}/${tables.length} tables`,
      action:
        occupancyPct > 85
          ? 'Open terrace overflow and extend bar seating.'
          : 'Window zone has capacity — promote to walk-ins.',
    },
  ];

  const chartData =
    revenueRows.length > 0
      ? revenueRows.slice(-7).map((r) => ({
          label: r.date.toLocaleDateString('en-US', { weekday: 'short' }),
          value: r.revenue,
        }))
      : Array.from({ length: 7 }, (_, i) => {
          const d = new Date(today);
          d.setDate(d.getDate() - (6 - i));
          const dayRes = reservations.filter(
            (r) => startOfDay(r.reservation_time).getTime() === startOfDay(d).getTime()
          );
          const covers = dayRes
            .filter((r) => r.status !== 'CANCELLED')
            .reduce((s, r) => s + r.guest_count, 0);
          return {
            label: d.toLocaleDateString('en-US', { weekday: 'short' }),
            value: covers * AVG_CHECK,
          };
        });

  const maxChart = Math.max(...chartData.map((c) => c.value), 1);

  const activities: Array<{
    id: string;
    time: string;
    text: string;
    status: string;
  }> = [];

  for (const r of todayRes.slice(0, 3)) {
    activities.push({
      id: `res-${r.id}`,
      time: formatRelative(r.reservation_time),
      text: `${r.vip ? 'VIP ' : ''}Reservation: ${r.guest_name} · T${r.table?.tableNumber ?? '—'} (${r.guest_count})`,
      status: r.vip ? 'action' : 'info',
    });
  }
  for (const rev of reviews.slice(0, 2)) {
    activities.push({
      id: `rev-${rev.id}`,
      time: formatRelative(rev.created_at),
      text: `${rev.rating}★ review from ${rev.guest_name} — ${rev.platform}`,
      status: rev.rating < 4 ? 'alert' : 'success',
    });
  }
  for (const ev of events.slice(0, 2)) {
    activities.push({
      id: `ev-${ev.id}`,
      time: formatRelative(ev.created_at),
      text: ev.message,
      status: ev.type === 'ALERT' ? 'alert' : 'info',
    });
  }

  const opsStatus =
    occupancyPct > 90 ? 'High Load' : occupancyPct > 75 ? 'Busy' : 'Operations Normal';

  return { kpis, chartData, maxChart, activities, opsStatus };
}

export async function getOwnerSatisfaction() {
  const monthAgo = daysAgo(30);
  const twoMonthsAgo = daysAgo(60);

  const [reviews, reservations] = await Promise.all([
    prisma.review.findMany({ 
      orderBy: { created_at: 'desc' },
      include: {
        reservation: {
          select: {
            id: true,
            guest_name: true,
            reservation_time: true,
          },
        },
      },
    }),
    prisma.reservation.findMany({
      where: { reservation_time: { gte: twoMonthsAgo } },
    }),
  ]);

  const recentReviews = reviews.filter((r) => r.created_at >= monthAgo);
  const prevReviews = reviews.filter(
    (r) => r.created_at >= twoMonthsAgo && r.created_at < monthAgo
  );

  const avgRating =
    reviews.length > 0
      ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length
      : 0;
  const prevAvg =
    prevReviews.length > 0
      ? prevReviews.reduce((s, r) => s + r.rating, 0) / prevReviews.length
      : avgRating;
  const ratingDelta = +(avgRating - prevAvg).toFixed(2);

  const guestCounts: Record<string, number> = {};
  for (const r of reservations.filter((x) => x.status === 'COMPLETED')) {
    const k = r.guest_name.toLowerCase();
    guestCounts[k] = (guestCounts[k] || 0) + 1;
  }
  const uniqueGuests = Object.keys(guestCounts).length;
  const repeatGuests = Object.values(guestCounts).filter((c) => c >= 2).length;
  const repeatRate = uniqueGuests
    ? Math.round((repeatGuests / uniqueGuests) * 100)
    : 0;

  const promoters = reviews.filter((r) => r.rating >= 4).length;
  const detractors = reviews.filter((r) => r.rating <= 2).length;
  const nps =
    reviews.length > 0
      ? Math.round(((promoters - detractors) / reviews.length) * 100)
      : 0;

  const categories: Record<string, number> = {};
  for (const r of reviews.filter((x) => x.rating <= 3 && x.category)) {
    categories[r.category!] = (categories[r.category!] || 0) + 1;
  }
  const complaintCategories = Object.entries(categories)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);

  const sentimentScores = computeSentimentScores(reviews);

  return {
    stats: {
      averageRating: avgRating.toFixed(2),
      ratingDelta,
      totalReviews: reviews.length,
      reviewsThisMonth: recentReviews.length,
      repeatGuestRate: repeatRate,
      nps,
    },
    reviews: reviews.slice(0, 10).map((r) => ({
      id: r.id,
      guest: r.guest_name,
      rating: r.rating,
      date: r.created_at.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      text: r.comment,
      platform: r.platform,
      response: r.responded,
      category: r.category,
      reservationId: r.reservationId,
      reservationDate: r.reservation?.reservation_time
        ? r.reservation.reservation_time.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
          })
        : null,
    })),
    sentimentScores,
    complaintCategories,
    actions: {
      averageRating:
        ratingDelta < 0
          ? 'Audit last 5 sub-4★ reviews and assign manager callbacks within 24h.'
          : 'Maintain sommelier table touches for 5★ consistency.',
      repeatGuestRate:
        repeatRate < 40
          ? 'Target guests with 2+ visits for a loyalty amuse-bouche.'
          : 'Repeat rate strong — expand VIP pre-order program.',
    },
  };
}

export async function getOwnerAnalytics(range = '1M') {
  const days = range === '1W' ? 7 : range === '3M' ? 90 : range === '1Y' ? 365 : 30;
  const since = daysAgo(days);

  const [revenueRows, reservations, tables] = await Promise.all([
    prisma.dailyRevenue.findMany({
      where: { date: { gte: since } },
      orderBy: { date: 'asc' },
    }),
    prisma.reservation.findMany({
      where: { reservation_time: { gte: since } },
      include: { table: true },
    }),
    prisma.table.findMany(),
  ]);

  const totalRevenue = revenueRows.reduce((s, r) => s + r.revenue, 0);
  const prevSince = daysAgo(days * 2);
  const prevRevenue = await prisma.dailyRevenue.aggregate({
    where: { date: { gte: prevSince, lt: since } },
    _sum: { revenue: true },
  });
  const prevTotal = prevRevenue._sum.revenue || 0;
  const growthPct =
    prevTotal > 0 ? Math.round(((totalRevenue - prevTotal) / prevTotal) * 100) : 0;

  const monthlyChart =
    revenueRows.length > 0
      ? revenueRows.map((r) => ({
          label: r.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
          value: r.revenue,
        }))
      : buildRevenueFromReservations(reservations);

  const maxChart = Math.max(...monthlyChart.map((m) => m.value), 1);

  const heatmap = buildOccupancyHeatmap(reservations);

  const activeRes = reservations.filter((r) => !['CANCELLED'].includes(r.status));
  const previousActiveRes = await prisma.reservation.count({
    where: {
      reservation_time: { gte: prevSince, lt: since },
      status: { notIn: ['CANCELLED'] },
    },
  });
  const growthResPct =
    previousActiveRes > 0
      ? Math.round(((activeRes.length - previousActiveRes) / previousActiveRes) * 100)
      : null;

  const vipCount = activeRes.filter((r) => r.vip).length;
  const vipPct = activeRes.length
    ? Math.round((vipCount / activeRes.length) * 100)
    : 0;

  return {
    totalRevenue: formatCurrency(totalRevenue || activeRes.length * AVG_CHECK),
    growthPct,
    monthlyChart,
    maxChart,
    heatmap,
    reservationGrowth: growthResPct,
    vipMixPct: vipPct,
    occupancyTrend: tables.length
      ? Math.round(
          (tables.filter((t) => t.status !== 'AVAILABLE').length / tables.length) * 100
        )
      : 0,
    actions: {
      revenue:
        growthPct < 0
          ? 'Revenue dipped — run a Thu VIP prix fixe to fill shoulder nights.'
          : 'Upsell wine pairings on tables seated before 7 PM.',
      occupancy:
        'Promote window seating during 6–7 PM low-heat slots visible in heatmap.',
      reservations:
        growthResPct != null && growthResPct > 10
          ? 'Booking surge — add one server to Fri/Sat floor.'
          : 'Soft bookings — release held tables 2h before service.',
    },
  };
}

function computeSentimentScores(
  reviews: {
    sentiment: string | null;
    sentimentTheme: string | null;
    sentimentConfidence: number | null;
  }[]
) {
  const classified = reviews.filter((r) => r.sentiment && r.sentimentTheme);
  const buckets = new Map<string, number[]>();

  for (const r of classified) {
    const base =
      r.sentiment === 'positive' ? 100 : r.sentiment === 'neutral' ? 55 : 15;
    const weight = r.sentimentConfidence ?? 0.7;
    const score = Math.round(base * weight + 50 * (1 - weight));
    const theme = r.sentimentTheme!;
    if (!buckets.has(theme)) buckets.set(theme, []);
    buckets.get(theme)!.push(score);
  }

  return Array.from(buckets.entries())
    .map(([label, scores]) => ({
      label,
      score: Math.round(scores.reduce((sum, s) => sum + s, 0) / scores.length),
    }))
    .sort((a, b) => b.score - a.score);
}

const INSIGHT_SYSTEM_PROMPT = `Summarize actionable patterns from these real guest reviews in 2-3 sentences. Only reference themes that actually appear in the provided reviews. If reviews are too few or too generic to find a real pattern, say so plainly instead of inventing one. Return JSON only: { "summary": "<your summary>" }`;

export async function getGroundedInsight() {
  const reviews = await prisma.review.findMany({
    orderBy: { created_at: 'desc' },
    take: 50,
  });

  if (reviews.length === 0) {
    return {
      summary: 'Insight unavailable — no reviews yet.',
      basedOnReviewCount: 0,
      generatedAt: new Date().toISOString(),
    };
  }

  const selected = [...reviews]
    .sort((a, b) => {
      const aPriority = a.rating <= 3 || a.sentiment === 'negative' ? 0 : 1;
      const bPriority = b.rating <= 3 || b.sentiment === 'negative' ? 0 : 1;
      if (aPriority !== bPriority) return aPriority - bPriority;
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    })
    .slice(0, 8);

  const userPrompt = selected
    .map(
      (r) =>
        `- ${r.rating}★ (${r.sentiment ?? 'unclassified'}${r.sentimentTheme ? `, theme: ${r.sentimentTheme}` : ''}): "${r.comment}"`
    )
    .join('\n');

  try {
    const raw = (await callGemini(INSIGHT_SYSTEM_PROMPT, userPrompt)) as {
      summary?: string;
    };
    const summary =
      typeof raw?.summary === 'string' && raw.summary.trim()
        ? raw.summary.trim()
        : 'Insight unavailable — unable to generate summary at this time.';

    return {
      summary,
      basedOnReviewCount: selected.length,
      generatedAt: new Date().toISOString(),
    };
  } catch (err) {
    if (err instanceof GeminiError) {
      return {
        summary: 'Insight unavailable — unable to generate summary at this time.',
        basedOnReviewCount: selected.length,
        generatedAt: new Date().toISOString(),
      };
    }
    throw err;
  }
}

function buildOccupancyHeatmap(
  reservations: { reservation_time: Date; status: string; guest_count: number }[]
) {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const hours = [17, 18, 19, 20, 21, 22];
  const grid: { day: string; hour: number; intensity: number; pct: number }[] = [];

  for (let di = 0; di < 7; di++) {
    for (const hour of hours) {
      const count = reservations.filter((r) => {
        if (['CANCELLED'].includes(r.status)) return false;
        const d = new Date(r.reservation_time);
        return reservationWeekdayIndex(d) === di && d.getHours() === hour;
      }).length;
      const intensity = Math.min(count / 8, 1);
      grid.push({
        day: days[di],
        hour,
        intensity,
        pct: Math.round(intensity * 100),
      });
    }
  }
  return grid;
}

/** Map JS getDay() (Sun=0..Sat=6) to heatmap row index (Mon=0..Sun=6). */
function reservationWeekdayIndex(date: Date): number {
  const jsDay = date.getDay();
  return jsDay === 0 ? 6 : jsDay - 1;
}

function buildRevenueFromReservations(
  reservations: { reservation_time: Date; guest_count: number; status: string }[]
) {
  const byDay: Record<string, number> = {};
  for (const r of reservations) {
    if (r.status === 'CANCELLED') continue;
    const key = startOfDay(r.reservation_time).toISOString();
    byDay[key] = (byDay[key] || 0) + r.guest_count * AVG_CHECK;
  }
  return Object.entries(byDay)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([k, value]) => ({
      label: new Date(k).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      value,
    }));
}

function formatRelative(d: Date) {
  const diff = Date.now() - new Date(d).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins} mins ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} hour${hrs > 1 ? 's' : ''} ago`;
  return `${Math.floor(hrs / 24)} days ago`;
}
