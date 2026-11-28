import React from 'react';
import { Compass, X, ChevronRight } from 'lucide-react';
import { SCENARIO_PATHS } from '../data/scenarios';
import { SERVICE_MAP } from '../data/services';

interface ScenarioBarProps {
  activeScenarioId: string | null;
  onSelectScenario: (id: string | null) => void;
  onSelectService: (serviceId: string) => void;
}

export const ScenarioBar: React.FC<ScenarioBarProps> = ({
  activeScenarioId,
  onSelectScenario,
  onSelectService,
}) => {
  const activeScenario = SCENARIO_PATHS.find((s) => s.id === activeScenarioId) ?? null;

  return (
    <section className="border-b border-slate-200/80 bg-gradient-to-r from-slate-50 via-blue-50/40 to-indigo-50/40 dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-slate-900">
      <div className="mx-auto max-w-[1600px] px-4 py-2.5 sm:px-6">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-200">
            <Compass className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            <span>목적별 추천 경로 점등:</span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {SCENARIO_PATHS.map((scenario) => {
              const isSelected = scenario.id === activeScenarioId;
              return (
                <button
                  key={scenario.id}
                  type="button"
                  onClick={() => onSelectScenario(isSelected ? null : scenario.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition ${
                    isSelected
                      ? 'border-blue-600 bg-blue-600 text-white shadow-sm'
                      : 'border-slate-200/90 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50/60 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-blue-600'
                  }`}
                >
                  <span>{scenario.title}</span>
                </button>
              );
            })}
            {activeScenario && (
              <button
                type="button"
                onClick={() => onSelectScenario(null)}
                className="inline-flex items-center gap-1 rounded-full bg-slate-200/80 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-300 dark:bg-slate-700 dark:text-slate-200"
              >
                <X className="h-3 w-3" />
                <span>점등 해제</span>
              </button>
            )}
          </div>
        </div>

        {/* Expanded Step-by-Step Banner when a scenario is selected */}
        {activeScenario && (
          <div className="mt-3 rounded-2xl border border-blue-200/90 bg-white/95 p-3.5 shadow-soft dark:border-blue-800/70 dark:bg-slate-800/95">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-blue-600 px-2 py-0.5 text-[11px] font-bold text-white">
                    추천 조합 경로
                  </span>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    {activeScenario.title}
                  </h3>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    ({activeScenario.persona})
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                  {activeScenario.subtitle} — 아래 계층 맵과 관계도에서도 해당 서비스들만 단계 번호와 함께 하이라이트됩니다.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2.5 md:grid-cols-3 lg:grid-cols-5">
              {activeScenario.steps.map((step, idx) => (
                <div
                  key={step.stepNum}
                  className="relative flex flex-col justify-between rounded-xl border border-slate-200/90 bg-slate-50/70 p-2.5 dark:border-slate-700 dark:bg-slate-900/70"
                >
                  <div>
                    <div className="mb-1.5 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-blue-600 dark:text-blue-400">
                        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-[10px] text-white">
                          {step.stepNum}
                        </span>
                        {step.stage}
                      </span>
                      {idx < activeScenario.steps.length - 1 && (
                        <ChevronRight className="hidden h-3.5 w-3.5 text-slate-400 lg:block" />
                      )}
                    </div>
                    <div className="mb-1.5 flex flex-wrap gap-1">
                      {step.nodeIds.map((nid) => {
                        const node = SERVICE_MAP[nid];
                        if (!node) return null;
                        return (
                          <button
                            key={nid}
                            type="button"
                            onClick={() => onSelectService(nid)}
                            className="rounded-md border border-blue-200 bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-800 shadow-sm transition hover:border-blue-500 hover:text-blue-600 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
                          >
                            {node.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <p className="text-[11px] leading-snug text-slate-500 dark:text-slate-400">
                    {step.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
