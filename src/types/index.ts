/** Oda durumu yaşam döngüsü: Boş → Dolu → Kirli → Boş */
export type RoomStatus = 'Available' | 'Occupied' | 'Dirty' | 'Maintenance';

export type RoomType = 'Single' | 'Double' | 'Suite' | 'King Suite';

export interface Guest {
  name: string;
  surname: string;
  passport: string;
  checkInDate: string;
  checkOutDate: string;
  dailyRate: number;
}

export interface Room {
  id: string;
  number: string;
  floor: number;
  type: RoomType;
  status: RoomStatus;
  currentGuest: Guest | null;
}

export type ViewId = 'dashboard' | 'reception' | 'guests' | 'kbs';

export interface CheckInFormData {
  name: string;
  surname: string;
  passport: string;
  nights: number;
  dailyRate: number;
}

export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning';
}

export interface AppMetrics {
  occupancyRate: number;
  todaysCheckIns: number;
  expectedRevenue: number;
  dirtyRooms: number;
  occupiedCount: number;
  availableCount: number;
  maintenanceCount: number;
}

/** KBS bildirimi bekleyen misafir kaydı */
export interface KbsPendingEntry {
  roomId: string;
  roomNumber: string;
  guest: Guest;
}

/** KBS'ye başarıyla bildirilmiş geçmiş kayıt */
export interface KbsReportedEntry {
  roomId: string;
  roomNumber: string;
  guest: Guest;
  confirmationCode: string;
  reportedAt: string;
}
