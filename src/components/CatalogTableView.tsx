import React, { useMemo, useState } from 'react';
import { ExternalLink, Filter } from 'lucide-react';
import { AudienceTag, LayerId, ServiceStatus } from '../types/ecosystem';
import { ALL_SERVICES, LAYERS_META } from '../data/services';
import { LAYER_STYLES, STATUS_META } from '../utils/theme';

interface CatalogTableViewProps {
  searchQuery: string;
  selectedAudience: AudienceTag | 'ALL';
  onlyAddedIn2026: boolean;
  onSelectService: (id: string) => void;
}

export const CatalogTableView: React.FC<CatalogTableViewProps> = ({
  searchQuery,
  selectedAudience,
  onlyAddedIn2026,
  onSelectService,
}) => {
  const [layerFilter, setLayerFilter] = useState<LayerId | 'ALL'>('ALL');
  const [statusFilter, setStatusFilter] = useState<ServiceStatus | 'ALL'>('ALL');

  const rows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_SERVICES.filter((s) => {
      if (layerFilter !== 'ALL' && s.layer !== layerFilter) return false;
      if (statusFilter !== 'ALL' && s.status !== statusFilter) return false;
      if (selectedAudience !== 'ALL' && !s.audiences.includes(selectedAudience)) return false;
      if (onlyAddedIn2026 && !s.isAddedInUpdate) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.koreanSub.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q) ||
        s.formerNames.some((fn) => fn.toLowerCase().includes(q))
      );
    });
  }, [layerFilter, statusFilter, selectedAudience, onlyAddedIn2026, searchQuery]);

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <Filter className="mr-1 h-4 w-4 text-slate-400" />
            <button
              type="button"
              onClick={() => setLayerFilter('ALL')}
              className={`rounded-lg px-2.5 py-1 text-xs font-bold ${
                layerFilter === 'ALL'
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              전체 분류 ({ALL_SERVICES.length})
            </button>
            {LAYERS_META.map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => setLayerFilter(l.id)}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                  layerFilter === l.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {l.shortTitle}
              </button>
            ))}
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as ServiceStatus | 'ALL')}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <option value="ALL">모든 운영 상태</option>
            <option value="active">정상 운영</option>
            <option value="labs">Labs 실험</option>
            <option value="restricted">개인 중단 · 기업/유료 유지</option>
            <option value="sunset_soon">읽기 전용 · 종료 예정</option>
            <option value="sunset">종료 · 통합 완료</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/90 text-[11px] font-extrabold uppercase text-slate-600 dark:border-slate-800 dark:bg-slate-800/80 dark:text-slate-300">
                <th className="px-4 py-3">분류</th>
                <th className="px-4 py-3">서비스 / 모델명</th>
                <th className="px-4 py-3">구 명칭 · 통합 전</th>
                <th className="px-4 py-3">핵심 역할 요약</th>
                <th className="px-4 py-3">현재 상태</th>
                <th className="px-4 py-3 text-right">공식 링크</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {rows.map((s) => {
                const layerMeta = LAYERS_META.find((l) => l.id === s.layer)!;
                const layerStyle = LAYER_STYLES[s.layer];
                const statusMeta = STATUS_META[s.status];
                return (
                  <tr
                    key={s.id}
                    onClick={() => onSelectService(s.id)}
                    className="cursor-pointer transition hover:bg-blue-50/40 dark:hover:bg-slate-800/60"
                  >
                    <td className="whitespace-nowrap px-4 py-3">
                      <span className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${layerStyle.badgeBg}`}>
                        {layerMeta.shortTitle}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        {s.isAddedInUpdate && (
                          <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-extrabold text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200">
                            ＋
                          </span>
                        )}
                        <span className="font-extrabold text-slate-900 dark:text-white">
                          {s.name}
                        </span>
                      </div>
                      <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                        {s.koreanSub}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      {s.formerNames.length > 0 ? (
                        <div className="flex flex-wrap gap-1">
                          {s.formerNames.map((fn) => (
                            <span
                              key={fn}
                              className="rounded bg-amber-50 px-1.5 py-0.5 text-[11px] font-semibold text-amber-800 ring-1 ring-inset ring-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:ring-amber-800"
                            >
                              {fn}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <span className="text-slate-300 dark:text-slate-600">—</span>
                      )}
                    </td>
                    <td className="max-w-xs px-3 py-2.5 leading-relaxed text-slate-600 dark:text-slate-300">
                      {s.summary}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${statusMeta.className}`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${statusMeta.dotClass}`} />
                        {statusMeta.label}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-right">
                      {s.links[0] && (
                        <a
                          href={s.links[0].url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-bold text-blue-600 shadow-sm hover:border-blue-400 dark:border-slate-700 dark:bg-slate-800 dark:text-blue-400"
                        >
                          <span>열기</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </td>
                  </tr>
                );
              })}
              {rows.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-sm text-slate-500">
                    선택한 조건에 해당하는 항목이 없습니다.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
