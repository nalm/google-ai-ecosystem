import React, { useEffect, useMemo, useState } from 'react';
import {
  Layers,
  Columns3,
  GitBranch,
  History,
  Scale,
  CreditCard,
  Table2,
} from 'lucide-react';
import { AudienceTag } from './types/ecosystem';
import { ALL_SERVICES } from './data/services';
import { ECOSYSTEM_EDGES } from './data/edges';
import { SCENARIO_PATHS } from './data/scenarios';
import { HeaderBar } from './components/HeaderBar';
import { ScenarioBar } from './components/ScenarioBar';
import { LayeredMapView } from './components/LayeredMapView';
import { PipelineBoardView } from './components/PipelineBoardView';
import { NetworkGraphView } from './components/NetworkGraphView';
import { LineageTrackerView } from './components/LineageTrackerView';
import { ComparisonView } from './components/ComparisonView';
import { BillingMatrixView } from './components/BillingMatrixView';
import { CatalogTableView } from './components/CatalogTableView';
import { ServiceDrawer } from './components/ServiceDrawer';

type TabKey = 'map' | 'pipeline' | 'network' | 'lineage' | 'compare' | 'billing' | 'catalog';

const TABS: { key: TabKey; label: string; icon: React.ReactNode }[] = [
  { key: 'pipeline', label: '가로 5열 파이프라인', icon: <Columns3 className="h-3.5 w-3.5" /> },
  { key: 'map', label: '계층 아키텍처 맵', icon: <Layers className="h-3.5 w-3.5" /> },
  { key: 'network', label: '인터랙티브 관계도', icon: <GitBranch className="h-3.5 w-3.5" /> },
  { key: 'lineage', label: '구 명칭·통폐합 추적', icon: <History className="h-3.5 w-3.5" /> },
  { key: 'compare', label: '헷갈리는 서비스 비교', icon: <Scale className="h-3.5 w-3.5" /> },
  { key: 'billing', label: '관리·구독·과금', icon: <CreditCard className="h-3.5 w-3.5" /> },
  { key: 'catalog', label: '전체 목록·링크 표', icon: <Table2 className="h-3.5 w-3.5" /> },
];

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabKey>('pipeline');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAudience, setSelectedAudience] = useState<AudienceTag | 'ALL'>('ALL');
  const [onlyAddedIn2026, setOnlyAddedIn2026] = useState(false);
  const [activeScenarioId, setActiveScenarioId] = useState<string | null>(null);
  const [drawerServiceId, setDrawerServiceId] = useState<string | null>(null);
  const [networkCenterId, setNetworkCenterId] = useState<string>('model-gemini');
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  const activeScenario = useMemo(
    () => SCENARIO_PATHS.find((s) => s.id === activeScenarioId) ?? null,
    [activeScenarioId]
  );

  const stats = useMemo(() => {
    const total = ALL_SERVICES.length;
    const addedCount = ALL_SERVICES.filter((s) => s.isAddedInUpdate).length;
    const rebrandedOrMerged = ALL_SERVICES.filter(
      (s) =>
        s.formerNames.length > 0 ||
        s.status === 'sunset' ||
        s.status === 'sunset_soon' ||
        s.status === 'restricted'
    ).length;
    return { total, addedCount, edges: ECOSYSTEM_EDGES.length, rebrandedOrMerged };
  }, []);

  const handleJumpToNetwork = (serviceId: string) => {
    setNetworkCenterId(serviceId);
    setDrawerServiceId(null);
    setActiveTab('network');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <HeaderBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedAudience={selectedAudience}
        onAudienceChange={setSelectedAudience}
        onlyAddedIn2026={onlyAddedIn2026}
        onToggleOnlyAdded={() => setOnlyAddedIn2026((v) => !v)}
        darkMode={darkMode}
        onToggleDark={() => setDarkMode((d) => !d)}
        onSelectService={(id) => setDrawerServiceId(id)}
      />

      <ScenarioBar
        activeScenarioId={activeScenarioId}
        onSelectScenario={setActiveScenarioId}
        onSelectService={(id) => setDrawerServiceId(id)}
      />

      {/* Main Content Container */}
      <main className="mx-auto max-w-[1600px] px-4 py-5 sm:px-6">
        {/* Navigation Tabs + Ecosystem Quick Stats */}
        <div className="mb-5 flex flex-col justify-between gap-2 rounded-2xl border border-slate-200/90 bg-white p-2 shadow-soft 2xl:flex-row 2xl:items-center dark:border-slate-800 dark:bg-slate-900">
          <nav className="flex flex-wrap gap-1" aria-label="메인 탐색 탭">
            {TABS.map((tab) => {
              const active = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 py-1.5 text-xs font-extrabold transition ${
                    active
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Compact KPI Strip */}
          <div className="flex flex-wrap items-center gap-2.5 px-2 text-xs text-slate-500 dark:text-slate-400">
            <span>
              수록 항목 <strong className="text-slate-900 dark:text-white">{stats.total}개</strong>
            </span>
            <span className="text-slate-300 dark:text-slate-700">|</span>
            <span>
              ＋ 보완·확장 <strong className="text-emerald-600 dark:text-emerald-400">{stats.addedCount}개</strong>
            </span>
            <span className="text-slate-300 dark:text-slate-700">|</span>
            <span>
              연결 관계 <strong className="text-violet-600 dark:text-violet-400">{stats.edges}건</strong>
            </span>
            <span className="text-slate-300 dark:text-slate-700">|</span>
            <span>
              명칭·통폐합 이력 <strong className="text-rose-600 dark:text-rose-400">{stats.rebrandedOrMerged}건</strong>
            </span>
          </div>
        </div>

        {/* Active View */}
        {activeTab === 'map' && (
          <LayeredMapView
            searchQuery={searchQuery}
            selectedAudience={selectedAudience}
            onlyAddedIn2026={onlyAddedIn2026}
            activeScenario={activeScenario}
            selectedServiceId={drawerServiceId}
            onSelectService={(id) => setDrawerServiceId(id)}
          />
        )}

        {activeTab === 'pipeline' && (
          <PipelineBoardView
            searchQuery={searchQuery}
            selectedAudience={selectedAudience}
            onlyAddedIn2026={onlyAddedIn2026}
            activeScenario={activeScenario}
            selectedServiceId={drawerServiceId}
            onOpenDrawer={(id) => setDrawerServiceId(id)}
          />
        )}

        {activeTab === 'network' && (
          <NetworkGraphView
            focusCenterId={networkCenterId}
            onChangeFocusCenter={setNetworkCenterId}
            onOpenDrawer={(id) => setDrawerServiceId(id)}
            activeScenario={activeScenario}
          />
        )}

        {activeTab === 'lineage' && (
          <LineageTrackerView onSelectService={(id) => setDrawerServiceId(id)} />
        )}

        {activeTab === 'compare' && (
          <ComparisonView onSelectService={(id) => setDrawerServiceId(id)} />
        )}

        {activeTab === 'billing' && (
          <BillingMatrixView onSelectService={(id) => setDrawerServiceId(id)} />
        )}

        {activeTab === 'catalog' && (
          <CatalogTableView
            searchQuery={searchQuery}
            selectedAudience={selectedAudience}
            onlyAddedIn2026={onlyAddedIn2026}
            onSelectService={(id) => setDrawerServiceId(id)}
          />
        )}

        {/* Footer */}
        <footer className="mt-10 border-t border-slate-200/80 py-6 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
          Google AI 생태계 아틀라스 · 2026년 11월 28일 기준 보완 목록 및 공식 발표·문서 반영 · 데이터 모듈(
          <code className="rounded bg-slate-200/70 px-1.5 py-0.5 text-[11px] dark:bg-slate-800">
            src/data/
          </code>
          ) 분리 설계
        </footer>
      </main>

      {/* Slide-over Service Detail Drawer */}
      <ServiceDrawer
        serviceId={drawerServiceId}
        onClose={() => setDrawerServiceId(null)}
        onSelectService={(id) => setDrawerServiceId(id)}
        onJumpToNetwork={handleJumpToNetwork}
      />
    </div>
  );
};

export default App;
