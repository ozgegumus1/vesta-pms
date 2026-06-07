import { useState } from 'react';
import { Loader2, Shield, Send, CheckCircle2, Server } from 'lucide-react';
import type { KbsPendingEntry, KbsReportedEntry } from '../../types';
import { GLASS_CARD } from '../../utils/labels';

interface KbsModuleProps {
  pending: KbsPendingEntry[];
  reported: KbsReportedEntry[];
  onSubmit: (roomId: string) => Promise<void>;
}

/** KBS (Kimlik Bildirim Sistemi) veri bildirimi modülü */
export function KbsModule({ pending, reported, onSubmit }: KbsModuleProps) {
  const [loadingRoomId, setLoadingRoomId] = useState<string | null>(null);

  const handleSend = async (roomId: string) => {
    setLoadingRoomId(roomId);
    await onSubmit(roomId);
    setLoadingRoomId(null);
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-100">
          KBS Veri Bildirimi
        </h2>
        <p className="mt-1 text-sm text-zinc-400">
          Kimlik Bildirim Sistemi entegrasyonu ve yasal bildirim yönetimi
        </p>
      </div>

      {/* Üst widget kartları */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div className={`${GLASS_CARD} p-6`}>
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10">
              <Server className="h-6 w-6 text-emerald-400" />
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                KBS Bağlantı Durumu
              </p>
              <div className="mt-1 flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse-glow" />
                <span className="text-sm font-medium text-emerald-400">
                  KBS Sunucusu Aktif
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className={`${GLASS_CARD} p-6`}>
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10">
              <Shield className="h-6 w-6 text-amber-400" />
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                Bekleyen Bildirim
              </p>
              <p className="mt-1 text-2xl font-semibold text-zinc-100">
                {pending.length}
              </p>
              <p className="text-xs text-zinc-500">KBS&apos;ye gönderilmemiş misafir</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tablo 1: Bekleyen misafirler */}
      <div className={`${GLASS_CARD} overflow-hidden`}>
        <div className="border-b border-zinc-700/50 px-6 py-4">
          <h3 className="text-sm font-semibold text-zinc-100">
            KBS Bildirimi Bekleyen Misafirler
          </h3>
          <p className="text-xs text-zinc-500">
            Check-in yapılmış, henüz KBS&apos;ye bildirilmemiş kayıtlar
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-700/30 bg-zinc-800/30">
                <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Oda
                </th>
                <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Misafir
                </th>
                <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Kimlik / Pasaport
                </th>
                <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Giriş Tarihi
                </th>
                <th className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  İşlem
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-700/20">
              {pending.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-sm text-zinc-500">
                    Bekleyen bildirim bulunmuyor
                  </td>
                </tr>
              ) : (
                pending.map((entry) => (
                  <tr
                    key={entry.roomId}
                    className="transition-colors hover:bg-zinc-700/20"
                  >
                    <td className="px-6 py-4 font-semibold text-zinc-100">
                      {entry.roomNumber}
                    </td>
                    <td className="px-6 py-4 text-zinc-200">
                      {entry.guest.name} {entry.guest.surname}
                    </td>
                    <td className="px-6 py-4 font-mono text-xs text-zinc-400">
                      {entry.guest.passport}
                    </td>
                    <td className="px-6 py-4 text-zinc-400">
                      {entry.guest.checkInDate}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => handleSend(entry.roomId)}
                        disabled={loadingRoomId === entry.roomId}
                        className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-medium text-white transition-all hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-70"
                      >
                        {loadingRoomId === entry.roomId ? (
                          <>
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            Gönderiliyor...
                          </>
                        ) : (
                          <>
                            <Send className="h-3.5 w-3.5" />
                            KBS&apos;ye Gönder
                          </>
                        )}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Tablo 2: Geçmiş kayıtlar */}
      <div className={`${GLASS_CARD} overflow-hidden`}>
        <div className="border-b border-zinc-700/50 px-6 py-4">
          <h3 className="text-sm font-semibold text-zinc-100">
            KBS&apos;ye Bildirilen Geçmiş Kayıtlar
          </h3>
          <p className="text-xs text-zinc-500">
            Başarıyla bildirilmiş ve onaylanmış misafir kayıtları
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-700/30 bg-zinc-800/30">
                <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Oda
                </th>
                <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Misafir
                </th>
                <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Kimlik / Pasaport
                </th>
                <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Bildirim Tarihi
                </th>
                <th className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Durum
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-700/20">
              {reported.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-sm text-zinc-500">
                    Henüz bildirilmiş kayıt yok
                  </td>
                </tr>
              ) : (
                reported.map((entry) => (
                  <tr
                    key={`${entry.roomId}-${entry.confirmationCode}`}
                    className="transition-colors hover:bg-zinc-700/20"
                  >
                    <td className="px-6 py-4 font-semibold text-zinc-100">
                      {entry.roomNumber}
                    </td>
                    <td className="px-6 py-4 text-zinc-200">
                      {entry.guest.name} {entry.guest.surname}
                    </td>
                    <td className="px-6 py-4 font-mono text-xs text-zinc-400">
                      {entry.guest.passport}
                    </td>
                    <td className="px-6 py-4 text-zinc-400">
                      {new Date(entry.reportedAt).toLocaleString('tr-TR')}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
                        <CheckCircle2 className="h-3 w-3" />
                        KBS&apos;ye Gönderildi — Onay: {entry.confirmationCode}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
