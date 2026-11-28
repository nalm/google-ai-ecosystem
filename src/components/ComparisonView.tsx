import React, { useState } from 'react';
import { Lightbulb, ArrowUpRight, Scale } from 'lucide-react';
import { COMPARISON_GROUPS } from '../data/comparisons';

interface ComparisonViewProps {
  onSelectService: (serviceId: string) => void;
}

export const ComparisonView: React.FC<ComparisonViewProps> = ({ onSelectService }) => {
  const [selectedGroupId, setSelectedGroupId] = useState<string>('ALL');

  const visibleGroups =
    selectedGroupId === 'ALL'
      ? COMPARISON_GROUPS
      : COMPARISON_GROUPS.filter((g) => g.id === selectedGroupId);

  return (
    <div className="space-y-6">
      {/* Filter Header */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2">
          <Scale className="h-5 w-5 text-blue-600 dark:text-blue-400" />
          <h2 className="text-base font-extrabold text-slate-900 sm:text-lg dark:text-white">
            이름도 역할도 비슷해 가장 자주 헷갈리는 서비스 1:1 / 다자 비교 가이드
          </h2>
        </div>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          "Studio가 왜 이렇게 많아?", "Data Studio랑 Looker는 뭐가 달라?", "ADK랑 Genkit 중 뭘 써야 해?"를 명확한 기준으로 정리했습니다.
        </p>

        <div className="mt-3.5 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedGroupId('ALL')}
            className={`rounded-full px-3 py-1 text-xs font-bold transition ${
              selectedGroupId === 'ALL'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            전체 7대 비교 보기
          </button>
          {COMPARISON_GROUPS.map((grp) => (
            <button
              key={grp.id}
              type="button"
              onClick={() => setSelectedGroupId(grp.id)}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                selectedGroupId === grp.id
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {grp.title.split('—')[0].trim()}
            </button>
          ))}
        </div>
      </div>

      {/* Comparison Cards */}
      <div className="space-y-6">
        {visibleGroups.map((group) => (
          <section
            key={group.id}
            className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="mb-3">
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                {group.title}
              </h3>
              <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                Q. {group.question}
              </p>
            </div>

            {/* One-Line Takeaway Box */}
            <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-blue-200/90 bg-blue-50/70 p-3.5 dark:border-blue-800/60 dark:bg-blue-950/30">
              <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
              <p className="text-xs font-bold leading-relaxed text-blue-900 dark:text-blue-200">
                한 줄 핵심 구분: {group.takeaway}
              </p>
            </div>

            {/* Columns Grid */}
            <div
              className={`grid grid-cols-1 gap-3 ${
                group.columns.length === 2
                  ? 'md:grid-cols-2'
                  : group.columns.length === 3
                  ? 'lg:grid-cols-3'
                  : group.columns.length === 4
                  ? 'md:grid-cols-2 xl:grid-cols-4'
                  : 'md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5'
              }`}
            >
              {group.columns.map((col) => (
                <div
                  key={col.name}
                  onClick={() => onSelectService(col.serviceId)}
                  className="group flex cursor-pointer flex-col justify-between rounded-xl border border-slate-200/90 bg-slate-50/60 p-4 transition hover:border-blue-400 hover:bg-white hover:shadow-md dark:border-slate-700/80 dark:bg-slate-800/50 dark:hover:border-blue-500"
                >
                  <div className="space-y-2.5">
                    <div>
                      <span className="inline-block rounded-md bg-indigo-100 px-2 py-0.5 text-[10px] font-bold text-indigo-800 dark:bg-indigo-900/60 dark:text-indigo-200">
                        {col.badge}
                      </span>
                      <div className="mt-1.5 flex items-center justify-between gap-1">
                        <h4 className="text-sm font-extrabold text-slate-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                          {col.name}
                        </h4>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-blue-500" />
                      </div>
                    </div>

                    <div className="space-y-2 border-t border-slate-200/70 pt-2.5 text-xs dark:border-slate-700">
                      <div>
                        <span className="font-bold text-slate-500 dark:text-slate-400">주요 역할: </span>
                        <span className="text-slate-800 dark:text-slate-200">{col.role}</span>
                      </div>
                      <div>
                        <span className="font-bold text-slate-500 dark:text-slate-400">주 사용자: </span>
                        <span className="text-slate-700 dark:text-slate-300">{col.targetUser}</span>
                      </div>
                      <div>
                        <span className="font-bold text-slate-500 dark:text-slate-400">작업 방식: </span>
                        <span className="text-slate-700 dark:text-slate-300">{col.codingLevel}</span>
                      </div>
                      <div>
                        <span className="font-bold text-slate-500 dark:text-slate-400">과금/권한: </span>
                        <span className="text-slate-700 dark:text-slate-300">{col.billingModel}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 rounded-lg bg-white p-2.5 text-[11px] font-semibold leading-snug text-slate-700 ring-1 ring-slate-200/80 dark:bg-slate-900 dark:text-slate-200 dark:ring-slate-700">
                    결정적 차이: {col.keyDifference}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};
