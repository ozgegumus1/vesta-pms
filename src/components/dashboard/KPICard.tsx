import type { ReactNode } from 'react';
import { GLASS_CARD } from '../../utils/labels';

interface KPICardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: ReactNode;
  accent?: string;
  children?: ReactNode;
}

export function KPICard({
  title,
  value,
  subtitle,
  icon,
  accent = 'text-indigo-400',
  children,
}: KPICardProps) {
  return (
    <div
      className={`${GLASS_CARD} group p-6 transition-all duration-300 hover:border-zinc-600/50 hover:shadow-lg hover:shadow-black/20`}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-3">
          <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
            {title}
          </p>
          <p className="text-3xl font-semibold tracking-tight text-zinc-100">
            {value}
          </p>
          {subtitle && (
            <p className="text-sm text-zinc-500">{subtitle}</p>
          )}
        </div>
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl bg-zinc-700/40 ${accent}`}
        >
          {icon}
        </div>
      </div>
      {children && <div className="mt-4">{children}</div>}
    </div>
  );
}
