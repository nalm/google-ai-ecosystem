import React, { useMemo, useState } from 'react';
import {
  History,
  ArrowRight,
  AlertCircle,
  Search,
  CheckCircle2,
  Clock,
  XCircle,
} from 'lucide-react';
import { LINEAGE_CHAINS } from '../data/lineage';
import { ALL_SERVICES } from '../data/services';
import { LineageChain } from '../types/ecosystem';

interface LineageTrackerViewProps {
  onSelectService: (serviceId: string) => void;
}

const LEGACY_QUICK_CHIPS = [
  'Vertex AI',
  'Looker Studio',
  'NotebookLM',
  'Project IDX',
  'Firebase Studio',
  'Agentspace',
  'Opal',
  'Jules',
  'Whisk',
  'ImageFX',
  'ProducerAI',
  'Gemini CLI',
  'Duet AI',
  'MakerSuite',
  'TensorFlow Lite',
  'Project Mariner',
];

const CATEGORIES: ('ALL' | LineageChain['category'])[] = [
  'ALL',
  '명칭 변경·복원',
  '서비스 통합',
  '역할 분리·전환',
  '종료·기능 내재화',
];

export const LineageTrackerView: React.FC<LineageTrackerViewProps> = ({ onSelectService }) => {
  const [legacyQuery, setLegacyQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'ALL' | LineageChain['category']>('ALL');

  const filteredChains = useMemo(() => {
    const q = legacyQuery.trim().toLowerCase();
    return LINEAGE_CHAINS.filter((chain) => {
      if (categoryFilter !== 'ALL' && chain.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        chain.title.toLowerCase().includes(q) ||
        chain.summary.toLowerCase().includes(q) ||
        chain.steps.some(
          (st) => st.name.toLowerCase().includes(q) || st.note.toLowerCase().includes(q)
        )
      );
    });
  }, [legacyQuery, categoryFilter]);

  // Chronological Milestones (2023 ~ 2027.03)
  const milestones = useMemo(() => {
    const list: {
      date: string;
      serviceId: string;
      serviceName: string;
      title: string;
      detail: string;
      type: string;
    }[] = [];

    ALL_SERVICES.forEach((svc) => {
      svc.history.forEach((ev) => {
        if (/^202[3-7]/.test(ev.date)) {
          list.push({
            date: ev.date,
            serviceId: svc.id,
            serviceName: svc.name,
            title: ev.title,
            detail: ev.detail,
            type: ev.type,
          });
        }
      });
    });

    return list.sort((a, b) => b.date.localeCompare(a.date));
  }, []);

  const stepStatusBadge = (st: LineageChain['steps'][number]['status']) => {
    switch (st) {
      case 'current':
        return {
          label: '현행 주력',
          cls: 'border-emerald-300 bg-emerald-50/90 dark:border-emerald-700 dark:bg-emerald-950/40',
          icon: <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />,
        };
      case 'restricted':
        return {
          label: '개인 중단 · 기업/유료 유지',
          cls: 'border-orange-300 bg-orange-50/90 dark:border-orange-700 dark:bg-orange-950/40',
          icon: <Clock className="h-3.5 w-3.5 text-orange-600 dark:text-orange-400" />,
        };
      case 'sunset_soon':
        return {
          label: '읽기 전용 / 종료 예정',
          cls: 'border-rose-300 bg-rose-50/90 dark:border-rose-700 dark:bg-rose-950/40',
          icon: <Clock className="h-3.5 w-3.5 text-rose-600 dark:text-rose-400" />,
        };
      case 'sunset':
        return {
          label: '종료 · 흡수 완료',
          cls: 'border-slate-300 bg-slate-100/90 dark:border-slate-700 dark:bg-slate-800/80',
          icon: <XCircle className="h-3.5 w-3.5 text-slate-500" />,
        };
      default:
        return {
          label: '과거 명칭',
          cls: 'border-amber-200 bg-amber-50/70 dark:border-amber-800/60 dark:bg-amber-950/25',
          icon: <History className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />,
        };
    }
  };

  return (
    <div className="space-y-6">
      {/* Quick Legacy Name Finder */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-base font-extrabold text-slate-900 sm:text-lg dark:text-white">
              "예전에 쓰던 이 구글 도구, 이름이 뭘로 바뀌고 어디로 합쳐졌지?"
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              리브랜딩·명칭 복원(Data Studio)·서비스 통폐합(Flow, Antigravity)·종료 유예 일정을 계보도로 확인하세요.
            </p>
          </div>
          <div className="relative w-full md:max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={legacyQuery}
              onChange={(e) => setLegacyQuery(e.target.value)}
              placeholder="과거 이름 또는 현행 이름 입력..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs font-medium text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </div>
        </div>

        {/* Quick Legacy Chips */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-xs font-bold text-slate-500">빠른 추적 태그:</span>
          {LEGACY_QUICK_CHIPS.map((chip) => {
            const active = legacyQuery.toLowerCase() === chip.toLowerCase();
            return (
              <button
                key={chip}
                type="button"
                onClick={() => setLegacyQuery(active ? '' : chip)}
                className={`rounded-full px-2.5 py-1 text-xs font-semibold transition ${
                  active
                    ? 'bg-rose-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-rose-50 hover:text-rose-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {chip}
              </button>
            );
          })}
        </div>

        {/* Category Filter */}
        <div className="mt-3 flex flex-wrap gap-1.5 border-t border-slate-100 pt-3 dark:border-slate-800">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`rounded-lg px-3 py-1 text-xs font-bold transition ${
                categoryFilter === cat
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {cat === 'ALL' ? '전체 유형 보기' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Lineage Flow Chains */}
      <div className="space-y-4">
        {filteredChains.map((chain) => (
          <div
            key={chain.id}
            className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-indigo-100 px-2.5 py-0.5 text-xs font-bold text-indigo-800 dark:bg-indigo-900/60 dark:text-indigo-200">
                  {chain.category}
                </span>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                  {chain.title}
                </h3>
              </div>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {chain.summary}
            </p>

            {/* Step-by-Step Horizontal Genealogy */}
            <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
              {chain.steps.map((st, idx) => {
                const badge = stepStatusBadge(st.status);
                return (
                  <div
                    key={st.name + idx}
                    onClick={() => st.serviceId && onSelectService(st.serviceId)}
                    className={`relative flex flex-col justify-between rounded-xl border p-3.5 transition ${
                      badge.cls
                    } ${st.serviceId ? 'cursor-pointer hover:shadow-md' : ''}`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-700 dark:text-slate-200">
                          {badge.icon}
                          {badge.label}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                          {st.period}
                        </span>
                      </div>
                      <div className="mt-1.5 flex items-center justify-between">
                        <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
                          {st.name}
                        </h4>
                        {idx < chain.steps.length - 1 && (
                          <ArrowRight className="hidden h-4 w-4 text-slate-400 md:block" />
                        )}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {st.note}
                      </p>
                    </div>
                    {st.serviceId && (
                      <div className="mt-2.5 text-[11px] font-bold text-blue-600 dark:text-blue-400">
                        클릭하여 상세·공식 링크 보기 →
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {chain.caution && (
              <div className="mt-3 flex items-start gap-2 rounded-xl bg-amber-50/80 px-3.5 py-2.5 text-xs text-amber-900 ring-1 ring-inset ring-amber-200/80 dark:bg-amber-950/30 dark:text-amber-200 dark:ring-amber-800/60">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                <span>
                  <strong>확인 포인트:</strong> {chain.caution}
                </span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Unified Chronological Timeline (2023 ~ 2027.03) */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
          연도별 주요 출시 · 명칭 변경 · 종료 타임라인 (최신순 / 예정 포함)
        </h3>
        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
          2027년 3월 예정된 Firebase Studio 최종 종료부터 2023년 초기 실험까지 주요 변곡점을 시간 역순으로 모았습니다.
        </p>

        <div className="mt-4 grid grid-cols-1 gap-2.5 md:grid-cols-2">
          {milestones.slice(0, 24).map((m, idx) => (
            <button
              key={`${m.serviceId}-${m.date}-${idx}`}
              type="button"
              onClick={() => onSelectService(m.serviceId)}
              className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-slate-50/60 p-3 text-left transition hover:border-blue-400 hover:bg-white dark:border-slate-800 dark:bg-slate-800/50 dark:hover:border-blue-500"
            >
              <span className="shrink-0 rounded-md bg-indigo-600 px-2 py-1 text-[11px] font-extrabold text-white">
                {m.date}
              </span>
              <div className="min-w-0 flex-1">
                <div className="text-xs font-extrabold text-slate-900 dark:text-white">
                  {m.title}
                </div>
                <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">{m.detail}</p>
                <span className="mt-1 inline-block text-[11px] font-semibold text-blue-600 dark:text-blue-400">
                  관련 항목: {m.serviceName} →
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
