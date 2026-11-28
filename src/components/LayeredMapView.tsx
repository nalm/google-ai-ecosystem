import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ExternalLink,
  Sparkles,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  Eye,
  EyeOff,
  Pin,
  Minimize2,
  Maximize2,
  Info,
  X,
  Link2,
} from 'lucide-react';
import { AudienceTag, LayerId, ScenarioPath, ServiceNode } from '../types/ecosystem';
import { ALL_SERVICES, LAYERS_META, SERVICE_MAP } from '../data/services';
import { ECOSYSTEM_EDGES } from '../data/edges';
import { EDGE_TYPE_META, LAYER_STYLES, STATUS_META } from '../utils/theme';
import { ConnectionDock } from './ConnectionDock';

interface LayeredMapViewProps {
  searchQuery: string;
  selectedAudience: AudienceTag | 'ALL';
  onlyAddedIn2026: boolean;
  activeScenario: ScenarioPath | null;
  selectedServiceId: string | null;
  onSelectService: (id: string) => void;
}

interface DrawnLine {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  stroke: string;
  label: string;
}

const VALUE_FLOW_STEPS = [
  { step: 1, title: '질문 / 아이디어', sub: 'Gemini 앱', id: 'gemini-app', color: 'bg-blue-600' },
  { step: 2, title: '자료 분석·연구', sub: 'Gemini Notebook', id: 'gemini-notebook', color: 'bg-emerald-600' },
  { step: 3, title: '실험 / 프로토타입', sub: 'Google AI Studio', id: 'google-ai-studio', color: 'bg-violet-600' },
  { step: 4, title: '에이전트 개발·실행', sub: 'Antigravity', id: 'antigravity', color: 'bg-orange-500' },
  { step: 5, title: '배포 / 데이터 운영', sub: 'Google Cloud · Firebase', id: 'google-cloud', color: 'bg-cyan-600' },
  { step: 6, title: '전사 조직 확장', sub: 'Gemini Enterprise', id: 'gemini-enterprise-app', color: 'bg-indigo-600' },
];

const DISPLAY_LAYER_ORDER: LayerId[] = [
  'apps',
  'devtools',
  'apis',
  'models',
  'cloud',
  'labs',
  'governance',
  'sunset',
];

export const LayeredMapView: React.FC<LayeredMapViewProps> = ({
  searchQuery,
  selectedAudience,
  onlyAddedIn2026,
  activeScenario,
  selectedServiceId,
  onSelectService,
}) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [pinnedId, setPinnedId] = useState<string | null>(null);
  const [spotlightCompact, setSpotlightCompact] = useState<boolean>(true);
  const [flashedCardId, setFlashedCardId] = useState<string | null>(null);
  const [showSpotlightHero, setShowSpotlightHero] = useState(true);
  const [showOverlayLines, setShowOverlayLines] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Record<string, HTMLElement | null>>({});
  const [lines, setLines] = useState<DrawnLine[]>([]);

  // Active focus prioritizes pinned service so scrolling never loses the connection lines;
  // when nothing is pinned, hover previews connections immediately.
  const focusNodeId = pinnedId ?? hoveredId;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !selectedServiceId && pinnedId) {
        setPinnedId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [pinnedId, selectedServiceId]);

  // Precompute neighbor list per service for instant inline connection badges/popovers
  const neighborsByService = useMemo(() => {
    const map: Record<
      string,
      { target: ServiceNode; label: string; edgeStroke: string }[]
    > = {};
    ALL_SERVICES.forEach((s) => {
      map[s.id] = [];
    });
    ECOSYSTEM_EDGES.forEach((e) => {
      const src = SERVICE_MAP[e.source];
      const tgt = SERVICE_MAP[e.target];
      if (!src || !tgt) return;
      const stroke = EDGE_TYPE_META[e.type].stroke;
      if (!map[src.id].some((x) => x.target.id === tgt.id)) {
        map[src.id].push({ target: tgt, label: e.label, edgeStroke: stroke });
      }
      if (!map[tgt.id].some((x) => x.target.id === src.id)) {
        map[tgt.id].push({ target: src, label: e.label, edgeStroke: stroke });
      }
    });
    return map;
  }, []);

  const scenarioStepMap = useMemo(() => {
    const map: Record<string, number> = {};
    if (!activeScenario) return map;
    activeScenario.steps.forEach((st) => {
      st.nodeIds.forEach((nid) => {
        if (!map[nid]) map[nid] = st.stepNum;
      });
    });
    return map;
  }, [activeScenario]);

  const connectedFocusSet = useMemo(() => {
    if (!focusNodeId) return null;
    const set = new Set<string>([focusNodeId]);
    ECOSYSTEM_EDGES.forEach((e) => {
      if (e.source === focusNodeId) set.add(e.target);
      if (e.target === focusNodeId) set.add(e.source);
    });
    return set;
  }, [focusNodeId]);

  const connectedPinSet = useMemo(() => {
    if (!pinnedId) return null;
    const set = new Set<string>([pinnedId]);
    ECOSYSTEM_EDGES.forEach((e) => {
      if (e.source === pinnedId) set.add(e.target);
      if (e.target === pinnedId) set.add(e.source);
    });
    const pinnedSvc = SERVICE_MAP[pinnedId];
    if (pinnedSvc?.parentServiceId) set.add(pinnedSvc.parentServiceId);
    return set;
  }, [pinnedId]);

  const isCompactSpotlightActive = Boolean(pinnedId && spotlightCompact && connectedPinSet);

  const matchesFilter = useCallback(
    (s: ServiceNode) => {
      if (isCompactSpotlightActive && connectedPinSet) {
        return connectedPinSet.has(s.id);
      }
      if (selectedAudience !== 'ALL' && !s.audiences.includes(selectedAudience)) {
        return false;
      }
      if (onlyAddedIn2026 && !s.isAddedInUpdate) {
        return false;
      }
      const q = searchQuery.trim().toLowerCase();
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.koreanSub.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q) ||
        s.badges.some((b) => b.toLowerCase().includes(q)) ||
        s.formerNames.some((fn) => fn.toLowerCase().includes(q))
      );
    },
    [isCompactSpotlightActive, connectedPinSet, selectedAudience, onlyAddedIn2026, searchQuery]
  );

  const recomputeLines = useCallback(() => {
    if (!showOverlayLines || !containerRef.current) {
      setLines([]);
      return;
    }
    const containerRect = containerRef.current.getBoundingClientRect();
    const relevantEdges = focusNodeId
      ? ECOSYSTEM_EDGES.filter((e) => e.source === focusNodeId || e.target === focusNodeId)
      : activeScenario
      ? ECOSYSTEM_EDGES.filter(
          (e) => scenarioStepMap[e.source] !== undefined && scenarioStepMap[e.target] !== undefined
        )
      : [];

    const computed: DrawnLine[] = [];
    relevantEdges.forEach((edge) => {
      const elA = cardRefs.current[edge.source];
      const elB = cardRefs.current[edge.target];
      if (!elA || !elB) return;
      const rA = elA.getBoundingClientRect();
      const rB = elB.getBoundingClientRect();
      if (rA.width === 0 || rB.width === 0) return;
      computed.push({
        id: edge.id,
        x1: rA.left - containerRect.left + rA.width / 2,
        y1: rA.top - containerRect.top + rA.height / 2,
        x2: rB.left - containerRect.left + rB.width / 2,
        y2: rB.top - containerRect.top + rB.height / 2,
        stroke: EDGE_TYPE_META[edge.type].stroke,
        label: edge.label,
      });
    });
    setLines(computed);
  }, [showOverlayLines, focusNodeId, activeScenario, scenarioStepMap]);

  useEffect(() => {
    const raf = requestAnimationFrame(recomputeLines);
    window.addEventListener('resize', recomputeLines);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', recomputeLines);
    };
  }, [
    recomputeLines,
    isCompactSpotlightActive,
    pinnedId,
    hoveredId,
    searchQuery,
    selectedAudience,
    onlyAddedIn2026,
  ]);

  const handleJumpToCard = useCallback((targetId: string) => {
    const el = cardRefs.current[targetId];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setFlashedCardId(targetId);
      window.setTimeout(() => {
        setFlashedCardId((curr) => (curr === targetId ? null : curr));
      }, 1800);
    }
  }, []);

  const togglePinCard = useCallback((id: string) => {
    setPinnedId((prev) => (prev === id ? null : id));
  }, []);

  const heroServices = useMemo(
    () =>
      ALL_SERVICES.filter((s) => s.heroRank !== undefined).sort(
        (a, b) => (a.heroRank ?? 99) - (b.heroRank ?? 99)
      ),
    []
  );

  const heroGradient: Record<number, string> = {
    1: 'from-blue-600 to-sky-500 border-blue-200 dark:border-blue-800',
    2: 'from-emerald-600 to-teal-500 border-emerald-200 dark:border-emerald-800',
    3: 'from-violet-600 to-purple-500 border-violet-200 dark:border-violet-800',
    4: 'from-orange-500 to-amber-500 border-orange-200 dark:border-orange-800',
  };

  const pinnedService = pinnedId ? SERVICE_MAP[pinnedId] ?? null : null;

  return (
    <div className={`space-y-5 ${pinnedId ? 'pb-28' : ''}`}>
      {/* Top Infographic Overview Banner (auto-hides during Spotlight Compact Mode for 1-screen focus) */}
      {!isCompactSpotlightActive && (
        <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-soft sm:p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <h2 className="text-sm font-extrabold text-slate-900 sm:text-base dark:text-white">
                핵심 진입점 4대 축 & 아이디어에서 조직 확장까지 6단계 흐름
              </h2>
              <span className="hidden text-xs text-slate-500 sm:inline dark:text-slate-400">
                (전체 {ALL_SERVICES.length}개 항목 상세 계층 맵은 바로 아래에 이어집니다)
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSpotlightCompact((v) => !v)}
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                  spotlightCompact
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                    : 'border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
                title="카드를 클릭해 핀 고정할 때 연결된 서비스들만 한 화면으로 자동 압축할지 선택합니다"
              >
                {spotlightCompact ? (
                  <Minimize2 className="h-3.5 w-3.5" />
                ) : (
                  <Maximize2 className="h-3.5 w-3.5" />
                )}
                <span>클릭 시 스포트라이트 압축 {spotlightCompact ? '자동 ON' : 'OFF'}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowOverlayLines((v) => !v)}
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                  showOverlayLines
                    ? 'border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-800 dark:bg-violet-950/50 dark:text-violet-300'
                    : 'border-slate-200 bg-slate-50 text-slate-500 dark:border-slate-700 dark:bg-slate-800'
                }`}
              >
                {showOverlayLines ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                <span>연결선 {showOverlayLines ? '켜짐' : '꺼짐'}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowSpotlightHero((v) => !v)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <span>{showSpotlightHero ? '요약 카드 접기' : '요약 카드 펼치기'}</span>
                {showSpotlightHero ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
              </button>
            </div>
          </div>

          {showSpotlightHero && (
            <div className="mt-4 space-y-4">
              {/* 4 Hero Pillar Cards */}
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
                {heroServices.map((hero) => {
                  const rank = hero.heroRank ?? 1;
                  return (
                    <div
                      key={hero.id}
                      onClick={() => togglePinCard(hero.id)}
                      className="group cursor-pointer overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-50/50 transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-700/80 dark:bg-slate-800/60"
                    >
                      <div className={`bg-gradient-to-r ${heroGradient[rank]} px-4 py-2.5 text-white`}>
                        <div className="flex items-center justify-between">
                          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-white/25 text-xs font-black">
                            {rank}
                          </span>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onSelectService(hero.id);
                              }}
                              className="inline-flex items-center gap-1 rounded-md bg-white/20 px-2 py-0.5 text-[11px] font-semibold text-white hover:bg-white/30"
                            >
                              <Info className="h-3 w-3" />
                              <span>상세</span>
                            </button>
                            <a
                              href={hero.links[0]?.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1 rounded-md bg-white/20 px-2 py-0.5 text-[11px] font-semibold text-white hover:bg-white/30"
                            >
                              <span>열기</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          </div>
                        </div>
                        <h3 className="mt-1.5 text-base font-extrabold">{hero.name}</h3>
                        <p className="text-xs text-white/90">{hero.koreanSub}</p>
                      </div>
                      <div className="p-3.5">
                        <p className="line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                          {hero.summary}
                        </p>
                        <div className="mt-2 flex items-center justify-between text-[11px] font-medium text-slate-400">
                          <span>{hero.formerNames[0] ? `구 명칭: ${hero.formerNames[0]}` : ''}</span>
                          <span className="font-bold text-blue-600 dark:text-blue-400">
                            클릭해 연결 모아보기 →
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* 6-Step Value Chain Bar */}
              <div className="rounded-xl border border-slate-200/80 bg-slate-50/90 p-3 dark:border-slate-800 dark:bg-slate-950/60">
                <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  아이디어에서 실제 가치까지 (클릭 시 해당 서비스 연결 스포트라이트)
                </div>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
                  {VALUE_FLOW_STEPS.map((item, idx) => (
                    <button
                      key={item.step}
                      type="button"
                      onClick={() => togglePinCard(item.id)}
                      className="group relative flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-white px-3 py-2 text-left transition hover:border-blue-400 hover:shadow-sm dark:border-slate-700 dark:bg-slate-800"
                    >
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold text-white ${item.color}`}
                      >
                        {item.step}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-xs font-bold text-slate-900 dark:text-white">
                          {item.title}
                        </div>
                        <div className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                          {item.sub}
                        </div>
                      </div>
                      {idx < VALUE_FLOW_STEPS.length - 1 && (
                        <ArrowRight className="hidden h-3.5 w-3.5 shrink-0 text-slate-300 xl:block" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Spotlight Compact Mode Active Banner */}
      {isCompactSpotlightActive && pinnedService && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-emerald-500/80 bg-emerald-50/90 px-4 py-3 shadow-md dark:border-emerald-600 dark:bg-emerald-950/40">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1 text-xs font-extrabold text-white">
              <Minimize2 className="h-3.5 w-3.5" />
              스포트라이트 압축 모드
            </span>
            <div className="text-xs sm:text-sm">
              <strong className="font-extrabold text-slate-900 dark:text-white">
                {pinnedService.name}
              </strong>
              <span className="ml-1.5 text-slate-700 dark:text-slate-200">
                와(과) 직접 연결된 타 계층 항목 <strong>{(connectedPinSet?.size ?? 1) - 1}개</strong>만 한 화면에 모았습니다.
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSpotlightCompact(false)}
              className="inline-flex items-center gap-1 rounded-xl border border-emerald-300 bg-white px-3 py-1.5 text-xs font-bold text-emerald-800 hover:bg-emerald-100 dark:border-emerald-700 dark:bg-slate-900 dark:text-emerald-200"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span>핀 유지한 채 전체 97개 펼치기</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectService(pinnedService.id)}
              className="inline-flex items-center gap-1 rounded-xl bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-indigo-700"
            >
              <Info className="h-3.5 w-3.5" />
              <span>상세·연혁 패널</span>
            </button>
            <button
              type="button"
              onClick={() => setPinnedId(null)}
              className="inline-flex items-center gap-1 rounded-xl bg-slate-900 px-3 py-1.5 text-xs font-bold text-white hover:bg-slate-700 dark:bg-white dark:text-slate-900"
            >
              <X className="h-3.5 w-3.5" />
              <span>압축·핀 해제</span>
            </button>
          </div>
        </div>
      )}

      {/* Interaction Guide + Edge Legend Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-white/90 px-4 py-2.5 text-xs dark:border-slate-800 dark:bg-slate-900/80">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1 font-extrabold text-blue-700 dark:text-blue-300">
            <Pin className="h-3.5 w-3.5" />
            카드 클릭 = 연결 핀 고정·모아보기 / 우측 [상세] 버튼 = 연혁·공식링크 패널:
          </span>
          {(Object.keys(EDGE_TYPE_META) as (keyof typeof EDGE_TYPE_META)[]).map((k) => (
            <span
              key={k}
              className="inline-flex items-center gap-1.5 text-[11px] text-slate-600 dark:text-slate-300"
            >
              <span
                className="inline-block h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: EDGE_TYPE_META[k].stroke }}
              />
              {EDGE_TYPE_META[k].label}
            </span>
          ))}
        </div>
        <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
          ＋ 배지 = 2026.11 보완 및 과학/엣지 확장 항목
        </span>
      </div>

      {/* Main 8-Layer Architecture Stack with SVG Connection Overlay */}
      <div ref={containerRef} className="relative space-y-5">
        {showOverlayLines && lines.length > 0 && (
          <svg
            className="pointer-events-none absolute inset-0 z-[5] h-full w-full overflow-visible"
            aria-hidden="true"
          >
            {lines.map((line) => {
              const dy = Math.abs(line.y2 - line.y1);
              const ctrlOffset = Math.max(40, dy * 0.42);
              const c1y = line.y1 + (line.y2 >= line.y1 ? ctrlOffset : -ctrlOffset);
              const c2y = line.y2 + (line.y2 >= line.y1 ? -ctrlOffset : ctrlOffset);
              const d = `M ${line.x1} ${line.y1} C ${line.x1} ${c1y}, ${line.x2} ${c2y}, ${line.x2} ${line.y2}`;
              return (
                <g key={line.id}>
                  <path
                    d={d}
                    fill="none"
                    stroke={line.stroke}
                    strokeWidth={3.5}
                    strokeOpacity={0.25}
                  />
                  <path
                    d={d}
                    fill="none"
                    stroke={line.stroke}
                    strokeWidth={2.2}
                    strokeOpacity={0.9}
                    className="animate-dash-flow"
                  />
                </g>
              );
            })}
          </svg>
        )}

        {DISPLAY_LAYER_ORDER.map((layerId) => {
          const meta = LAYERS_META.find((l) => l.id === layerId)!;
          const style = LAYER_STYLES[layerId];
          const layerServices = ALL_SERVICES.filter(
            (s) => s.layer === layerId && matchesFilter(s)
          );

          if (layerServices.length === 0) return null;

          const subGroups: { name: string; items: ServiceNode[] }[] = [];
          layerServices.forEach((svc) => {
            let grp = subGroups.find((g) => g.name === svc.subGroup);
            if (!grp) {
              grp = { name: svc.subGroup, items: [] };
              subGroups.push(grp);
            }
            grp.items.push(svc);
          });

          return (
            <section
              key={layerId}
              className={`relative rounded-2xl border ${style.border} ${style.bgSoft} p-4 sm:p-5`}
            >
              {/* Layer Section Header */}
              <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-lg text-xs font-extrabold text-white shadow-sm ${style.headerBg}`}
                  >
                    {meta.number}
                  </span>
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                      {meta.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400">{meta.subtitle}</p>
                  </div>
                </div>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${style.badgeBg}`}>
                  {layerServices.length}개 항목
                </span>
              </div>

              {/* Subgroups inside Layer */}
              <div className="space-y-4">
                {subGroups.map((grp) => (
                  <div key={grp.name}>
                    <div className="mb-2 flex items-center gap-2">
                      <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
                      <h4 className="text-xs font-bold uppercase tracking-wide text-slate-600 dark:text-slate-300">
                        {grp.name}
                      </h4>
                    </div>

                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                      {grp.items.map((svc) => {
                        const scenarioStep = scenarioStepMap[svc.id];
                        const isScenarioDimmed =
                          !isCompactSpotlightActive &&
                          activeScenario !== null &&
                          scenarioStep === undefined;
                        const isFocusHighlighted =
                          connectedFocusSet !== null && connectedFocusSet.has(svc.id);
                        const isFocusDimmed =
                          !isCompactSpotlightActive &&
                          !activeScenario &&
                          connectedFocusSet !== null &&
                          !connectedFocusSet.has(svc.id);

                        const isPinned = svc.id === pinnedId;
                        const isHovered = svc.id === hoveredId;
                        const isFlashed = svc.id === flashedCardId;

                        const parentNode = svc.parentServiceId
                          ? SERVICE_MAP[svc.parentServiceId]
                          : null;
                        const statusMeta = STATUS_META[svc.status];
                        const neighbors = neighborsByService[svc.id] ?? [];
                        const relationFromPinned =
                          pinnedId && svc.id !== pinnedId
                            ? neighbors.find((n) => n.target.id === pinnedId) ?? null
                            : null;
                        const showInlineConnections =
                          neighbors.length > 0 && (isPinned || isHovered);

                        return (
                          <div
                            key={svc.id}
                            ref={(el) => {
                              cardRefs.current[svc.id] = el;
                            }}
                            onMouseEnter={() => setHoveredId(svc.id)}
                            onMouseLeave={() => setHoveredId(null)}
                            onClick={() => togglePinCard(svc.id)}
                            className={`group relative z-10 flex cursor-pointer flex-col justify-between rounded-xl border bg-white p-3.5 transition-all duration-150 dark:bg-slate-900 ${
                              isFlashed
                                ? 'border-amber-500 ring-4 ring-amber-400/60 shadow-lg scale-[1.02]'
                                : isPinned
                                ? 'border-blue-600 ring-2 ring-blue-500/45 shadow-md -translate-y-0.5'
                                : isHovered
                                ? 'border-blue-400 ring-2 ring-blue-400/25 shadow-md'
                                : scenarioStep !== undefined
                                ? 'border-blue-500 ring-2 ring-blue-500/30 shadow-md'
                                : isFocusHighlighted
                                ? 'border-emerald-500 ring-2 ring-emerald-500/25 shadow-sm'
                                : 'border-slate-200/90 hover:border-slate-300 hover:shadow-sm dark:border-slate-800 dark:hover:border-slate-700'
                            } ${
                              isScenarioDimmed || isFocusDimmed ? 'opacity-35' : 'opacity-100'
                            }`}
                          >
                            {/* Pinned Badge */}
                            {isPinned && (
                              <span className="absolute -left-2 -top-2 z-30 inline-flex items-center gap-1 rounded-full bg-blue-600 px-2 py-0.5 text-[10px] font-extrabold text-white shadow">
                                <Pin className="h-2.5 w-2.5" />
                                기준 핀 고정됨
                              </span>
                            )}

                            {/* Direct Relationship Pill from Pinned Service (clear, zero-overlap label!) */}
                            {relationFromPinned && (
                              <div className="mb-2">
                                <span
                                  className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-extrabold text-white shadow-sm"
                                  style={{ backgroundColor: relationFromPinned.edgeStroke }}
                                >
                                  ↔ {relationFromPinned.label}
                                </span>
                              </div>
                            )}

                            {/* Scenario Step Pill */}
                            {scenarioStep !== undefined && (
                              <span className="absolute -right-2 -top-2 z-30 inline-flex items-center gap-1 rounded-full bg-blue-600 px-2 py-0.5 text-[10px] font-extrabold text-white shadow">
                                STEP {scenarioStep}
                              </span>
                            )}

                            <div>
                              {/* Top Badges + Detail & External Link Buttons */}
                              <div className="mb-1.5 flex items-start justify-between gap-1.5">
                                <div className="flex flex-wrap items-center gap-1">
                                  {svc.isAddedInUpdate && (
                                    <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-extrabold text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200">
                                      ＋
                                    </span>
                                  )}
                                  {svc.status !== 'active' && (
                                    <span
                                      className={`rounded border px-1.5 py-0.5 text-[10px] font-semibold ${statusMeta.className}`}
                                    >
                                      {statusMeta.label}
                                    </span>
                                  )}
                                  {parentNode && (
                                    <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                                      ↳ {parentNode.name.replace(' 핵심 앱 묶음', '')} 소속
                                    </span>
                                  )}
                                </div>

                                <div className="flex shrink-0 items-center gap-1">
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      onSelectService(svc.id);
                                    }}
                                    title="우측 슬라이드 패널에서 상세 설명·연혁 보기"
                                    className="inline-flex items-center gap-0.5 rounded-md border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[10px] font-bold text-slate-600 transition hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                                  >
                                    <span>상세</span>
                                  </button>
                                  {svc.links[0] && (
                                    <a
                                      href={svc.links[0].url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      onClick={(e) => e.stopPropagation()}
                                      title={`${svc.links[0].label} (새 탭)`}
                                      className="rounded-md p-1 text-slate-400 transition hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-slate-800 dark:hover:text-blue-400"
                                    >
                                      <ExternalLink className="h-3.5 w-3.5" />
                                    </a>
                                  )}
                                </div>
                              </div>

                              {/* Title & Subtitle */}
                              <h5 className="text-sm font-extrabold text-slate-900 group-hover:text-blue-600 dark:text-slate-100 dark:group-hover:text-blue-400">
                                {svc.name}
                              </h5>
                              <p className="mt-0.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                                {svc.koreanSub}
                              </p>
                              <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                                {svc.summary}
                              </p>
                            </div>

                            {/* Inline Connection Summary Box (no need to trace long off-screen lines!) */}
                            {showInlineConnections && (
                              <div className="mt-2.5 rounded-lg border border-blue-200/80 bg-blue-50/55 p-2 dark:border-blue-800/60 dark:bg-blue-950/30">
                                <div className="mb-1 flex items-center justify-between text-[10px] font-extrabold text-blue-800 dark:text-blue-300">
                                  <span className="inline-flex items-center gap-1">
                                    <Link2 className="h-3 w-3" />
                                    연결된 서비스 요약 ({neighbors.length}개)
                                  </span>
                                  <span className="font-normal text-blue-600/80 dark:text-blue-300/70">
                                    칩 클릭 시 이동
                                  </span>
                                </div>
                                <div className="flex flex-wrap gap-1">
                                  {neighbors.slice(0, 8).map(({ target, label }) => {
                                    const tStyle = LAYER_STYLES[target.layer];
                                    return (
                                      <button
                                        key={target.id}
                                        type="button"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          if (!pinnedId) {
                                            setPinnedId(svc.id);
                                          }
                                          if (isCompactSpotlightActive) {
                                            setPinnedId(target.id);
                                          } else {
                                            handleJumpToCard(target.id);
                                          }
                                        }}
                                        title={`${label} — 클릭 시 이동/기준 전환`}
                                        className="inline-flex items-center gap-1 rounded bg-white px-1.5 py-0.5 text-[10px] font-bold text-slate-800 shadow-sm ring-1 ring-slate-200 hover:ring-blue-400 dark:bg-slate-900 dark:text-slate-100 dark:ring-slate-700"
                                      >
                                        <span className={`h-1.5 w-1.5 rounded-full ${tStyle.dot}`} />
                                        <span>{target.name}</span>
                                      </button>
                                    );
                                  })}
                                  {neighbors.length > 8 && (
                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        onSelectService(svc.id);
                                      }}
                                      className="rounded bg-blue-100 px-1.5 py-0.5 text-[10px] font-bold text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                                    >
                                      +{neighbors.length - 8}개 더보기
                                    </button>
                                  )}
                                </div>
                              </div>
                            )}

                            {/* Former Name / Connection Count Footer */}
                            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-1 border-t border-slate-100 pt-2 dark:border-slate-800">
                              <div className="flex flex-wrap items-center gap-1">
                                {svc.formerNames.slice(0, 1).map((fn) => (
                                  <span
                                    key={fn}
                                    className="rounded bg-amber-50 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800 ring-1 ring-inset ring-amber-200/80 dark:bg-amber-950/40 dark:text-amber-300 dark:ring-amber-800/60"
                                  >
                                    구 {fn}
                                  </span>
                                ))}
                                {svc.formerNames.length === 0 &&
                                  svc.badges.slice(0, 1).map((b) => (
                                    <span
                                      key={b}
                                      className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                                    >
                                      {b}
                                    </span>
                                  ))}
                              </div>

                              {neighbors.length > 0 && !showInlineConnections && (
                                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-400 group-hover:text-blue-600 dark:text-slate-500">
                                  <Link2 className="h-3 w-3" />
                                  연결 {neighbors.length}
                                </span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {/* Floating Bottom Connection Jump Dock when a card is pinned */}
      <ConnectionDock
        pinnedServiceId={pinnedId}
        spotlightCompact={spotlightCompact}
        onToggleSpotlightCompact={() => setSpotlightCompact((v) => !v)}
        onJumpToCard={(targetId) => {
          if (spotlightCompact) {
            setSpotlightCompact(false);
            window.setTimeout(() => handleJumpToCard(targetId), 120);
          } else {
            handleJumpToCard(targetId);
          }
        }}
        onSwitchPin={(targetId) => setPinnedId(targetId)}
        onOpenDrawer={(id) => onSelectService(id)}
        onClearPin={() => setPinnedId(null)}
      />
    </div>
  );
};
