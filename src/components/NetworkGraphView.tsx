import React, { useMemo, useState } from 'react';
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Sparkles,
  ExternalLink,
  Info,
  Maximize2,
  Focus,
} from 'lucide-react';
import { EdgeRelationType, ScenarioPath } from '../types/ecosystem';
import { ALL_SERVICES, LAYERS_META, SERVICE_MAP } from '../data/services';
import { ECOSYSTEM_EDGES } from '../data/edges';
import { EDGE_TYPE_META, LAYER_STYLES } from '../utils/theme';

interface NetworkGraphViewProps {
  focusCenterId: string;
  onChangeFocusCenter: (id: string) => void;
  onOpenDrawer: (id: string) => void;
  activeScenario: ScenarioPath | null;
}

const HUB_PRESETS = [
  { id: 'model-gemini', label: 'Gemini 코어 모델' },
  { id: 'gemini-app', label: 'Gemini 앱' },
  { id: 'google-ai-studio', label: 'Google AI Studio' },
  { id: 'antigravity', label: 'Antigravity' },
  { id: 'gemini-enterprise-agent-platform', label: 'Agent Platform (구 Vertex AI)' },
  { id: 'google-flow', label: 'Google Flow' },
  { id: 'workspace-core', label: 'Workspace 제품군' },
  { id: 'firebase', label: 'Firebase' },
  { id: 'model-gemma', label: 'Gemma 오픈 모델' },
];

export const NetworkGraphView: React.FC<NetworkGraphViewProps> = ({
  focusCenterId,
  onChangeFocusCenter,
  onOpenDrawer,
  activeScenario,
}) => {
  const [mode, setMode] = useState<'ego' | 'full'>('ego');
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragOrigin, setDragOrigin] = useState({ x: 0, y: 0 });
  const [enabledEdgeTypes, setEnabledEdgeTypes] = useState<Record<EdgeRelationType, boolean>>({
    model_powers: true,
    api_sdk: true,
    cloud_infra: true,
    hierarchy: true,
    governance_billing: true,
    rebrand_merge: true,
  });

  const toggleEdgeType = (t: EdgeRelationType) => {
    setEnabledEdgeTypes((prev) => ({ ...prev, [t]: !prev[t] }));
  };

  const resetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const centerNode = SERVICE_MAP[focusCenterId] ?? SERVICE_MAP['model-gemini'];

  // Ego-centric 1~2 hop radial layout
  const egoGraph = useMemo(() => {
    const cx = 560;
    const cy = 360;
    const activeEdges = ECOSYSTEM_EDGES.filter((e) => enabledEdgeTypes[e.type]);

    const hop1Ids: string[] = [];
    activeEdges.forEach((e) => {
      if (e.source === centerNode.id && !hop1Ids.includes(e.target)) hop1Ids.push(e.target);
      if (e.target === centerNode.id && !hop1Ids.includes(e.source)) hop1Ids.push(e.source);
    });

    const hop2Ids: string[] = [];
    activeEdges.forEach((e) => {
      if (hop1Ids.includes(e.source) && e.target !== centerNode.id && !hop1Ids.includes(e.target)) {
        if (!hop2Ids.includes(e.target)) hop2Ids.push(e.target);
      }
      if (hop1Ids.includes(e.target) && e.source !== centerNode.id && !hop1Ids.includes(e.source)) {
        if (!hop2Ids.includes(e.source)) hop2Ids.push(e.source);
      }
    });

    const cappedHop2 = hop2Ids.slice(0, 18);
    const positions: Record<string, { x: number; y: number; ring: 0 | 1 | 2 }> = {
      [centerNode.id]: { x: cx, y: cy, ring: 0 },
    };

    const isDenseHub = hop1Ids.length > 9;
    hop1Ids.forEach((id, idx) => {
      const r1 = isDenseHub ? (idx % 2 === 0 ? 175 : 235) : 190;
      const angle = (2 * Math.PI * idx) / Math.max(1, hop1Ids.length) - Math.PI / 2;
      positions[id] = {
        x: cx + r1 * Math.cos(angle),
        y: cy + r1 * Math.sin(angle),
        ring: 1,
      };
    });

    const r2 = 330;
    cappedHop2.forEach((id, idx) => {
      const angle = (2 * Math.PI * idx) / Math.max(1, cappedHop2.length) - Math.PI / 3;
      positions[id] = {
        x: cx + r2 * Math.cos(angle),
        y: cy + r2 * Math.sin(angle),
        ring: 2,
      };
    });

    const visibleIds = new Set([centerNode.id, ...hop1Ids, ...cappedHop2]);
    const edges = activeEdges.filter(
      (e) => visibleIds.has(e.source) && visibleIds.has(e.target)
    );

    return {
      nodes: Array.from(visibleIds)
        .map((id) => ({ service: SERVICE_MAP[id], ...positions[id] }))
        .filter((n) => Boolean(n.service)),
      edges,
    };
  }, [centerNode, enabledEdgeTypes]);

  // Full Ecosystem 8-Row Band Layout
  const fullGraph = useMemo(() => {
    const positions: Record<string, { x: number; y: number }> = {};
    const width = 1360;
    LAYERS_META.forEach((layer, rowIdx) => {
      const items = ALL_SERVICES.filter((s) => s.layer === layer.id);
      const y = 70 + rowIdx * 120;
      items.forEach((item, colIdx) => {
        const step = (width - 140) / Math.max(1, items.length - 1);
        positions[item.id] = {
          x: items.length === 1 ? width / 2 : 70 + colIdx * step,
          y: y + (colIdx % 2 === 0 ? -12 : 12),
        };
      });
    });

    const scenarioSet = new Set<string>();
    activeScenario?.steps.forEach((st) => st.nodeIds.forEach((id) => scenarioSet.add(id)));

    const edges = ECOSYSTEM_EDGES.filter(
      (e) =>
        enabledEdgeTypes[e.type] &&
        positions[e.source] &&
        positions[e.target] &&
        (scenarioSet.size === 0 || (scenarioSet.has(e.source) && scenarioSet.has(e.target)))
    );

    return { positions, edges, scenarioSet };
  }, [enabledEdgeTypes, activeScenario]);

  const handleMouseDown = (e: React.MouseEvent<SVGSVGElement>) => {
    setIsDragging(true);
    setDragOrigin({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!isDragging) return;
    setPan({ x: e.clientX - dragOrigin.x, y: e.clientY - dragOrigin.y });
  };

  const handleMouseUp = () => setIsDragging(false);

  return (
    <div className="space-y-4">
      {/* Top Graph Controls */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setMode('ego');
                resetView();
              }}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                mode === 'ego'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              <Focus className="h-3.5 w-3.5" />
              <span>선택 서비스 중심 연결망 (1~2촌 포커스)</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('full');
                resetView();
              }}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                mode === 'full'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span>8대 계층 전체 네트워크 조망</span>
            </button>
          </div>

          {/* Zoom Controls */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(2.2, +(z + 0.2).toFixed(2)))}
              className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              title="확대"
            >
              <ZoomIn className="h-4 w-4" />
            </button>
            <span className="min-w-[46px] text-center text-xs font-bold text-slate-600 dark:text-slate-300">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.55, +(z - 0.2).toFixed(2)))}
              className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              title="축소"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={resetView}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>초기화</span>
            </button>
          </div>
        </div>

        {/* Hub Presets when in Ego Mode */}
        {mode === 'ego' && (
          <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-3 dark:border-slate-800">
            <span className="mr-1 text-xs font-bold text-slate-500 dark:text-slate-400">
              주요 허브 바로 선택:
            </span>
            {HUB_PRESETS.map((hub) => (
              <button
                key={hub.id}
                type="button"
                onClick={() => onChangeFocusCenter(hub.id)}
                className={`rounded-full px-2.5 py-1 text-xs font-semibold transition ${
                  focusCenterId === hub.id
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {hub.label}
              </button>
            ))}
          </div>
        )}

        {/* Relation Type Toggles */}
        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
            표시할 연결선 종류:
          </span>
          {(Object.keys(EDGE_TYPE_META) as EdgeRelationType[]).map((t) => {
            const meta = EDGE_TYPE_META[t];
            const active = enabledEdgeTypes[t];
            return (
              <button
                key={t}
                type="button"
                onClick={() => toggleEdgeType(t)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                  active
                    ? 'border-slate-300 bg-white text-slate-800 shadow-sm dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100'
                    : 'border-slate-200/60 bg-slate-50 text-slate-400 opacity-60 dark:border-slate-800 dark:bg-slate-900'
                }`}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: meta.stroke }}
                />
                <span>{meta.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Center Info Strip (Ego Mode) */}
      {mode === 'ego' && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-indigo-200/80 bg-indigo-50/60 px-4 py-3 dark:border-indigo-800/60 dark:bg-indigo-950/30">
          <div className="flex items-center gap-2.5">
            <Sparkles className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
            <div>
              <span className="text-sm font-extrabold text-slate-900 dark:text-white">
                현재 중심 허브: {centerNode.name}
              </span>
              <span className="ml-2 text-xs text-slate-600 dark:text-slate-300">
                — 주변 노드를 클릭하면 중심이 그 서비스로 이동하며 연결망을 따라 탐험할 수 있습니다.
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {centerNode.links[0] && (
              <a
                href={centerNode.links[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-slate-800 shadow-sm ring-1 ring-slate-200 hover:text-blue-600 dark:bg-slate-800 dark:text-slate-100 dark:ring-slate-700"
              >
                <span>공식 페이지</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            <button
              type="button"
              onClick={() => onOpenDrawer(centerNode.id)}
              className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-indigo-700"
            >
              <Info className="h-3.5 w-3.5" />
              <span>상세 설명·연혁 열기</span>
            </button>
          </div>
        </div>
      )}

      {/* Interactive SVG Canvas */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft dark:border-slate-800 dark:bg-slate-950">
        <svg
          viewBox={mode === 'ego' ? '0 0 1120 720' : '0 0 1360 1020'}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          className={`h-[660px] w-full select-none ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          <defs>
            <radialGradient id="egoCenterGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
            </radialGradient>
          </defs>

          <g transform={`translate(${pan.x}, ${pan.y}) scale(${zoom})`}>
            {mode === 'ego' ? (
              <>
                {/* Concentric guide rings */}
                <circle
                  cx={560}
                  cy={360}
                  r={195}
                  fill="none"
                  stroke="#cbd5e1"
                  strokeDasharray="4 6"
                  strokeOpacity={0.55}
                />
                <circle
                  cx={560}
                  cy={360}
                  r={325}
                  fill="none"
                  stroke="#cbd5e1"
                  strokeDasharray="3 7"
                  strokeOpacity={0.35}
                />
                <circle cx={560} cy={360} r={90} fill="url(#egoCenterGlow)" />

                {/* Edges */}
                {egoGraph.edges.map((edge) => {
                  const nA = egoGraph.nodes.find((n) => n.service.id === edge.source);
                  const nB = egoGraph.nodes.find((n) => n.service.id === edge.target);
                  if (!nA || !nB) return null;
                  const isDirect =
                    edge.source === centerNode.id || edge.target === centerNode.id;
                  const stroke = EDGE_TYPE_META[edge.type].stroke;
                  const mx = (nA.x + nB.x) / 2;
                  const my = (nA.y + nB.y) / 2;
                  return (
                    <g key={edge.id}>
                      <line
                        x1={nA.x}
                        y1={nA.y}
                        x2={nB.x}
                        y2={nB.y}
                        stroke={stroke}
                        strokeWidth={isDirect ? 2.4 : 1.1}
                        strokeOpacity={isDirect ? 0.85 : 0.28}
                        className={isDirect ? 'animate-dash-flow' : undefined}
                      />
                      {isDirect && (
                        <g transform={`translate(${mx}, ${my})`}>
                          <rect
                            x={-58}
                            y={-9}
                            width={116}
                            height={18}
                            rx={6}
                            fill="#ffffff"
                            fillOpacity={0.92}
                            stroke={stroke}
                            strokeWidth={0.8}
                          />
                          <text
                            textAnchor="middle"
                            dy={3.5}
                            fontSize={9.5}
                            fontWeight={600}
                            fill="#1e293b"
                          >
                            {edge.label.length > 14 ? edge.label.slice(0, 14) + '…' : edge.label}
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}

                {/* Nodes */}
                {egoGraph.nodes.map((n) => {
                  const style = LAYER_STYLES[n.service.layer];
                  const isCenter = n.ring === 0;
                  const r = isCenter ? 32 : n.ring === 1 ? 20 : 14;
                  return (
                    <g
                      key={n.service.id}
                      transform={`translate(${n.x}, ${n.y})`}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (isCenter) {
                          onOpenDrawer(n.service.id);
                        } else {
                          onChangeFocusCenter(n.service.id);
                        }
                      }}
                      className="cursor-pointer"
                    >
                      <circle
                        r={r + 4}
                        fill={style.hex}
                        fillOpacity={isCenter ? 0.25 : 0.12}
                      />
                      <circle
                        r={r}
                        fill={style.hex}
                        stroke="#ffffff"
                        strokeWidth={isCenter ? 3 : 2}
                      />
                      <text
                        y={r + 15}
                        textAnchor="middle"
                        fontSize={isCenter ? 13 : n.ring === 1 ? 11 : 9.5}
                        fontWeight={isCenter ? 800 : 700}
                        className="fill-slate-800 dark:fill-slate-100"
                      >
                        {n.service.name}
                      </text>
                    </g>
                  );
                })}
              </>
            ) : (
              <>
                {/* Horizontal Layer Bands */}
                {LAYERS_META.map((layer, idx) => {
                  const y = 70 + idx * 120;
                  const style = LAYER_STYLES[layer.id];
                  return (
                    <g key={layer.id}>
                      <rect
                        x={16}
                        y={y - 44}
                        width={1328}
                        height={88}
                        rx={14}
                        fill={style.hex}
                        fillOpacity={0.05}
                        stroke={style.hex}
                        strokeOpacity={0.2}
                      />
                      <text
                        x={30}
                        y={y - 24}
                        fontSize={11}
                        fontWeight={800}
                        fill={style.hex}
                      >
                        {layer.shortTitle}
                      </text>
                    </g>
                  );
                })}

                {/* Full Edges */}
                {fullGraph.edges.map((edge) => {
                  const p1 = fullGraph.positions[edge.source];
                  const p2 = fullGraph.positions[edge.target];
                  if (!p1 || !p2) return null;
                  const isFocus =
                    edge.source === focusCenterId || edge.target === focusCenterId;
                  return (
                    <line
                      key={edge.id}
                      x1={p1.x}
                      y1={p1.y}
                      x2={p2.x}
                      y2={p2.y}
                      stroke={EDGE_TYPE_META[edge.type].stroke}
                      strokeWidth={isFocus ? 2.5 : 1}
                      strokeOpacity={isFocus ? 0.9 : 0.25}
                    />
                  );
                })}

                {/* Full Nodes */}
                {ALL_SERVICES.map((svc) => {
                  const pos = fullGraph.positions[svc.id];
                  if (!pos) return null;
                  const style = LAYER_STYLES[svc.layer];
                  const isFocus = svc.id === focusCenterId;
                  const dimmed =
                    fullGraph.scenarioSet.size > 0 && !fullGraph.scenarioSet.has(svc.id);
                  return (
                    <g
                      key={svc.id}
                      transform={`translate(${pos.x}, ${pos.y})`}
                      opacity={dimmed ? 0.25 : 1}
                      onClick={(e) => {
                        e.stopPropagation();
                        onChangeFocusCenter(svc.id);
                        onOpenDrawer(svc.id);
                      }}
                      className="cursor-pointer"
                    >
                      <circle
                        r={isFocus ? 13 : 9}
                        fill={style.hex}
                        stroke="#ffffff"
                        strokeWidth={2}
                      />
                      <text
                        y={21}
                        textAnchor="middle"
                        fontSize={9}
                        fontWeight={700}
                        className="fill-slate-700 dark:fill-slate-200"
                      >
                        {svc.name.length > 13 ? svc.name.slice(0, 12) + '…' : svc.name}
                      </text>
                    </g>
                  );
                })}
              </>
            )}
          </g>
        </svg>
      </div>
    </div>
  );
};
