import { LogOut, Calendar, CreditCard, FileText } from 'lucide-react';
import type { Room } from '../../types';
import { ROOM_TYPE_LABELS, formatCurrency } from '../../utils/labels';
import { calculateNights, calculateTotalBill } from '../../utils/metrics';
import { Modal } from '../ui/Modal';

interface CheckOutModalProps {
  room: Room | null;
  onClose: () => void;
  onCheckOut: (roomId: string) => void;
}

export function CheckOutModal({ room, onClose, onCheckOut }: CheckOutModalProps) {
  if (!room || !room.currentGuest) return null;

  const guest = room.currentGuest;
  const nights = calculateNights(guest.checkInDate, guest.checkOutDate);
  const totalBill = calculateTotalBill(guest.dailyRate, guest.checkInDate, guest.checkOutDate);

  const handleCheckOut = () => {
    onCheckOut(room.id);
    onClose();
  };

  const infoCard = 'rounded-xl border border-zinc-700/50 bg-zinc-800/40 p-3';

  return (
    <Modal
      isOpen={!!room}
      onClose={onClose}
      title={`Oda ${room.number}`}
      subtitle={`${guest.name} ${guest.surname} · ${ROOM_TYPE_LABELS[room.type]}`}
    >
      <div className="space-y-5">
        <div className="grid grid-cols-2 gap-3">
          <div className={infoCard}>
            <div className="mb-1 flex items-center gap-1.5 text-zinc-500">
              <FileText className="h-3.5 w-3.5" />
              <span className="text-[10px] font-medium uppercase tracking-wider">
                Kimlik / Pasaport
              </span>
            </div>
            <p className="text-sm font-medium text-zinc-200">{guest.passport}</p>
          </div>
          <div className={infoCard}>
            <div className="mb-1 flex items-center gap-1.5 text-zinc-500">
              <CreditCard className="h-3.5 w-3.5" />
              <span className="text-[10px] font-medium uppercase tracking-wider">
                Günlük Ücret
              </span>
            </div>
            <p className="text-sm font-medium text-zinc-200">
              {formatCurrency(guest.dailyRate)}
            </p>
          </div>
        </div>

        <div className={infoCard}>
          <div className="mb-1 flex items-center gap-1.5 text-zinc-500">
            <Calendar className="h-3.5 w-3.5" />
            <span className="text-[10px] font-medium uppercase tracking-wider">
              Konaklama Dönemi
            </span>
          </div>
          <p className="text-sm font-medium text-zinc-200">
            {guest.checkInDate} → {guest.checkOutDate}
          </p>
          <p className="mt-1 text-xs text-zinc-500">{nights} gece</p>
        </div>

        <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/10 p-4 text-center">
          <p className="text-xs text-indigo-400">Toplam Fatura Tahmini</p>
          <p className="text-2xl font-semibold text-indigo-200">
            {formatCurrency(totalBill)}
          </p>
        </div>

        <button
          onClick={handleCheckOut}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-rose-600 px-4 py-3 text-sm font-medium text-white transition-all hover:bg-rose-500 active:scale-[0.98]"
        >
          <LogOut className="h-4 w-4" />
          Check-out ve Temizliğe Gönder
        </button>
      </div>
    </Modal>
  );
}
