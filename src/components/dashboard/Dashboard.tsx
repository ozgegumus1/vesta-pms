import { TrendingUp, LogIn, Banknote, Sparkles } from 'lucide-react';
import type { AppMetrics, Room, RoomStatus } from '../../types';
import { STATUS_LABELS, formatCurrency } from '../../utils/labels';
import { STATUS_DOT_COLORS } from '../../utils/roomStyles';
import { KPICard } from './KPICard';
import { OccupancyRing } from './OccupancyRing';
import { AnalyticsChart } from './AnalyticsChart';

interface DashboardProps {
  metrics: AppMetrics;
  rooms: Room[];
}

export function Dashboard({ metrics, rooms }: DashboardProps) {
  const statusItems: { status: RoomStatus; count: number }[] = [
    { status: 'Available', count: metrics.availableCount },
    { status: 'Occupied', count: metrics.occupiedCount },
    { status: 'Dirty', count: metrics.dirtyRooms },
    { status: 'Maintenance', count: metrics.maintenanceCount },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-100">
          Yönetim Özeti
        </h2>
        <p className="mt-1 text-sm text-zinc-400">
          Tesisinizin canlı oda durumundan türetilen anlık metrikler
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <KPICard
          title="Doluluk Oranı"
          value={`%${metrics.occupancyRate}`}
          subtitle={`20 odadan ${metrics.occupiedCount} dolu`}
          icon={<TrendingUp className="h-5 w-5" />}
        >
          <OccupancyRing percentage={metrics.occupancyRate} />
        </KPICard>

        <KPICard
          title="Bugünkü Girişler"
          value={metrics.todaysCheckIns}
          subtitle="Bugün giriş yapan misafir"
          icon={<LogIn className="h-5 w-5" />}
          accent="text-sky-400"
        />

        <KPICard
          title="Beklenen Gelir"
          value={formatCurrency(metrics.expectedRevenue)}
          subtitle="Dolu odaların günlük toplamı"
          icon={<Banknote className="h-5 w-5" />}
          accent="text-emerald-400"
        />

        <KPICard
          title="Temizlik Uyarısı"
          value={metrics.dirtyRooms}
          subtitle={
            metrics.dirtyRooms > 0
              ? 'Temizlik bekleyen oda'
              : 'Tüm odalar temiz'
          }
          icon={<Sparkles className="h-5 w-5" />}
          accent={metrics.dirtyRooms > 0 ? 'text-amber-400' : 'text-emerald-400'}
        />
      </div>

      <div className="flex flex-wrap gap-3">
        {statusItems.map(({ status, count }) => (
          <div
            key={status}
            className={`flex items-center gap-2 rounded-full border border-zinc-700/50 bg-zinc-800/40 px-4 py-2 text-sm backdrop-blur-sm`}
          >
            <span className={`h-2 w-2 rounded-full ${STATUS_DOT_COLORS[status]}`} />
            <span className="text-zinc-400">{STATUS_LABELS[status]}</span>
            <span className="font-semibold text-zinc-100">{count}</span>
          </div>
        ))}
      </div>

      <AnalyticsChart rooms={rooms} />
    </div>
  );
}
