import { User } from 'lucide-react';
import type { Room } from '../../types';
import { ROOM_TYPE_LABELS, STATUS_LABELS } from '../../utils/labels';
import { ROOM_STATUS_STYLES } from '../../utils/roomStyles';

interface RoomCardProps {
  room: Room;
  onClick: (room: Room) => void;
}

export function RoomCard({ room, onClick }: RoomCardProps) {
  const styles = ROOM_STATUS_STYLES[room.status];
  const isClickable = room.status === 'Available' || room.status === 'Occupied';

  return (
    <button
      onClick={() => isClickable && onClick(room)}
      disabled={!isClickable}
      className={`relative flex flex-col rounded-2xl border p-4 text-left backdrop-blur-sm transition-all duration-200 ${styles.card} ${
        isClickable ? 'cursor-pointer' : 'cursor-default opacity-75'
      }`}
    >
      <div className="mb-3 flex items-center justify-between">
        <span className="text-lg font-semibold tracking-tight text-zinc-100">
          {room.number}
        </span>
        <span className={`h-2.5 w-2.5 rounded-full ${styles.dot}`} />
      </div>

      <p className="text-xs font-medium text-zinc-500">
        {ROOM_TYPE_LABELS[room.type]}
      </p>
      <p className={`mt-1 text-xs font-medium ${styles.label}`}>
        {STATUS_LABELS[room.status]}
      </p>

      {room.currentGuest && (
        <div className="mt-3 flex items-center gap-1.5 border-t border-rose-800/30 pt-3">
          <User className="h-3 w-3 text-rose-400" />
          <span className="truncate text-xs text-zinc-400">
            {room.currentGuest.name} {room.currentGuest.surname}
          </span>
        </div>
      )}
    </button>
  );
}
