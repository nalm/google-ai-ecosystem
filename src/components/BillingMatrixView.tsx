import React from 'react';
import {
  CreditCard,
  LayoutDashboard,
  ShieldAlert,
  ExternalLink,
  Check,
  AlertTriangle,
} from 'lucide-react';
import { SERVICE_MAP } from '../data/services';

interface BillingMatrixViewProps {
  onSelectService: (serviceId: string) => void;
}

const CONSOLES_LIST = [
  {
    id: 'cloud-console',
    category: '인프라·AI 관리 화면',
    target: 'Cloud 프로젝트 · IAM 권한 · VM/Cloud Run · Agent Studio · Cloud Billing',
    distinction: 'Google Cloud 플랫폼 본체가 아니라, 이를 웹에서 조작하는 운영 계기판입니다.',
  },
  {
    id: 'admin-console',
    category: '조직·계정 관리 화면',
    target: '회사/학교 임직원 계정 · 보안 정책 · Workspace 앱(Vids, Pics, Studio) 허용 제어',
    distinction: '서버가 아닌 "조직의 사람(ID)과 업무용 앱 라이선스·보안 정책"을 통제합니다.',
  },
  {
    id: 'firebase-console',
    category: '모바일·웹 앱 관리 화면',
    target: 'Firebase Auth 회원 · Firestore DB · App Hosting · Firebase AI Logic 모니터링',
    distinction: '내부적으로 Google Cloud 프로젝트와 연결되나 앱 개발자 친화적인 전용 UI를 제공합니다.',
  },
  {
    id: 'builders-hub',
    category: '개인 개발자 포털 · 회원제',
    target: '개발자 프로필 · Cloud/AI Studio/Firebase 내 프로젝트 통합 조회 · 학습 · 멤버십 혜택',
    distinction: 'Builders Hub는 개인 포털 화면이고, Google Developer Program은 그 안의 멤버십 프로그램입니다.',
  },
];

const PERSONAL_SUB_TIERS = [
  {
    tier: '무료 (Free)',
    storage: '15 GB',
    highlights: [
      'Gemini 앱 기본 모델 및 기본 기능 이용',
      'Gemini Notebook 기본 노트북·소스 한도',
      'Google AI Studio 무료 등급(학습 활용 가능 약관) 별도 이용 가능',
    ],
  },
  {
    tier: 'Google AI Plus (＋ 보완)',
    storage: '400 GB 급',
    highlights: [
      '일상적인 Gemini 앱 · Gemini Notebook 사용 한도 약 2배 확대',
      '입문형 창작 및 Google One 스토리지 가족 공유 지원',
      '최상위 Pro/Ultra 전용 고중량 생성 한도와는 차등 적용',
    ],
  },
  {
    tier: 'Google AI Pro',
    storage: '2 TB ~ 5 TB 급',
    highlights: [
      '구 Gemini Advanced 계보의 전문가용 표준 구독',
      'Gemini 앱 · Gemini Notebook 대용량 소스(수백 개) 및 심층 연구 한도 대폭 확대',
      'Google Flow 창작 크레딧 및 Google AI Studio 연동 월간 API 크레딧 혜택 제공',
    ],
  },
  {
    tier: 'Google AI Ultra',
    storage: '20 TB+ 급',
    highlights: [
      '대규모 영상(Veo)·에이전트 작업을 위한 최상위 파워유저 플랜',
      'Pro 대비 압도적인 생성 한도 및 Flow / AI Studio 대규모 우선 크레딧 제공',
      '프리미엄 생태계 번들(YouTube Premium 등 지역별 혜택) 포함',
    ],
  },
];

const BILLING_TRACKS = [
  {
    id: 'sub-workspace',
    kind: '조직 구독',
    title: 'Google Workspace 에디션 (Business · Enterprise · Education)',
    unlocks: 'Gmail, Docs, Sheets, Vids, Pics, Workspace Studio, AppSheet(Core) 및 조직 내 Gemini 보호 약관',
    note: '구성원 시트(인원수)당 월간/연간 과금. 입력 데이터가 외부 모델 학습에 사용되지 않습니다.',
  },
  {
    id: 'sub-gemini-enterprise',
    kind: '조직 구독',
    title: 'Gemini Enterprise 앱 라이선스 (구 Agentspace)',
    unlocks: '전사 통합 검색(Jira·ServiceNow·SharePoint·BigQuery 등) 및 임직원용 에이전트 포털 이용 권한',
    note: '임직원 시트 라이선스이며, 백엔드 커스텀 에이전트 API 실행 비용(Cloud Billing)과는 별도입니다.',
  },
  {
    id: 'bill-gemini-api',
    kind: 'API 과금',
    title: 'Gemini API 무료 · 유료 등급 (Pay-as-you-go)',
    unlocks: 'Google AI Studio 및 외부 앱에서의 Gemini · Imagen · Veo · Embedding 호출 한도(RPM/TPM)',
    note: '무료 등급은 테스트용(데이터가 품질 개선에 쓰일 수 있음), 유료 등급은 Cloud Billing 연결 후 실사용 토큰당 과금(데이터 비학습 보장).',
  },
  {
    id: 'bill-cloud',
    kind: '인프라 종량 과금',
    title: 'Google Cloud Billing',
    unlocks: 'Gemini Enterprise Agent Platform(구 Vertex AI), BigQuery, Cloud Run, Storage, Firebase Blaze 플랜',
    note: '모든 클라우드 인프라·엔터프라이즈 모델 호출·스토리지 실사용량이 집결되는 최상위 결제 계정입니다.',
  },
  {
    id: 'bill-colab',
    kind: '컴퓨팅 단위 과금',
    title: 'Colab 유료 플랜 · 컴퓨팅 단위 (Compute Units)',
    unlocks: '일반 Google Colab에서의 고성능 GPU(A100·L4 등) 우선 배정 및 장시간 백그라운드 런타임',
    note: 'Cloud Billing과 분리된 일반 Colab 자체 결제 체계입니다(기업 통합 과금은 Colab Enterprise 사용).',
  },
];

export const BillingMatrixView: React.FC<BillingMatrixViewProps> = ({ onSelectService }) => {
  return (
    <div className="space-y-6">
      {/* Group 1: Management Consoles vs Personal Portal */}
      <section className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-4 flex items-center gap-2">
          <LayoutDashboard className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
          <div>
            <h2 className="text-base font-extrabold text-slate-900 sm:text-lg dark:text-white">
              하위 그룹 1 — 관리 화면(Console) 3종 vs 개발자 개인 포털 구분
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              플랫폼 자체와 그것을 다루는 관리 화면을 분리하면 어디로 접속해 무엇을 설정해야 하는지 헷갈리지 않습니다.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
          {CONSOLES_LIST.map((item) => {
            const svc = SERVICE_MAP[item.id];
            if (!svc) return null;
            return (
              <div
                key={item.id}
                onClick={() => onSelectService(item.id)}
                className="flex cursor-pointer flex-col justify-between rounded-xl border border-slate-200/90 bg-slate-50/70 p-4 transition hover:border-indigo-400 hover:bg-white hover:shadow-sm dark:border-slate-700 dark:bg-slate-800/50"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-indigo-100 px-2 py-0.5 text-[10px] font-bold text-indigo-800 dark:bg-indigo-900/60 dark:text-indigo-200">
                      {item.category}
                    </span>
                    {svc.links[0] && (
                      <a
                        href={svc.links[0].url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-600 hover:underline dark:text-blue-400"
                      >
                        <span>콘솔 열기</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                  <h3 className="mt-2 text-sm font-extrabold text-slate-900 dark:text-white">
                    {svc.name}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-700 dark:text-slate-300">
                    <strong>관리 대상:</strong> {item.target}
                  </p>
                </div>
                <p className="mt-3 rounded-lg bg-white p-2.5 text-[11px] font-medium text-slate-600 ring-1 ring-slate-200/80 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-700">
                  {item.distinction}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Group 2A: Personal Google AI Subscription Tiers */}
      <section className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <CreditCard className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            <div>
              <h2 className="text-base font-extrabold text-slate-900 sm:text-lg dark:text-white">
                하위 그룹 2 — 개인용 Google AI 구독 체계 (Plus · Pro · Ultra)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                기존 단일 유료 플랜에서 입문형 Plus와 최상위 Ultra를 포함한 3단계 구독 체계로 세분화되었습니다.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onSelectService('sub-google-ai')}
            className="rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-bold text-white shadow-sm hover:bg-blue-700"
          >
            공식 구독 상세 · 링크 보기
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
          {PERSONAL_SUB_TIERS.map((t, idx) => (
            <div
              key={t.tier}
              className={`rounded-xl border p-4 ${
                idx === 2
                  ? 'border-blue-400 bg-blue-50/40 ring-1 ring-blue-400/30 dark:border-blue-700 dark:bg-blue-950/25'
                  : 'border-slate-200/90 bg-slate-50/60 dark:border-slate-700 dark:bg-slate-800/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">{t.tier}</h3>
                <span className="rounded-full bg-slate-200/80 px-2 py-0.5 text-[10px] font-bold text-slate-700 dark:bg-slate-700 dark:text-slate-200">
                  스토리지 {t.storage}
                </span>
              </div>
              <ul className="mt-3 space-y-2 text-xs text-slate-700 dark:text-slate-300">
                {t.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-1.5">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Critical 2026 Subscription Gotcha Banner */}
        <div className="mt-4 flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50/80 p-3.5 dark:border-rose-800/70 dark:bg-rose-950/30">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
          <div className="text-xs leading-relaxed text-rose-900 dark:text-rose-200">
            <strong>2026 과금·권한 핵심 주의사항:</strong> 개인이 <strong>Google AI Pro / Ultra</strong>를 구독하더라도 (프로모션으로 지급되는 일부 월간 개발자 크레딧 외에는) 자체 서비스의 무제한 <strong>Gemini API 종량 과금</strong>을 대체하지 않습니다. 또한 2026년 6월 18일부터 개인 AI 구독으로는 <strong>Gemini CLI 및 Gemini Code Assist IDE 확장</strong>을 인증할 수 없으므로 개인 개발자는 <strong>Antigravity / Antigravity CLI</strong>를 사용해야 합니다.
          </div>
        </div>
      </section>

      {/* Group 2B: Organization Licenses vs Pay-as-you-go Usage Billing */}
      <section className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-4 flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-400" />
          <div>
            <h2 className="text-base font-extrabold text-slate-900 sm:text-lg dark:text-white">
              조직 시트 라이선스 vs API · 클라우드 사용량 과금 매핑
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              "사람 수대로 내는 구독 라이선스"와 "호출·연산한 만큼 내는 종량 과금"을 명확히 나누어 확인하세요.
            </p>
          </div>
        </div>

        <div className="space-y-2.5">
          {BILLING_TRACKS.map((track) => (
            <div
              key={track.id}
              onClick={() => onSelectService(track.id)}
              className="flex cursor-pointer flex-col justify-between gap-2 rounded-xl border border-slate-200/90 bg-slate-50/50 p-4 transition hover:border-blue-400 hover:bg-white md:flex-row md:items-center dark:border-slate-700 dark:bg-slate-800/40"
            >
              <div className="space-y-1 md:max-w-xl">
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-slate-900 px-2 py-0.5 text-[10px] font-bold text-white dark:bg-slate-200 dark:text-slate-900">
                    {track.kind}
                  </span>
                  <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                    {track.title}
                  </h3>
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-200">
                  <strong>연결 대상:</strong> {track.unlocks}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{track.note}</p>
              </div>
              <span className="shrink-0 text-xs font-bold text-blue-600 dark:text-blue-400">
                상세 및 요금표 링크 →
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
