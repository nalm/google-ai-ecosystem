import { EdgeRelationType, LayerId, ServiceStatus } from '../types/ecosystem';

export const LAYER_STYLES: Record<
  LayerId,
  {
    bgSoft: string;
    border: string;
    headerBg: string;
    badgeBg: string;
    textAccent: string;
    dot: string;
    hex: string;
  }
> = {
  apps: {
    bgSoft: 'bg-blue-50/70 dark:bg-blue-950/20',
    border: 'border-blue-200/90 dark:border-blue-800/60',
    headerBg: 'bg-gradient-to-r from-blue-600 to-indigo-600',
    badgeBg: 'bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-blue-200',
    textAccent: 'text-blue-700 dark:text-blue-300',
    dot: 'bg-blue-500',
    hex: '#2563eb',
  },
  devtools: {
    bgSoft: 'bg-orange-50/70 dark:bg-orange-950/20',
    border: 'border-orange-200/90 dark:border-orange-800/60',
    headerBg: 'bg-gradient-to-r from-orange-500 to-amber-600',
    badgeBg: 'bg-orange-100 text-orange-800 dark:bg-orange-900/60 dark:text-orange-200',
    textAccent: 'text-orange-700 dark:text-orange-300',
    dot: 'bg-orange-500',
    hex: '#ea580c',
  },
  apis: {
    bgSoft: 'bg-violet-50/70 dark:bg-violet-950/20',
    border: 'border-violet-200/90 dark:border-violet-800/60',
    headerBg: 'bg-gradient-to-r from-violet-600 to-purple-600',
    badgeBg: 'bg-violet-100 text-violet-800 dark:bg-violet-900/60 dark:text-violet-200',
    textAccent: 'text-violet-700 dark:text-violet-300',
    dot: 'bg-violet-500',
    hex: '#7c3aed',
  },
  cloud: {
    bgSoft: 'bg-cyan-50/70 dark:bg-cyan-950/20',
    border: 'border-cyan-200/90 dark:border-cyan-800/60',
    headerBg: 'bg-gradient-to-r from-sky-600 to-cyan-600',
    badgeBg: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/60 dark:text-cyan-200',
    textAccent: 'text-cyan-700 dark:text-cyan-300',
    dot: 'bg-cyan-500',
    hex: '#0891b2',
  },
  models: {
    bgSoft: 'bg-emerald-50/70 dark:bg-emerald-950/20',
    border: 'border-emerald-200/90 dark:border-emerald-800/60',
    headerBg: 'bg-gradient-to-r from-emerald-600 to-teal-600',
    badgeBg: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200',
    textAccent: 'text-emerald-700 dark:text-emerald-300',
    dot: 'bg-emerald-500',
    hex: '#059669',
  },
  labs: {
    bgSoft: 'bg-amber-50/70 dark:bg-amber-950/20',
    border: 'border-amber-200/90 dark:border-amber-800/60',
    headerBg: 'bg-gradient-to-r from-amber-500 to-yellow-600',
    badgeBg: 'bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200',
    textAccent: 'text-amber-700 dark:text-amber-300',
    dot: 'bg-amber-500',
    hex: '#d97706',
  },
  governance: {
    bgSoft: 'bg-indigo-50/70 dark:bg-indigo-950/20',
    border: 'border-indigo-200/90 dark:border-indigo-800/60',
    headerBg: 'bg-gradient-to-r from-indigo-600 to-slate-700',
    badgeBg: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/60 dark:text-indigo-200',
    textAccent: 'text-indigo-700 dark:text-indigo-300',
    dot: 'bg-indigo-500',
    hex: '#4f46e5',
  },
  sunset: {
    bgSoft: 'bg-rose-50/70 dark:bg-rose-950/20',
    border: 'border-rose-200/90 dark:border-rose-800/60',
    headerBg: 'bg-gradient-to-r from-rose-600 to-slate-600',
    badgeBg: 'bg-rose-100 text-rose-800 dark:bg-rose-900/60 dark:text-rose-200',
    textAccent: 'text-rose-700 dark:text-rose-300',
    dot: 'bg-rose-500',
    hex: '#e11d48',
  },
};

export const STATUS_META: Record<
  ServiceStatus,
  { label: string; className: string; dotClass: string }
> = {
  active: {
    label: '정상 운영',
    className:
      'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800',
    dotClass: 'bg-emerald-500',
  },
  labs: {
    label: 'Labs 실험',
    className:
      'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800',
    dotClass: 'bg-amber-500',
  },
  restricted: {
    label: '개인 중단 · 기업/유료 유지',
    className:
      'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-950/50 dark:text-orange-300 dark:border-orange-800',
    dotClass: 'bg-orange-500',
  },
  sunset_soon: {
    label: '종료 절차 중 (읽기전용/유예)',
    className:
      'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800',
    dotClass: 'bg-rose-500',
  },
  sunset: {
    label: '종료 · 통합 완료',
    className:
      'bg-slate-100 text-slate-600 border-slate-300 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
    dotClass: 'bg-slate-400',
  },
};

export const EDGE_TYPE_META: Record<
  EdgeRelationType,
  { label: string; stroke: string; badgeClass: string }
> = {
  model_powers: {
    label: '기반 모델 공급',
    stroke: '#10b981',
    badgeClass: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200',
  },
  api_sdk: {
    label: 'API · SDK 연결',
    stroke: '#8b5cf6',
    badgeClass: 'bg-violet-100 text-violet-800 dark:bg-violet-900/50 dark:text-violet-200',
  },
  cloud_infra: {
    label: '클라우드 배포·데이터',
    stroke: '#06b6d4',
    badgeClass: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/50 dark:text-cyan-200',
  },
  hierarchy: {
    label: '상위·하위 소속',
    stroke: '#3b82f6',
    badgeClass: 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-200',
  },
  governance_billing: {
    label: '콘솔 관리·구독·과금',
    stroke: '#6366f1',
    badgeClass: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-200',
  },
  rebrand_merge: {
    label: '명칭변경·통폐합·전환',
    stroke: '#f43f5e',
    badgeClass: 'bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-200',
  },
};
