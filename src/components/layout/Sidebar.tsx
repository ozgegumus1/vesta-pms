import {
  LayoutDashboard,
  DoorOpen,
  Users,
  Building2,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';
import type { ViewId } from '../../types';

interface SidebarProps {
  activeView: ViewId;
  onNavigate: (view: ViewId) => void;
}

const NAV_ITEMS: {
  id: ViewId;
  label: string;
  icon: typeof LayoutDashboard;
  description: string;
}[] = [
  {
    id: 'dashboard',
    label: 'Yönetim Raporu',
    icon: LayoutDashboard,
    description: "Raporlar ve KPI'lar",
  },
  {
    id: 'reception',
    label: 'Resepsiyon',
    icon: DoorOpen,
    description: 'Canlı Oda Matrisi',
  },
  {
    id: 'guests',
    label: 'Misafir Listesi',
    icon: Users,
    description: 'Müşteri Yönetimi',
  },
  {
    id: 'kbs',
    label: 'KBS Veri Bildirimi',
    icon: ShieldCheck,
    description: 'Kimlik Bildirim Sistemi',
  },
];

export function Sidebar({ activeView, onNavigate }: SidebarProps) {
  return (
    <aside className="fixed left-0 top-0 z-30 flex h-screen w-64 flex-col border-r border-zinc-700/50 bg-zinc-900/95 backdrop-blur-xl">
      {/* Marka */}
      <div className="border-b border-zinc-700/50 px-6 py-7">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 shadow-lg shadow-indigo-900/50">
            <Building2 className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-base font-semibold tracking-tight text-zinc-100">
              Vesta
            </h1>
            <p className="text-xs text-zinc-500">Otel Yönetim Sistemi</p>
          </div>
        </div>
      </div>

      {/* Navigasyon */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-6">
        <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-widest text-zinc-500">
          Modüller
        </p>
        {NAV_ITEMS.map((item) => {
          const isActive = activeView === item.id;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`group flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition-all duration-200 ${
                isActive
                  ? 'bg-indigo-600/20 text-indigo-300 ring-1 ring-indigo-500/30'
                  : 'text-zinc-400 hover:bg-zinc-800/60 hover:text-zinc-200'
              }`}
            >
              <Icon
                className={`h-5 w-5 shrink-0 transition-colors ${
                  isActive ? 'text-indigo-400' : 'text-zinc-500 group-hover:text-zinc-300'
                }`}
              />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium">{item.label}</p>
                <p className={`text-xs ${isActive ? 'text-indigo-400/70' : 'text-zinc-500'}`}>
                  {item.description}
                </p>
              </div>
              {isActive && (
                <ChevronRight className="h-4 w-4 text-indigo-400" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Alt bilgi */}
      <div className="border-t border-zinc-700/50 px-6 py-5">
        <div className="rounded-xl border border-zinc-700/50 bg-zinc-800/40 px-4 py-3">
          <p className="text-xs font-medium text-zinc-300">Vesta Otel Yönetim Sistemi</p>
          <p className="text-[10px] text-zinc-500">20 Oda · 4 Kat</p>
        </div>
      </div>
    </aside>
  );
}
