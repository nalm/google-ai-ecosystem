import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  Moon,
  Sun,
  Sparkles,
  ArrowRight,
  X,
  Building2,
  Code2,
  User,
  Users,
  FlaskConical,
} from 'lucide-react';
import { AudienceTag, ServiceNode } from '../types/ecosystem';
import { ALL_SERVICES, LAYERS_META } from '../data/services';
import { LAYER_STYLES, STATUS_META } from '../utils/theme';

interface HeaderBarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedAudience: AudienceTag | 'ALL';
  onAudienceChange: (a: AudienceTag | 'ALL') => void;
  onlyAddedIn2026: boolean;
  onToggleOnlyAdded: () => void;
  darkMode: boolean;
  onToggleDark: () => void;
  onSelectService: (serviceId: string) => void;
}

const AUDIENCE_ITEMS: { key: AudienceTag | 'ALL'; label: string; icon: React.ReactNode }[] = [
  { key: 'ALL', label: '전체 대상', icon: null },
  { key: '개인', label: '개인', icon: <User className="w-3.5 h-3.5" /> },
  { key: '조직', label: '조직', icon: <Users className="w-3.5 h-3.5" /> },
  { key: '개발자', label: '개발자', icon: <Code2 className="w-3.5 h-3.5" /> },
  { key: '기업', label: '기업', icon: <Building2 className="w-3.5 h-3.5" /> },
  { key: '연구자', label: '연구자', icon: <FlaskConical className="w-3.5 h-3.5" /> },
];

export const HeaderBar: React.FC<HeaderBarProps> = ({
  searchQuery,
  onSearchChange,
  selectedAudience,
  onAudienceChange,
  onlyAddedIn2026,
  onToggleOnlyAdded,
  darkMode,
  onToggleDark,
  onSelectService,
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
        setIsDropdownOpen(true);
      } else if (e.key === 'Escape') {
        setIsDropdownOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return ALL_SERVICES.map((service) => {
      const matchedFormer = service.formerNames.find((fn) => fn.toLowerCase().includes(q));
      const nameMatch = service.name.toLowerCase().includes(q);
      const subMatch = service.koreanSub.toLowerCase().includes(q);
      const summaryMatch = service.summary.toLowerCase().includes(q);
      const score = nameMatch ? 4 : matchedFormer ? 3 : subMatch ? 2 : summaryMatch ? 1 : 0;
      return { service, matchedFormer, score };
    })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 10);
  }, [searchQuery]);

  const getLayerShort = (s: ServiceNode) =>
    LAYERS_META.find((l) => l.id === s.layer)?.shortTitle ?? s.layer;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/90">
      <div className="mx-auto max-w-[1600px] px-4 py-3 sm:px-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Brand Title */}
          <div className="flex items-start gap-3 sm:items-center">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-indigo-500 to-emerald-500 text-white shadow-sm">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl dark:text-white">
                  <span className="text-blue-600 dark:text-blue-400">Google</span> AI 생태계 아틀라스
                </h1>
                <span className="inline-flex items-center rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700 ring-1 ring-inset ring-blue-600/20 dark:bg-blue-950/70 dark:text-blue-300 dark:ring-blue-400/30">
                  2026.11.28 보완·확장판
                </span>
              </div>
              <p className="text-xs text-slate-500 sm:text-sm dark:text-slate-400">
                하나의 Gemini부터 개발 도구 · 클라우드 · DeepMind 과학 모델 · 구 명칭 통폐합 이력까지 한눈에 연결
              </p>
            </div>
          </div>

          {/* Search + Quick Controls */}
          <div className="flex flex-1 flex-wrap items-center justify-end gap-2.5 lg:max-w-3xl">
            {/* Smart Search with Former Name Recognition */}
            <div ref={wrapperRef} className="relative min-w-[260px] flex-1 sm:max-w-md">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                ref={inputRef}
                type="text"
                value={searchQuery}
                onFocus={() => setIsDropdownOpen(true)}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  setIsDropdownOpen(true);
                }}
                placeholder="서비스·모델·구 명칭 검색 (예: Vertex AI, IDX, Looker Studio, Opal...)"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/90 py-2 pl-9 pr-16 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:focus:bg-slate-800"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-200/70 hover:text-slate-600 dark:hover:bg-slate-700"
                  aria-label="검색어 지우기"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              ) : (
                <kbd className="pointer-events-none absolute right-2.5 top-1/2 hidden -translate-y-1/2 rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-medium text-slate-400 sm:inline-block dark:border-slate-700 dark:bg-slate-900">
                  Ctrl K
                </kbd>
              )}

              {/* Instant Search Dropdown */}
              {isDropdownOpen && searchQuery.trim().length > 0 && (
                <div className="absolute left-0 right-0 top-full mt-1.5 max-h-96 overflow-y-auto rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl dark:border-slate-700 dark:bg-slate-900">
                  {searchResults.length === 0 ? (
                    <div className="px-3 py-4 text-center text-xs text-slate-500">
                      일치하는 서비스나 과거 명칭이 없습니다.
                    </div>
                  ) : (
                    searchResults.map(({ service, matchedFormer }) => {
                      const layerStyle = LAYER_STYLES[service.layer];
                      const statusMeta = STATUS_META[service.status];
                      return (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => {
                            onSelectService(service.id);
                            setIsDropdownOpen(false);
                          }}
                          className="flex w-full flex-col gap-1 rounded-xl px-3 py-2 text-left transition hover:bg-slate-100/90 dark:hover:bg-slate-800"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className={`h-2 w-2 rounded-full ${layerStyle.dot}`} />
                              <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                                {service.name}
                              </span>
                              <span className={`rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${layerStyle.badgeBg}`}>
                                {getLayerShort(service)}
                              </span>
                            </div>
                            <span className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${statusMeta.className}`}>
                              {statusMeta.label}
                            </span>
                          </div>
                          {matchedFormer && (
                            <div className="flex items-center gap-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                              <span>구 명칭 매칭: "{matchedFormer}"</span>
                              <ArrowRight className="h-3 w-3" />
                              <span>현재 항목 열기</span>
                            </div>
                          )}
                          <p className="line-clamp-1 text-xs text-slate-500 dark:text-slate-400">
                            {service.koreanSub}
                          </p>
                        </button>
                      );
                    })
                  )}
                </div>
              )}
            </div>

            {/* + 2026 Added Filter */}
            <button
              type="button"
              onClick={onToggleOnlyAdded}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                onlyAddedIn2026
                  ? 'border-emerald-500 bg-emerald-600 text-white shadow-sm'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
              }`}
              title="2026.11 보완 목록의 ＋ 추가 항목과 과학/엣지 확장 항목만 강조 필터링"
            >
              <span>＋ 보완·확장 항목만</span>
            </button>

            {/* Dark Mode Toggle */}
            <button
              type="button"
              onClick={onToggleDark}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
              aria-label="테마 전환"
              title={darkMode ? '라이트 인포그래픽 테마로 전환' : '다크 모드로 전환'}
            >
              {darkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Audience Filter Row (inspired by top-right 개인/조직/개발자/기업 icons in user's image) */}
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2 dark:border-slate-800/80">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
              사용자 관점 필터:
            </span>
            {AUDIENCE_ITEMS.map((item) => {
              const active = selectedAudience === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => onAudienceChange(item.key)}
                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    active
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">
            카드를 클릭하면 우측에 <strong>공식 링크 · 명칭 변천사 · 연결 관계</strong>가 열립니다.
          </div>
        </div>
      </div>
    </header>
  );
};
