import { useCallback, useEffect, useMemo, useState } from 'react';
import type {
  CheckInFormData,
  KbsPendingEntry,
  KbsReportedEntry,
  Room,
  Toast,
  ViewId,
} from './types';
import { createInitialRooms } from './data/mockRooms';
import {
  createInitialKbsPending,
  createInitialKbsReported,
  generateKbsConfirmationCode,
} from './data/initialKbs';
import { addDaysToDate, computeMetrics, getTodayString } from './utils/metrics';
import { Sidebar } from './components/layout/Sidebar';
import { Dashboard } from './components/dashboard/Dashboard';
import { RoomGrid } from './components/reception/RoomGrid';
import { GuestTable } from './components/guests/GuestTable';
import { KbsModule } from './components/kbs/KbsModule';
import { ToastContainer } from './components/ui/Toast';

/**
 * Vesta PMS — merkezi global state.
 * Oda, KBS ve metrik verileri tek kaynaktan yönetilir.
 */
export default function App() {
  const [activeView, setActiveView] = useState<ViewId>('dashboard');
  const [rooms, setRooms] = useState<Room[]>(() => createInitialRooms());
  const [kbsPending, setKbsPending] = useState<KbsPendingEntry[]>(() =>
    createInitialKbsPending(createInitialRooms()),
  );
  const [kbsReported, setKbsReported] = useState<KbsReportedEntry[]>(
    createInitialKbsReported,
  );
  const [toasts, setToasts] = useState<Toast[]>([]);

  const metrics = useMemo(() => computeMetrics(rooms), [rooms]);

  const addToast = useCallback((message: string, type: Toast['type'] = 'success') => {
    const id = crypto.randomUUID();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  /** Hızlı check-in: Boş → Dolu + KBS bekleyen listesine ekle */
  const handleCheckIn = useCallback(
    (roomId: string, data: CheckInFormData) => {
      const today = getTodayString();
      const checkOut = addDaysToDate(today, data.nights);

      const guest = {
        name: data.name.trim(),
        surname: data.surname.trim(),
        passport: data.passport.trim().toUpperCase(),
        checkInDate: today,
        checkOutDate: checkOut,
        dailyRate: data.dailyRate,
      };

      setRooms((prev) =>
        prev.map((room) =>
          room.id === roomId
            ? { ...room, status: 'Occupied' as const, currentGuest: guest }
            : room,
        ),
      );

      setKbsPending((prev) => {
        const filtered = prev.filter((e) => e.roomId !== roomId);
        const room = rooms.find((r) => r.id === roomId);
        return [
          ...filtered,
          { roomId, roomNumber: room?.number ?? '', guest },
        ];
      });

      const room = rooms.find((r) => r.id === roomId);
      addToast(
        `${data.name} ${data.surname}, Oda ${room?.number ?? ''} için check-in yapıldı`,
        'success',
      );
    },
    [rooms, addToast],
  );

  /** Check-out: Dolu → Kirli, KBS bekleyen listesinden çıkar */
  const handleCheckOut = useCallback(
    (roomId: string) => {
      const room = rooms.find((r) => r.id === roomId);
      const guestName = room?.currentGuest
        ? `${room.currentGuest.name} ${room.currentGuest.surname}`
        : 'Misafir';

      setRooms((prev) =>
        prev.map((r) =>
          r.id === roomId
            ? { ...r, status: 'Dirty' as const, currentGuest: null }
            : r,
        ),
      );

      setKbsPending((prev) => prev.filter((e) => e.roomId !== roomId));

      addToast(
        `${guestName} check-out yaptı — Oda ${room?.number ?? ''} temizliğe gönderildi`,
        'warning',
      );
    },
    [rooms, addToast],
  );

  /** KBS bildirimi: bekleyen → geçmiş kayıtlar */
  const handleKbsSubmit = useCallback(
    (roomId: string): Promise<void> => {
      return new Promise((resolve) => {
        setTimeout(() => {
          setKbsPending((prev) => {
            const entry = prev.find((e) => e.roomId === roomId);
            if (entry) {
              setKbsReported((reported) => [
                {
                  roomId: entry.roomId,
                  roomNumber: entry.roomNumber,
                  guest: entry.guest,
                  confirmationCode: generateKbsConfirmationCode(),
                  reportedAt: new Date().toISOString(),
                },
                ...reported,
              ]);
            }
            return prev.filter((e) => e.roomId !== roomId);
          });
          addToast('KBS Bildirimi Başarıyla Tamamlandı', 'success');
          resolve();
        }, 1000);
      });
    },
    [addToast],
  );

  useEffect(() => {
    const titles: Record<ViewId, string> = {
      dashboard: 'Yönetim Raporu',
      reception: 'Resepsiyon',
      guests: 'Misafir Listesi',
      kbs: 'KBS Veri Bildirimi',
    };
    document.title = `${titles[activeView]} — Vesta`;
  }, [activeView]);

  return (
    <div className="min-h-screen bg-zinc-900">
      <Sidebar activeView={activeView} onNavigate={setActiveView} />

      <main className="ml-64 min-h-screen px-8 py-8 lg:px-12">
        {activeView === 'dashboard' && (
          <Dashboard metrics={metrics} rooms={rooms} />
        )}
        {activeView === 'reception' && (
          <RoomGrid
            rooms={rooms}
            onCheckIn={handleCheckIn}
            onCheckOut={handleCheckOut}
          />
        )}
        {activeView === 'guests' && <GuestTable rooms={rooms} />}
        {activeView === 'kbs' && (
          <KbsModule
            pending={kbsPending}
            reported={kbsReported}
            onSubmit={handleKbsSubmit}
          />
        )}
      </main>

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
