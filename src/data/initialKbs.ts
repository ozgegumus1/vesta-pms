import type { KbsPendingEntry, KbsReportedEntry, Room } from '../types';

/** Dolu odalardaki misafirlerden KBS bekleyen listesini oluşturur */
export function createInitialKbsPending(rooms: Room[]): KbsPendingEntry[] {
  return rooms
    .filter((r) => r.status === 'Occupied' && r.currentGuest)
    .map((r) => ({
      roomId: r.id,
      roomNumber: r.number,
      guest: r.currentGuest!,
    }));
}

/** Örnek geçmiş KBS bildirim kayıtları */
export function createInitialKbsReported(): KbsReportedEntry[] {
  return [
    {
      roomId: 'room-301',
      roomNumber: '301',
      guest: {
        name: 'Burak',
        surname: 'Çelik',
        passport: 'TR918273645',
        checkInDate: '2026-06-01',
        checkOutDate: '2026-06-04',
        dailyRate: 2100,
      },
      confirmationCode: 'KBS-847291',
      reportedAt: '2026-06-01T14:32:00',
    },
    {
      roomId: 'room-205',
      roomNumber: '205',
      guest: {
        name: 'Ayşe',
        surname: 'Şahin',
        passport: 'TR564738291',
        checkInDate: '2026-06-03',
        checkOutDate: '2026-06-05',
        dailyRate: 1850,
      },
      confirmationCode: 'KBS-392847',
      reportedAt: '2026-06-03T09:15:00',
    },
  ];
}

/** Rastgele KBS onay kodu üretir */
export function generateKbsConfirmationCode(): string {
  const num = Math.floor(100000 + Math.random() * 900000);
  return `KBS-${num}`;
}
