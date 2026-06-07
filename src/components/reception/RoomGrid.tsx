import { useMemo, useState } from 'react';
import type { CheckInFormData, Room, RoomStatus } from '../../types';
import { STATUS_LABELS, GLASS_CARD } from '../../utils/labels';
import { STATUS_DOT_COLORS } from '../../utils/roomStyles';
import { RoomCard } from './RoomCard';
import { CheckInModal } from './CheckInModal';
import { CheckOutModal } from './CheckOutModal';

interface RoomGridProps {
  rooms: Room[];
  onCheckIn: (roomId: string, data: CheckInFormData) => void;
  onCheckOut: (roomId: string) => void;
}

const STATUSES: RoomStatus[] = ['Available', 'Occupied', 'Dirty', 'Maintenance'];

export function RoomGrid({ rooms, onCheckIn, onCheckOut }: RoomGridProps) {
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [modalType, setModalType] = useState<'checkin' | 'checkout' | null>(null);

  const floors = useMemo(() => {
    const map = new Map<number, Room[]>();
    for (const room of rooms) {
      const list = map.get(room.floor) ?? [];
      list.push(room);
      map.set(room.floor, list);
    }
    return Array.from(map.entries()).sort(([a], [b]) => a - b);
  }, [rooms]);

  const handleRoomClick = (room: Room) => {
    setSelectedRoom(room);
    if (room.status === 'Available') setModalType('checkin');
    else if (room.status === 'Occupied') setModalType('checkout');
  };

  const closeModal = () => {
    setSelectedRoom(null);
    setModalType(null);
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-100">
          Canlı Oda Matrisi
        </h2>
        <p className="mt-1 text-sm text-zinc-400">
          Boş odalara tıklayarak check-in · dolu odalara tıklayarak check-out yapın
        </p>
      </div>

      <div className={`flex flex-wrap gap-4 px-5 py-3 ${GLASS_CARD}`}>
        {STATUSES.map((status) => (
          <div key={status} className="flex items-center gap-2 text-xs text-zinc-400">
            <span className={`h-2 w-2 rounded-full ${STATUS_DOT_COLORS[status]}`} />
            {STATUS_LABELS[status]}
          </div>
        ))}
      </div>

      {floors.map(([floor, floorRooms]) => (
        <div key={floor}>
          <div className="mb-4 flex items-center gap-3">
            <h3 className="text-sm font-semibold text-zinc-300">{floor}. Kat</h3>
            <div className="h-px flex-1 bg-zinc-700/50" />
            <span className="text-xs text-zinc-500">{floorRooms.length} oda</span>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {floorRooms.map((room) => (
              <RoomCard key={room.id} room={room} onClick={handleRoomClick} />
            ))}
          </div>
        </div>
      ))}

      <CheckInModal
        room={modalType === 'checkin' ? selectedRoom : null}
        onClose={closeModal}
        onCheckIn={onCheckIn}
      />

      <CheckOutModal
        room={modalType === 'checkout' ? selectedRoom : null}
        onClose={closeModal}
        onCheckOut={onCheckOut}
      />
    </div>
  );
}
