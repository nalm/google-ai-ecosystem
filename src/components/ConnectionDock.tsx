import React, { useMemo } from 'react';
import {
  Pin,
  Minimize2,
  Maximize2,
  Info,
  X,
  CornerDownRight,
  ExternalLink,
} from 'lucide-react';
import { SERVICE_MAP, LAYERS_META } from '../data/services';
import { ECOSYSTEM_EDGES } from '../data/edges';
import { LAYER_STYLES } from '../utils/theme';
import { ServiceNode } from '../types/ecosystem';

interface ConnectionDockProps {
  pinnedServiceId: string | null;
  spotlightCompact: boolean;
  onToggleSpotlightCompact: () => void;
  onJumpToCard: (serviceId: string) => void;
  onSwitchPin: (serviceId: string) => void;
  onOpenDrawer: (serviceId: string) => void;
  onClearPin: () => void;
}

export const ConnectionDock: React.FC<ConnectionDockProps> = ({
  pinnedServiceId,
  spotlightCompact,
  onToggleSpotlightCompact,
  onJumpToCard,
  onSwitchPin,
  onOpenDrawer,
  onClearPin,
}) => {
  const pinnedService = pinnedServiceId ? SERVICE_MAP[pinnedServiceId] ?? null : null;

  const connectedItems = useMemo(() => {
    if (!pinnedService) return [];
    const map = new Map<string, { service: ServiceNode; relationLabel: string }>();
    ECOSYSTEM_EDGES.forEach((e) => {
      if (e.source === pinnedService.id && SERVICE_MAP[e.target]) {
        map.set(e.target, { service: SERVICE_MAP[e.target], relationLabel: e.label });
      } else if (e.target === pinnedService.id && SERVICE_MAP[e.source]) {
        map.set(e.source, { service: SERVICE_MAP[e.source], relationLabel: e.label });
      }
    });
    return Array.from(map.values()).sort((a, b) => {
      const la = LAYERS_META.find((l) => l.id === a.service.layer)?.number ?? 99;
      const lb = LAYERS_META.find((l) => l.id === b.service.layer)?.number ?? 99;
      return la - lb;
    });
  }, [pinnedService]);

  if (!pinnedService) return null;

  const pinStyle = LAYER_STYLES[pinnedService.layer];

  return (
    <div className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-1.5rem)] max-w-5xl -translate-x-1/2 rounded-2xl border border-slate-300/90 bg-white/95 p-3.5 shadow-2xl backdrop-blur-md dark:border-slate-700 dark:bg-slate-900/95">
      {/* Top Row: Pinned Service + Mode Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-2.5 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-2.5 py-1 text-xs font-extrabold text-white shadow-sm">
            <Pin className="h-3.5 w-3.5" />
            <span>핀 고정 중</span>
          </span>
          <span className={`h-2.5 w-2.5 rounded-full ${pinStyle.dot}`} />
          <span className="text-sm font-extrabold text-slate-900 dark:text-white">
            {pinnedService.name}
          </span>
          <span className="hidden text-xs text-slate-500 sm:inline dark:text-slate-400">
            (연결된 서비스 {connectedItems.length}개)
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={onToggleSpotlightCompact}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-extrabold transition ${
              spotlightCompact
                ? 'border-emerald-500 bg-emerald-600 text-white shadow-sm'
                : 'border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {spotlightCompact ? (
              <>
                <Minimize2 className="h-3.5 w-3.5" />
                <span>스포트라이트 압축 켜짐 (한 화면 모음)</span>
              </>
            ) : (
              <>
                <Maximize2 className="h-3.5 w-3.5" />
                <span>스포트라이트 압축 켜기</span>
              </>
            )}
          </button>

          {pinnedService.links[0] && (
            <a
              href={pinnedService.links[0].url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:border-blue-400 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <span>공식 사이트</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          )}

          <button
            type="button"
            onClick={() => onOpenDrawer(pinnedService.id)}
            className="inline-flex items-center gap-1 rounded-xl bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-indigo-700"
          >
            <Info className="h-3.5 w-3.5" />
            <span>상세·연혁 패널 열기</span>
          </button>

          <button
            type="button"
            onClick={onClearPin}
            className="inline-flex items-center gap-1 rounded-xl bg-slate-200/80 px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            title="핀 고정 해제 (ESC)"
          >
            <X className="h-3.5 w-3.5" />
            <span>해제</span>
          </button>
        </div>
      </div>

      {/* Bottom Row: One-click Jump Chips to Connected Services across Layers */}
      <div className="mt-2.5 flex flex-wrap items-center gap-1.5 max-h-24 overflow-y-auto">
        <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-bold text-slate-500 dark:text-slate-400 mr-1">
          <CornerDownRight className="h-3.5 w-3.5 text-blue-500" />
          <span>연결 카드로 점프 (더블클릭: 핀 전환):</span>
        </span>
        {connectedItems.length === 0 ? (
          <span className="text-xs text-slate-400">직접 연결된 타 서비스가 없습니다.</span>
        ) : (
          connectedItems.map(({ service, relationLabel }) => {
            const st = LAYER_STYLES[service.layer];
            const layerNum = LAYERS_META.find((l) => l.id === service.layer)?.number;
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => onJumpToCard(service.id)}
                onDoubleClick={() => onSwitchPin(service.id)}
                title={`${relationLabel} — 클릭: 해당 카드로 스크롤 이동 / 더블클릭: 이 카드를 새 핀으로 고정`}
                className="group inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-bold text-slate-800 transition hover:border-blue-400 hover:bg-blue-50/70 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-blue-500"
              >
                <span className={`h-2 w-2 rounded-full ${st.dot}`} />
                <span className="text-[10px] font-semibold text-slate-400">L{layerNum}</span>
                <span>{service.name}</span>
                <span className="hidden text-[10px] font-normal text-slate-500 lg:inline dark:text-slate-400">
                  ({relationLabel})
                </span>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
};
