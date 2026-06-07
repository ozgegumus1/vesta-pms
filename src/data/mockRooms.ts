import type { Room, RoomStatus, RoomType } from '../types';

/** Kat başına 5 oda, 4 kat (101–105, 201–205, …) */
const FLOOR_CONFIG: { floor: number; types: RoomType[] }[] = [
  { floor: 1, types: ['Single', 'Single', 'Double', 'Double', 'Suite'] },
  { floor: 2, types: ['Single', 'Double', 'Double', 'Suite', 'King Suite'] },
  { floor: 3, types: ['Double', 'Double', 'Suite', 'Suite', 'King Suite'] },
  { floor: 4, types: ['Single', 'Double', 'Suite', 'King Suite', 'King Suite'] },
];

const today = new Date();
const formatDate = (d: Date) => d.toISOString().split('T')[0];

const addDays = (base: Date, days: number) => {
  const d = new Date(base);
  d.setDate(d.getDate() + days);
  return d;
};

/** Gerçekçi Türk misafir profilleri */
const SEEDED_GUESTS = [
  {
    roomIndex: 1,
    name: 'Ahmet',
    surname: 'Yılmaz',
    passport: 'TR482910384',
    checkInOffset: 0,
    nights: 3,
    dailyRate: 1890,
  },
  {
    roomIndex: 4,
    name: 'Elif',
    surname: 'Demir',
    passport: 'TR772104562',
    checkInOffset: -1,
    nights: 5,
    dailyRate: 3200,
  },
  {
    roomIndex: 7,
    name: 'Mehmet',
    surname: 'Kaya',
    passport: 'TR339201847',
    checkInOffset: 0,
    nights: 2,
    dailyRate: 1450,
  },
  {
    roomIndex: 10,
    name: 'Zeynep',
    surname: 'Arslan',
    passport: 'TR882104491',
    checkInOffset: -2,
    nights: 4,
    dailyRate: 2750,
  },
  {
    roomIndex: 13,
    name: 'Can',
    surname: 'Öztürk',
    passport: 'TR441209934',
    checkInOffset: -1,
    nights: 6,
    dailyRate: 4100,
  },
  {
    roomIndex: 16,
    name: 'Selin',
    surname: 'Aydın',
    passport: 'TR552103378',
    checkInOffset: 0,
    nights: 1,
    dailyRate: 5200,
  },
];

const STATIC_STATUSES: Record<number, RoomStatus> = {
  0: 'Available',
  2: 'Dirty',
  5: 'Available',
  6: 'Maintenance',
  8: 'Dirty',
  9: 'Available',
  11: 'Available',
  12: 'Dirty',
  14: 'Available',
  15: 'Maintenance',
  17: 'Available',
  18: 'Dirty',
  19: 'Available',
};

/** 20 odalık başlangıç veri seti */
export function createInitialRooms(): Room[] {
  const rooms: Room[] = [];
  let globalIndex = 0;

  for (const { floor, types } of FLOOR_CONFIG) {
    types.forEach((type, i) => {
      const number = `${floor}${String(i + 1).padStart(2, '0')}`;
      const seeded = SEEDED_GUESTS.find((g) => g.roomIndex === globalIndex);

      if (seeded) {
        const checkIn = addDays(today, seeded.checkInOffset);
        const checkOut = addDays(checkIn, seeded.nights);
        rooms.push({
          id: `room-${number}`,
          number,
          floor,
          type,
          status: 'Occupied',
          currentGuest: {
            name: seeded.name,
            surname: seeded.surname,
            passport: seeded.passport,
            checkInDate: formatDate(checkIn),
            checkOutDate: formatDate(checkOut),
            dailyRate: seeded.dailyRate,
          },
        });
      } else {
        rooms.push({
          id: `room-${number}`,
          number,
          floor,
          type,
          status: STATIC_STATUSES[globalIndex] ?? 'Available',
          currentGuest: null,
        });
      }

      globalIndex++;
    });
  }

  return rooms;
}
