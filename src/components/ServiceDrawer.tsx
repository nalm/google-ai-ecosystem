import React, { useMemo } from 'react';
import {
  X,
  ExternalLink,
  AlertTriangle,
  History,
  GitBranch,
  Layers,
  ArrowUpRight,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { EdgeRelationType, ServiceNode } from '../types/ecosystem';
import { ALL_SERVICES, LAYERS_META, SERVICE_MAP } from '../data/services';
import { ECOSYSTEM_EDGES } from '../data/edges';
import { EDGE_TYPE_META, LAYER_STYLES, STATUS_META } from '../utils/theme';

interface ServiceDrawerProps {
  serviceId: string | null;
  onClose: () => void;
  onSelectService: (id: string) => void;
  onJumpToNetwork: (id: string) => void;
}

export const ServiceDrawer: React.FC<ServiceDrawerProps> = ({
  serviceId,
  onClose,
  onSelectService,
  onJumpToNetwork,
}) => {
  const service: ServiceNode | null = serviceId ? SERVICE_MAP[serviceId] ?? null : null;

  const relatedData = useMemo(() => {
    if (!service) return null;
    const parent = service.parentServiceId ? SERVICE_MAP[service.parentServiceId] : null;
    const children = ALL_SERVICES.filter((s) => s.parentServiceId === service.id);
    const replacements = (service.replacedByIds ?? [])
      .map((id) => SERVICE_MAP[id])
      .filter(Boolean);

    const connectedEdges = ECOSYSTEM_EDGES.filter(
      (e) => e.source === service.id || e.target === service.id
    );

    const groupedByType: Record<
      EdgeRelationType,
      { other: ServiceNode; direction: 'incoming' | 'outgoing'; label: string }[]
    > = {
      model_powers: [],
      api_sdk: [],
      cloud_infra: [],
      hierarchy: [],
      governance_billing: [],
      rebrand_merge: [],
    };

    connectedEdges.forEach((edge) => {
      const isSource = edge.source === service.id;
      const otherId = isSource ? edge.target : edge.source;
      const other = SERVICE_MAP[otherId];
      if (!other) return;
      groupedByType[edge.type].push({
        other,
        direction: isSource ? 'outgoing' : 'incoming',
        label: edge.label,
      });
    });

    return { parent, children, replacements, groupedByType, totalEdges: connectedEdges.length };
  }, [service]);

  if (!service || !relatedData) return null;

  const layerMeta = LAYERS_META.find((l) => l.id === service.layer)!;
  const layerStyle = LAYER_STYLES[service.layer];
  const statusMeta = STATUS_META[service.status];

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/35 backdrop-blur-[2px] transition-opacity">
      <div
        className="fixed inset-0"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className="relative z-10 flex h-full w-full max-w-xl flex-col overflow-hidden border-l border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900">
        {/* Colored Top Header */}
        <div className={`${layerStyle.headerBg} px-6 py-5 text-white`}>
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="rounded-md bg-white/20 px-2 py-0.5 text-xs font-bold backdrop-blur-sm">
                {layerMeta.shortTitle} · {service.subGroup}
              </span>
              {service.isAddedInUpdate && (
                <span className="rounded-md bg-emerald-400/30 px-2 py-0.5 text-xs font-bold text-white ring-1 ring-white/40">
                  ＋ 2026 보완·확장
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg bg-white/15 p-1.5 text-white transition hover:bg-white/25"
              aria-label="상세 패널 닫기"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight">{service.name}</h2>
          <p className="mt-1 text-sm text-white/90">{service.koreanSub}</p>

          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-0.5 text-xs font-bold text-slate-900">
              <span className={`h-2 w-2 rounded-full ${statusMeta.dotClass}`} />
              {statusMeta.label}
            </span>
            {service.badges.map((badge) => (
              <span
                key={badge}
                className="rounded-full bg-black/20 px-2.5 py-0.5 text-xs font-medium text-white"
              >
                {badge}
              </span>
            ))}
            {service.audiences.map((aud) => (
              <span
                key={aud}
                className="rounded-full border border-white/30 px-2 py-0.5 text-[11px] text-white/90"
              >
                #{aud}
              </span>
            ))}
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 space-y-5 overflow-y-auto p-6">
          {/* Official External Links */}
          <div className="flex flex-wrap gap-2">
            {service.links.map((link) => (
              <a
                key={link.url + link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-blue-700"
              >
                <span>{link.label}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ))}
            <button
              type="button"
              onClick={() => onJumpToNetwork(service.id)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <GitBranch className="h-3.5 w-3.5 text-violet-500" />
              <span>이 서비스 중심 관계도로 보기</span>
            </button>
          </div>

          {/* Former Names / Aliases */}
          {service.formerNames.length > 0 && (
            <div className="rounded-xl border border-amber-200/90 bg-amber-50/70 p-3.5 dark:border-amber-800/60 dark:bg-amber-950/25">
              <div className="text-xs font-bold text-amber-900 dark:text-amber-300">
                이전 명칭 · 흡수된 구 브랜드
              </div>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {service.formerNames.map((fn) => (
                  <span
                    key={fn}
                    className="rounded-md bg-white px-2.5 py-1 text-xs font-semibold text-amber-900 shadow-sm ring-1 ring-amber-200 dark:bg-slate-900 dark:text-amber-200 dark:ring-amber-800"
                  >
                    구 {fn}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Sunset / Replacement Callout */}
          {relatedData.replacements.length > 0 && (
            <div className="rounded-xl border border-rose-200 bg-rose-50/80 p-3.5 dark:border-rose-800/70 dark:bg-rose-950/30">
              <div className="text-xs font-bold text-rose-800 dark:text-rose-300">
                전환 · 통합 후속 서비스 바로가기
              </div>
              <p className="mt-0.5 text-xs text-rose-700/90 dark:text-rose-300/80">
                개인 경로가 중단되었거나 종료·통합 대상인 항목입니다. 아래 현행 주력 서비스로 이동해 확인하세요.
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {relatedData.replacements.map((rep) => (
                  <button
                    key={rep.id}
                    type="button"
                    onClick={() => onSelectService(rep.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm transition hover:bg-rose-700"
                  >
                    <span>{rep.name}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Core Summary & Detailed Description */}
          <div className="space-y-2.5">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">역할 및 상세 설명</h3>
            <p className="rounded-xl bg-slate-50 p-3.5 text-sm font-semibold leading-relaxed text-slate-800 ring-1 ring-slate-200/80 dark:bg-slate-800/70 dark:text-slate-100 dark:ring-slate-700">
              {service.summary}
            </p>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {service.description}
            </p>
          </div>

          {/* Confusion Prevention Tip */}
          {service.confusionTip && (
            <div className="flex gap-3 rounded-xl border border-blue-200/90 bg-blue-50/70 p-3.5 dark:border-blue-800/60 dark:bg-blue-950/30">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
              <div>
                <div className="text-xs font-bold text-blue-900 dark:text-blue-300">
                  헷갈림 방지 포인트
                </div>
                <p className="mt-0.5 text-xs leading-relaxed text-blue-800 dark:text-blue-200">
                  {service.confusionTip}
                </p>
              </div>
            </div>
          )}

          {/* Hierarchy (Parent / Children) */}
          {(relatedData.parent || relatedData.children.length > 0) && (
            <div className="rounded-xl border border-slate-200 p-3.5 dark:border-slate-700">
              <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-200">
                <Layers className="h-4 w-4 text-blue-500" />
                <span>소속 상하위 계층 구조</span>
              </div>
              {relatedData.parent && (
                <div className="mb-2 flex items-center gap-2 text-xs">
                  <span className="text-slate-500">상위 플랫폼/제품군:</span>
                  <button
                    type="button"
                    onClick={() => onSelectService(relatedData.parent!.id)}
                    className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 font-bold text-slate-800 hover:bg-blue-100 hover:text-blue-700 dark:bg-slate-800 dark:text-slate-100"
                  >
                    <span>{relatedData.parent.name}</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </button>
                </div>
              )}
              {relatedData.children.length > 0 && (
                <div>
                  <div className="mb-1.5 text-xs text-slate-500">하위 소속 서비스·모듈:</div>
                  <div className="flex flex-wrap gap-1.5">
                    {relatedData.children.map((child) => (
                      <button
                        key={child.id}
                        type="button"
                        onClick={() => onSelectService(child.id)}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-blue-400 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                      >
                        <span>{child.name}</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Connected Services across the Ecosystem */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-white">
                <Sparkles className="h-4 w-4 text-emerald-500" />
                <span>연결된 생태계 서비스 ({relatedData.totalEdges}건)</span>
              </h3>
            </div>

            {relatedData.totalEdges === 0 ? (
              <p className="text-xs text-slate-500">직접 지정된 개별 엣지가 없는 독립/포괄 항목입니다.</p>
            ) : (
              (Object.keys(relatedData.groupedByType) as EdgeRelationType[]).map((edgeType) => {
                const list = relatedData.groupedByType[edgeType];
                if (list.length === 0) return null;
                const meta = EDGE_TYPE_META[edgeType];
                return (
                  <div
                    key={edgeType}
                    className="rounded-xl border border-slate-200/90 bg-slate-50/50 p-3 dark:border-slate-800 dark:bg-slate-800/40"
                  >
                    <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-bold ${meta.badgeClass}`}>
                      {meta.label}
                    </span>
                    <div className="mt-2 grid grid-cols-1 gap-1.5">
                      {list.map((item, idx) => (
                        <button
                          key={`${item.other.id}-${idx}`}
                          type="button"
                          onClick={() => onSelectService(item.other.id)}
                          className="flex items-center justify-between gap-2 rounded-lg border border-slate-200/80 bg-white px-3 py-2 text-left text-xs transition hover:border-blue-400 hover:shadow-sm dark:border-slate-700 dark:bg-slate-900"
                        >
                          <div className="flex items-center gap-2">
                            <span
                              className={`h-2 w-2 shrink-0 rounded-full ${
                                LAYER_STYLES[item.other.layer].dot
                              }`}
                            />
                            <span className="font-bold text-slate-900 dark:text-slate-100">
                              {item.other.name}
                            </span>
                          </div>
                          <span className="text-[11px] text-slate-500 dark:text-slate-400">
                            {item.direction === 'outgoing' ? '→ ' : '← '}
                            {item.label}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Rebrand / Update Timeline */}
          {service.history.length > 0 && (
            <div className="space-y-2.5">
              <h3 className="flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-white">
                <History className="h-4 w-4 text-indigo-500" />
                <span>명칭 변경 · 통합 · 출시 연혁</span>
              </h3>
              <ol className="relative ml-2 border-l-2 border-slate-200 pl-4 space-y-3 dark:border-slate-700">
                {service.history.map((ev, i) => (
                  <li key={i} className="relative">
                    <span className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-indigo-500 dark:border-slate-900" />
                    <div className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400">
                      {ev.date}
                    </div>
                    <div className="text-xs font-bold text-slate-900 dark:text-slate-100">
                      {ev.title}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{ev.detail}</p>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};
