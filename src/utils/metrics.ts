import type { AppMetrics, Room } from '../types';

export function getTodayString(): string {
  return new Date().toISOString().split('T')[0];
}

export function addDaysToDate(isoDate: string, days: number): string {
  const d = new Date(isoDate + 'T12:00:00');
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
}

export function calculateNights(checkIn: string, checkOut: string): number {
  const start = new Date(checkIn + 'T12:00:00');
  const end = new Date(checkOut + 'T12:00:00');
  const diff = end.getTime() - start.getTime();
  return Math.max(1, Math.round(diff / (1000 * 60 * 60 * 24)));
}

export function calculateTotalBill(
  dailyRate: number,
  checkIn: string,
  checkOut: string,
): number {
  return dailyRate * calculateNights(checkIn, checkOut);
}

export function computeMetrics(rooms: Room[]): AppMetrics {
  const today = getTodayString();
  const occupied = rooms.filter((r) => r.status === 'Occupied');
  const dirty = rooms.filter((r) => r.status === 'Dirty');
  const available = rooms.filter((r) => r.status === 'Available');
  const maintenance = rooms.filter((r) => r.status === 'Maintenance');

  const todaysCheckIns = occupied.filter(
    (r) => r.currentGuest?.checkInDate === today,
  ).length;

  const expectedRevenue = occupied.reduce(
    (sum, r) => sum + (r.currentGuest?.dailyRate ?? 0),
    0,
  );

  const occupancyRate =
    rooms.length > 0
      ? Math.round((occupied.length / rooms.length) * 100)
      : 0;

  return {
    occupancyRate,
    todaysCheckIns,
    expectedRevenue,
    dirtyRooms: dirty.length,
    occupiedCount: occupied.length,
    availableCount: available.length,
    maintenanceCount: maintenance.length,
  };
}

export function occupancyByType(rooms: Room[]): { type: string; occupied: number; total: number }[] {
  const map = new Map<string, { occupied: number; total: number }>();

  for (const room of rooms) {
    const entry = map.get(room.type) ?? { occupied: 0, total: 0 };
    entry.total += 1;
    if (room.status === 'Occupied') entry.occupied += 1;
    map.set(room.type, entry);
  }

  return Array.from(map.entries()).map(([type, data]) => ({
    type,
    ...data,
  }));
}

/** Aylık gelir trendi (bin ₺) */
export const MONTHLY_REVENUE_TREND = [
  { month: 'Oca', revenue: 42 },
  { month: 'Şub', revenue: 38 },
  { month: 'Mar', revenue: 55 },
  { month: 'Nis', revenue: 48 },
  { month: 'May', revenue: 62 },
  { month: 'Haz', revenue: 71 },
];
