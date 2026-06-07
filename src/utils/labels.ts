import type { RoomStatus, RoomType } from '../types';

/** Türkçe oda durumu etiketleri */
export const STATUS_LABELS: Record<RoomStatus, string> = {
  Available: 'Boş',
  Occupied: 'Dolu',
  Dirty: 'Kirli',
  Maintenance: 'Arızalı-Bakımda',
};

/** Türkçe oda tipi etiketleri */
export const ROOM_TYPE_LABELS: Record<RoomType, string> = {
  Single: 'Tek Kişilik',
  Double: 'Çift Kişilik',
  Suite: 'Süit',
  'King Suite': 'Kral Süiti',
};

/** Paylaşılan glassmorphism kart sınıfı */
export const GLASS_CARD =
  'rounded-2xl border border-zinc-700/50 bg-zinc-800/50 backdrop-blur-md';

/** Para birimi formatı (₺) */
export function formatCurrency(amount: number): string {
  return `₺${amount.toLocaleString('tr-TR')}`;
}
