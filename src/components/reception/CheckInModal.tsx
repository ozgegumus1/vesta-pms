import { useState, type FormEvent } from 'react';
import { LogIn } from 'lucide-react';
import type { CheckInFormData, Room, RoomType } from '../../types';
import { ROOM_TYPE_LABELS, formatCurrency } from '../../utils/labels';
import { Modal } from '../ui/Modal';

interface CheckInModalProps {
  room: Room | null;
  onClose: () => void;
  onCheckIn: (roomId: string, data: CheckInFormData) => void;
}

const DEFAULT_RATE: Record<RoomType, number> = {
  Single: 950,
  Double: 1450,
  Suite: 2750,
  'King Suite': 4200,
};

const INPUT_CLASS =
  'w-full rounded-xl border border-zinc-600/50 bg-zinc-800/60 px-3 py-2.5 text-sm text-zinc-100 outline-none transition-all placeholder:text-zinc-600 focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/20';

export function CheckInModal({ room, onClose, onCheckIn }: CheckInModalProps) {
  const [form, setForm] = useState<CheckInFormData>({
    name: '',
    surname: '',
    passport: '',
    nights: 1,
    dailyRate: room ? (DEFAULT_RATE[room.type] ?? 1500) : 1500,
  });

  if (!room) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.surname.trim() || !form.passport.trim()) return;
    onCheckIn(room.id, form);
    onClose();
  };

  const update = (field: keyof CheckInFormData, value: string | number) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <Modal
      isOpen={!!room}
      onClose={onClose}
      title="Hızlı Check-in"
      subtitle={`Oda ${room.number} · ${ROOM_TYPE_LABELS[room.type]}`}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-400">
              Ad
            </label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => update('name', e.target.value)}
              className={INPUT_CLASS}
              placeholder="Ahmet"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-400">
              Soyad
            </label>
            <input
              type="text"
              required
              value={form.surname}
              onChange={(e) => update('surname', e.target.value)}
              className={INPUT_CLASS}
              placeholder="Yılmaz"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-zinc-400">
            Kimlik / Pasaport No
          </label>
          <input
            type="text"
            required
            value={form.passport}
            onChange={(e) => update('passport', e.target.value.toUpperCase())}
            className={INPUT_CLASS}
            placeholder="TR482910384"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-400">
              Kalış Süresi (Gece)
            </label>
            <input
              type="number"
              required
              min={1}
              max={30}
              value={form.nights}
              onChange={(e) => update('nights', parseInt(e.target.value, 10) || 1)}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-400">
              Günlük Ücret (₺)
            </label>
            <input
              type="number"
              required
              min={1}
              value={form.dailyRate}
              onChange={(e) => update('dailyRate', parseFloat(e.target.value) || 0)}
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/10 px-4 py-3">
          <p className="text-xs text-indigo-300">
            Tahmini toplam:{' '}
            <span className="font-semibold text-indigo-200">
              {formatCurrency(form.dailyRate * form.nights)}
            </span>
          </p>
        </div>

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-medium text-white transition-all hover:bg-indigo-500 active:scale-[0.98]"
        >
          <LogIn className="h-4 w-4" />
          Check-in Onayla
        </button>
      </form>
    </Modal>
  );
}
