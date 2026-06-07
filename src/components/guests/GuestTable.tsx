import { useMemo, useState } from 'react';
import { Search, Users } from 'lucide-react';
import type { Room } from '../../types';
import { ROOM_TYPE_LABELS, formatCurrency, GLASS_CARD } from '../../utils/labels';
import { calculateTotalBill } from '../../utils/metrics';

interface GuestTableProps {
  rooms: Room[];
}

export function GuestTable({ rooms }: GuestTableProps) {
  const [search, setSearch] = useState('');

  const guests = useMemo(() => {
    return rooms
      .filter((r) => r.status === 'Occupied' && r.currentGuest)
      .map((r) => ({
        roomNumber: r.number,
        roomType: r.type,
        guest: r.currentGuest!,
        totalBill: calculateTotalBill(
          r.currentGuest!.dailyRate,
          r.currentGuest!.checkInDate,
          r.currentGuest!.checkOutDate,
        ),
      }));
  }, [rooms]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return guests;
    return guests.filter(({ guest }) => {
      const fullName = `${guest.name} ${guest.surname}`.toLowerCase();
      return fullName.includes(q) || guest.passport.toLowerCase().includes(q);
    });
  }, [guests, search]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-100">
          Misafir Listesi
        </h2>
        <p className="mt-1 text-sm text-zinc-400">
          Şu an tesiste {guests.length} aktif misafir bulunuyor
        </p>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Ad veya pasaport numarasına göre ara..."
          className="w-full rounded-xl border border-zinc-700/50 bg-zinc-800/50 py-2.5 pl-10 pr-4 text-sm text-zinc-100 outline-none backdrop-blur-md transition-all placeholder:text-zinc-600 focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/20"
        />
      </div>

      <div className={`${GLASS_CARD} overflow-hidden`}>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-700/30 bg-zinc-800/30">
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Oda
                </th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Misafir
                </th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Kimlik / Pasaport
                </th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Giriş
                </th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Çıkış
                </th>
                <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Toplam Fatura
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-700/20">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-16 text-center">
                    <Users className="mx-auto mb-3 h-8 w-8 text-zinc-600" />
                    <p className="text-sm text-zinc-500">
                      {search ? 'Aramanızla eşleşen misafir bulunamadı' : 'Aktif misafir yok'}
                    </p>
                  </td>
                </tr>
              ) : (
                filtered.map(({ roomNumber, roomType, guest, totalBill }) => (
                  <tr
                    key={roomNumber + guest.passport}
                    className="transition-colors hover:bg-zinc-700/20"
                  >
                    <td className="px-6 py-4">
                      <span className="font-semibold text-zinc-100">{roomNumber}</span>
                      <span className="ml-2 text-xs text-zinc-500">
                        {ROOM_TYPE_LABELS[roomType]}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-medium text-zinc-200">
                      {guest.name} {guest.surname}
                    </td>
                    <td className="px-6 py-4 font-mono text-xs text-zinc-400">
                      {guest.passport}
                    </td>
                    <td className="px-6 py-4 text-zinc-400">{guest.checkInDate}</td>
                    <td className="px-6 py-4 text-zinc-400">{guest.checkOutDate}</td>
                    <td className="px-6 py-4 text-right font-semibold text-indigo-400">
                      {formatCurrency(totalBill)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {filtered.length > 0 && (
          <div className="border-t border-zinc-700/30 px-6 py-3 text-xs text-zinc-500">
            {guests.length} misafirden {filtered.length} tanesi gösteriliyor
          </div>
        )}
      </div>
    </div>
  );
}
