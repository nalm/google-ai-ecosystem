import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Columns3,
  ExternalLink,
  Info,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { AudienceTag, LayerId, ScenarioPath, ServiceNode } from '../types/ecosystem';
import { ALL_SERVICES, SERVICE_MAP } from '../data/services';
import { ECOSYSTEM_EDGES } from '../data/edges';
import { EDGE_TYPE_META, LAYER_STYLES } from '../utils/theme';

interface PipelineBoardViewProps {
  searchQuery: string;
  selectedAudience: AudienceTag | 'ALL';
  onlyAddedIn2026: boolean;
  activeScenario: ScenarioPath | null;
  selectedServiceId: string | null;
  onOpenDrawer: (id: string) => void;
}

interface PipelineColumnDef {
  id: string;
  stepNum: number;
  title: string;
  subtitle: string;
  layers: LayerId[];
  accentBg: string;
}

const PIPELINE_COLUMNS: PipelineColumnDef[] = [
  {
    id: 'col-apps',
    stepNum: 1,
    title: '사용자 · 실험 앱',
    subtitle: '사람이 직접 쓰는 서비스 & Labs',
    layers: ['apps', 'labs'],
    accentBg: 'bg-blue-600',
  },
  {
    id: 'col-devtools',
    stepNum: 2,
    title: '개발 · 자동화 환경',
    subtitle: '코드·노트북·노코드 제작 도구',
    layers: ['devtools'],
    accentBg: 'bg-orange-500',
  },
  {
    id: 'col-apis',
    stepNum: 3,
    title: 'API · SDK · 엣지',
    subtitle: '모델과 앱을 잇는 프레임워크',
    layers: ['apis'],
    accentBg: 'bg-violet-600',
  },
  {
    id: 'col-models',
    stepNum: 4,
    title: 'AI 모델 엔진',
    subtitle: '범용 · 미디어 · 오픈 · 과학 모델',
    layers: ['models'],
    accentBg: 'bg-emerald-600',
  },
  {
    id: 'col-cloud',
    stepNum: 5,
    title: '클라우드 · 과금 · 이력',
    subtitle: '인프라 · 콘솔 · 구독 · 통폐합',
    layers: ['cloud', 'governance', 'sunset'],
    accentBg: 'bg-cyan-600',
  },
];

interface PipeLineSegment {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  stroke: string;
  label: string;
}

export const PipelineBoardView: React.FC<PipelineBoardViewProps> = ({
  searchQuery,
  selectedAudience,
  onlyAddedIn2026,
  activeScenario,
  onOpenDrawer,
}) => {
  const [focusedId, setFocusedId] = useState<string>('google-ai-studio');
  const [onlyShowConnected, setOnlyShowConnected] = useState<boolean>(true);
  const boardRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const [segments, setSegments] = useState<PipeLineSegment[]>([]);

  const focusedNode = SERVICE_MAP[focusedId] ?? SERVICE_MAP['google-ai-studio'];

  const connectedMap = useMemo(() => {
    const map = new Map<string, { label: string; stroke: string }>();
    if (!focusedNode) return map;
    ECOSYSTEM_EDGES.forEach((e) => {
      if (e.source === focusedNode.id) {
        map.set(e.target, { label: e.label, stroke: EDGE_TYPE_META[e.type].stroke });
      } else if (e.target === focusedNode.id) {
        map.set(e.source, { label: e.label, stroke: EDGE_TYPE_META[e.type].stroke });
      }
    });
    return map;
  }, [focusedNode]);

  const scenarioSet = useMemo(() => {
    const set = new Set<string>();
    activeScenario?.steps.forEach((st) => st.nodeIds.forEach((nid) => set.add(nid)));
    return set;
  }, [activeScenario]);

  const matchesGlobalFilter = useCallback(
    (s: ServiceNode) => {
      if (selectedAudience !== 'ALL' && !s.audiences.includes(selectedAudience)) return false;
      if (onlyAddedIn2026 && !s.isAddedInUpdate) return false;
      const q = searchQuery.trim().toLowerCase();
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.koreanSub.toLowerCase().includes(q) ||
        s.formerNames.some((fn) => fn.toLowerCase().includes(q))
      );
    },
    [selectedAudience, onlyAddedIn2026, searchQuery]
  );

  // Compute SVG lines across the 5 horizontal columns
  const recomputeSegments = useCallback(() => {
    if (!boardRef.current || !focusedNode) {
      setSegments([]);
      return;
    }
    const boardRect = boardRef.current.getBoundingClientRect();
    const relevantEdges = ECOSYSTEM_EDGES.filter(
      (e) => e.source === focusedNode.id || e.target === focusedNode.id
    );

    const next: PipeLineSegment[] = [];
    relevantEdges.forEach((edge) => {
      const elA = itemRefs.current[edge.source];
      const elB = itemRefs.current[edge.target];
      if (!elA || !elB) return;
      const rA = elA.getBoundingClientRect();
      const rB = elB.getBoundingClientRect();
      if (rA.width === 0 || rB.width === 0) return;

      const leftToRight = rA.left <= rB.left;
      const sameColumn = Math.abs(rA.left - rB.left) < 40;

      const x1 = sameColumn
        ? rA.right - boardRect.left - 8
        : leftToRight
        ? rA.right - boardRect.left
        : rA.left - boardRect.left;
      const y1 = rA.top - boardRect.top + rA.height / 2;
      const x2 = sameColumn
        ? rB.right - boardRect.left - 8
        : leftToRight
        ? rB.left - boardRect.left
        : rB.right - boardRect.left;
      const y2 = rB.top - boardRect.top + rB.height / 2;

      next.push({
        id: edge.id,
        x1,
        y1,
        x2,
        y2,
        stroke: EDGE_TYPE_META[edge.type].stroke,
        label: edge.label,
      });
    });

    setSegments(next);
  }, [focusedNode]);

  useEffect(() => {
    const id = requestAnimationFrame(recomputeSegments);
    window.addEventListener('resize', recomputeSegments);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener('resize', recomputeSegments);
    };
  }, [recomputeSegments, onlyShowConnected, focusedId, searchQuery, selectedAudience, onlyAddedIn2026]);

  const QUICK_PICKS = [
    'gemini-app',
    'google-flow',
    'workspace-studio',
    'google-ai-studio',
    'antigravity',
    'adk',
    'firebase-ai-logic',
    'gemini-enterprise-agent-platform',
    'model-gemma',
    'sub-google-ai',
    'sunset-firebase-studio',
  ];

  return (
    <div className="space-y-4">
      {/* Header Control Card */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <Columns3 className="mt-0.5 h-5 w-5 text-blue-600 dark:text-blue-400" />
            <div>
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                가로 5열 파이프라인 보드 — 멀리 떨어진 계층을 한 화면 좌↔우 기둥으로 압축
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                아무 서비스나 클릭하면 5개 기둥에서 <strong>연결된 항목들이 자동으로 각 기둥 최상단으로 모여</strong> 스크롤 없이 짧은 가로 선과 관계 설명으로 연결됩니다.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setOnlyShowConnected((v) => !v)}
              className={`rounded-xl border px-3 py-1.5 text-xs font-extrabold transition ${
                onlyShowConnected
                  ? 'border-emerald-500 bg-emerald-600 text-white shadow-sm'
                  : 'border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {onlyShowConnected
                ? '연결된 카드만 표시 중 (클릭 시 전체 기둥 표시)'
                : '비연결 카드도 함께 표시 중 (클릭 시 연결만 압축)'}
            </button>
            <button
              type="button"
              onClick={() => onOpenDrawer(focusedNode.id)}
              className="inline-flex items-center gap-1 rounded-xl bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-indigo-700"
            >
              <Info className="h-3.5 w-3.5" />
              <span>"{focusedNode.name}" 상세·연혁 열기</span>
            </button>
          </div>
        </div>

        {/* Quick Focus Selector */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-3 dark:border-slate-800">
          <span className="mr-1 inline-flex items-center gap-1 text-xs font-bold text-slate-500">
            <Sparkles className="h-3.5 w-3.5 text-amber-500" />
            빠른 파이프라인 예시:
          </span>
          {QUICK_PICKS.map((id) => {
            const s = SERVICE_MAP[id];
            if (!s) return null;
            const active = focusedId === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setFocusedId(id)}
                className={`rounded-full px-2.5 py-1 text-xs font-semibold transition ${
                  active
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {s.name}
              </button>
            );
          })}
          {!onlyShowConnected && (
            <button
              type="button"
              onClick={() => setOnlyShowConnected(true)}
              className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline"
            >
              <RotateCcw className="h-3 w-3" />
              <span>연결 카드만 깔끔히 보기</span>
            </button>
          )}
        </div>
      </div>

      {/* 5 Horizontal Columns + SVG Horizontal Connectors */}
      <div
        ref={boardRef}
        className="relative overflow-x-auto rounded-2xl border border-slate-200/90 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-950"
      >
        {/* SVG Overlay (drawn cleanly behind card surfaces so badges on cards never collide) */}
        {segments.length > 0 && (
          <svg
            className="pointer-events-none absolute inset-0 z-[5] h-full w-full overflow-visible"
            aria-hidden="true"
          >
            {segments.map((seg) => {
              const sameSide = Math.abs(seg.x2 - seg.x1) < 20;
              const d = sameSide
                ? `M ${seg.x1} ${seg.y1} C ${seg.x1 + 36} ${seg.y1}, ${seg.x2 + 36} ${seg.y2}, ${seg.x2} ${seg.y2}`
                : `M ${seg.x1} ${seg.y1} C ${(seg.x1 + seg.x2) / 2} ${seg.y1}, ${(seg.x1 + seg.x2) / 2} ${seg.y2}, ${seg.x2} ${seg.y2}`;
              return (
                <g key={seg.id}>
                  <path
                    d={d}
                    fill="none"
                    stroke={seg.stroke}
                    strokeWidth={3.2}
                    strokeOpacity={0.22}
                  />
                  <path
                    d={d}
                    fill="none"
                    stroke={seg.stroke}
                    strokeWidth={2.2}
                    strokeOpacity={0.92}
                    className="animate-dash-flow"
                  />
                  <circle cx={seg.x1} cy={seg.y1} r={4} fill={seg.stroke} />
                  <circle cx={seg.x2} cy={seg.y2} r={4} fill={seg.stroke} />
                </g>
              );
            })}
          </svg>
        )}

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {PIPELINE_COLUMNS.map((col) => {
            const rawItems = ALL_SERVICES.filter(
              (s) => col.layers.includes(s.layer) && matchesGlobalFilter(s)
            );

            // Auto-sort: Focused node first -> Directly connected nodes second -> Scenario nodes -> Others
            const sortedItems = [...rawItems].sort((a, b) => {
              const rank = (node: ServiceNode) => {
                if (node.id === focusedNode.id) return 0;
                if (connectedMap.has(node.id)) return 1;
                if (scenarioSet.has(node.id)) return 2;
                return 3;
              };
              return rank(a) - rank(b);
            });

            const visibleItems = onlyShowConnected
              ? sortedItems.filter(
                  (s) => s.id === focusedNode.id || connectedMap.has(s.id)
                )
              : sortedItems;

            return (
              <div
                key={col.id}
                className="flex flex-col rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-900/60"
              >
                {/* Column Header */}
                <div className="mb-3 border-b border-slate-200/80 pb-2.5 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded-md text-[11px] font-extrabold text-white ${col.accentBg}`}
                    >
                      {col.stepNum}
                    </span>
                    <h3 className="text-xs font-extrabold text-slate-900 sm:text-sm dark:text-white">
                      {col.title}
                    </h3>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                    {col.subtitle}
                  </p>
                </div>

                {/* Column Items */}
                <div className="space-y-2.5">
                  {visibleItems.length === 0 ? (
                    <div className="rounded-lg border border-dashed border-slate-200 px-3 py-6 text-center text-[11px] text-slate-400 dark:border-slate-800">
                      현재 선택한 "{focusedNode.name}"와 직접 연결된 항목 없음
                      <button
                        type="button"
                        onClick={() => setOnlyShowConnected(false)}
                        className="mt-1.5 block w-full font-bold text-blue-600 hover:underline dark:text-blue-400"
                      >
                        전체 항목 펼치기
                      </button>
                    </div>
                  ) : (
                    visibleItems.map((svc) => {
                      const isCenter = svc.id === focusedNode.id;
                      const conn = connectedMap.get(svc.id);
                      const isConnected = Boolean(conn);
                      const st = LAYER_STYLES[svc.layer];

                      return (
                        <div
                          key={svc.id}
                          ref={(el) => {
                            itemRefs.current[svc.id] = el;
                          }}
                          onClick={() => setFocusedId(svc.id)}
                          className={`relative z-10 cursor-pointer rounded-xl border bg-white p-2.5 transition dark:bg-slate-900 ${
                            isCenter
                              ? 'border-blue-600 ring-2 ring-blue-500/40 shadow-md'
                              : isConnected
                              ? 'border-emerald-500 ring-1 ring-emerald-500/30 shadow-sm'
                              : 'border-slate-200/80 opacity-50 hover:opacity-95 dark:border-slate-800'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-1">
                            <div className="flex items-center gap-1.5">
                              <span className={`h-2 w-2 shrink-0 rounded-full ${st.dot}`} />
                              <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                                {svc.name}
                              </span>
                            </div>
                            <div className="flex items-center gap-0.5">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onOpenDrawer(svc.id);
                                }}
                                title="상세·연혁 열기"
                                className="rounded p-0.5 text-slate-400 hover:bg-slate-100 hover:text-indigo-600 dark:hover:bg-slate-800"
                              >
                                <Info className="h-3.5 w-3.5" />
                              </button>
                              {svc.links[0] && (
                                <a
                                  href={svc.links[0].url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={(e) => e.stopPropagation()}
                                  title="공식 사이트 열기"
                                  className="rounded p-0.5 text-slate-400 hover:bg-slate-100 hover:text-blue-600 dark:hover:bg-slate-800"
                                >
                                  <ExternalLink className="h-3.5 w-3.5" />
                                </a>
                              )}
                            </div>
                          </div>

                          <p className="mt-0.5 line-clamp-1 text-[11px] text-slate-500 dark:text-slate-400">
                            {svc.koreanSub}
                          </p>

                          {isCenter && (
                            <span className="mt-1.5 inline-block rounded bg-blue-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                              기준 선택됨 (다른 카드 클릭 시 전환)
                            </span>
                          )}
                          {conn && !isCenter && (
                            <span
                              className="mt-1.5 inline-block rounded px-1.5 py-0.5 text-[10px] font-bold text-white"
                              style={{ backgroundColor: conn.stroke }}
                            >
                              ↔ {conn.label}
                            </span>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
