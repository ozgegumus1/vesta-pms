import type { Room, RoomType } from '../../types';
import { ROOM_TYPE_LABELS, formatCurrency, GLASS_CARD } from '../../utils/labels';
import { occupancyByType, MONTHLY_REVENUE_TREND } from '../../utils/metrics';

interface AnalyticsChartProps {
  rooms: Room[];
}

const PASTEL_BARS = [
  'bg-indigo-400/60',
  'bg-violet-400/60',
  'bg-sky-400/60',
  'bg-emerald-400/60',
  'bg-rose-400/60',
  'bg-amber-400/60',
];

const TYPE_COLORS = [
  'bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,0.4)]',
  'bg-violet-400 shadow-[0_0_8px_rgba(167,139,250,0.4)]',
  'bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.4)]',
  'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.4)]',
];

export function AnalyticsChart({ rooms }: AnalyticsChartProps) {
  const typeBreakdown = occupancyByType(rooms);
  const maxRevenue = Math.max(...MONTHLY_REVENUE_TREND.map((m) => m.revenue));

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className={`${GLASS_CARD} p-6`}>
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-zinc-100">
            Aylık Gelir Trendi
          </h3>
          <p className="text-xs text-zinc-500">Gelir endeksi (bin ₺)</p>
        </div>
        <div className="flex h-48 items-end justify-between gap-2 px-1">
          {MONTHLY_REVENUE_TREND.map((item, i) => {
            const barHeight = Math.round((item.revenue / maxRevenue) * 160);
            return (
              <div key={item.month} className="group flex flex-1 flex-col items-center gap-2">
                <div className="relative flex h-40 w-full items-end justify-center">
                  <div
                    className={`w-full max-w-[40px] rounded-t-lg ${PASTEL_BARS[i]} transition-all duration-500 group-hover:opacity-90`}
                    style={{ height: `${barHeight}px` }}
                  />
                  <span className="absolute -top-6 left-1/2 hidden -translate-x-1/2 rounded-md bg-zinc-700 px-2 py-0.5 text-[10px] text-zinc-200 group-hover:block">
                    {formatCurrency(item.revenue * 1000)}
                  </span>
                </div>
                <span className="text-[10px] font-medium text-zinc-500">
                  {item.month}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className={`${GLASS_CARD} p-6`}>
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-zinc-100">
            Oda Tipine Göre Doluluk
          </h3>
          <p className="text-xs text-zinc-500">Canlı oda durumundan türetilmiş</p>
        </div>
        <div className="space-y-5">
          {typeBreakdown.map((item, i) => {
            const pct = item.total > 0 ? (item.occupied / item.total) * 100 : 0;
            const typeLabel = ROOM_TYPE_LABELS[item.type as RoomType] ?? item.type;
            return (
              <div key={item.type}>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="font-medium text-zinc-300">{typeLabel}</span>
                  <span className="text-zinc-500">
                    {item.occupied}/{item.total} dolu
                  </span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-zinc-700/50">
                  <div
                    className={`h-full rounded-full ${TYPE_COLORS[i % TYPE_COLORS.length]} transition-all duration-700 ease-out`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
