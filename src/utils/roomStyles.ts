import type { RoomStatus } from '../types';

/** Cyber-dark tema: parlayan yumuşak pastel durum göstergeleri */
export const ROOM_STATUS_STYLES: Record<
  RoomStatus,
  { card: string; dot: string; label: string }
> = {
  Available: {
    card: 'bg-zinc-800/40 border-zinc-700/50 hover:border-emerald-500/30 hover:shadow-[0_0_20px_rgba(52,211,153,0.08)]',
    dot: 'bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.7)]',
    label: 'text-emerald-400',
  },
  Occupied: {
    card: 'bg-rose-950/30 border-rose-800/40 hover:border-rose-500/30 hover:shadow-[0_0_20px_rgba(251,113,133,0.1)]',
    dot: 'bg-rose-400 shadow-[0_0_10px_rgba(251,113,133,0.7)]',
    label: 'text-rose-400',
  },
  Dirty: {
    card: 'bg-amber-950/25 border-amber-800/35 hover:border-amber-500/30 hover:shadow-[0_0_20px_rgba(251,191,36,0.08)]',
    dot: 'bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.7)]',
    label: 'text-amber-400',
  },
  Maintenance: {
    card: 'bg-slate-800/50 border-slate-600/40 hover:border-slate-500/30 hover:shadow-[0_0_20px_rgba(148,163,184,0.08)]',
    dot: 'bg-slate-400 shadow-[0_0_10px_rgba(148,163,184,0.6)]',
    label: 'text-slate-400',
  },
};

/** Durum göstergesi nokta renkleri (lejant için) */
export const STATUS_DOT_COLORS: Record<RoomStatus, string> = {
  Available: 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]',
  Occupied: 'bg-rose-400 shadow-[0_0_8px_rgba(251,113,133,0.6)]',
  Dirty: 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.6)]',
  Maintenance: 'bg-slate-400 shadow-[0_0_8px_rgba(148,163,184,0.5)]',
};
