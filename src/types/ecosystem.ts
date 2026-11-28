export type LayerId =
  | 'apps'
  | 'devtools'
  | 'apis'
  | 'cloud'
  | 'models'
  | 'labs'
  | 'governance'
  | 'sunset';

export type ServiceStatus =
  | 'active'        // 정상 운영
  | 'labs'          // Google Labs 실험 / 프리뷰
  | 'restricted'    // 개인 경로 중단 · 기업/유료 유지
  | 'sunset_soon'   // 읽기 전용 / 종료 예정
  | 'sunset';       // 종료 완료 / 타 서비스로 통합

export type AudienceTag = '개인' | '조직' | '개발자' | '기업' | '연구자';

export interface HistoryEvent {
  date: string;
  title: string;
  detail: string;
  type: 'launch' | 'rebrand' | 'merge' | 'restrict' | 'sunset';
}

export interface ExternalLink {
  label: string;
  url: string;
  kind: 'product' | 'docs' | 'console' | 'notice';
}

export interface ServiceNode {
  id: string;
  name: string;
  koreanSub: string;
  layer: LayerId;
  subGroup: string;
  parentServiceId?: string;
  status: ServiceStatus;
  formerNames: string[];
  replacedByIds?: string[];
  summary: string;
  description: string;
  confusionTip?: string;
  audiences: AudienceTag[];
  badges: string[];
  isAddedInUpdate?: boolean;
  heroRank?: number; // 1~4 for top spotlight cards inspired by the Google AI Ecosystem infographic
  links: ExternalLink[];
  history: HistoryEvent[];
}

export type EdgeRelationType =
  | 'model_powers'        // 기반 모델 공급
  | 'api_sdk'             // API·SDK·프레임워크 호출/연결
  | 'cloud_infra'         // 클라우드 배포·실행·호스팅
  | 'hierarchy'           // 상위 플랫폼·제품군 소속
  | 'governance_billing'  // 콘솔 관리·구독·크레딧·과금
  | 'rebrand_merge';      // 명칭 변경·통폐합·후속 전환

export interface EcosystemEdge {
  id: string;
  source: string;
  target: string;
  type: EdgeRelationType;
  label: string;
}

export interface ScenarioStep {
  stepNum: number;
  stage: string;
  nodeIds: string[];
  note: string;
}

export interface ScenarioPath {
  id: string;
  title: string;
  subtitle: string;
  persona: string;
  accentColor: string;
  steps: ScenarioStep[];
}

export interface ComparisonColumn {
  serviceId: string;
  name: string;
  badge: string;
  role: string;
  targetUser: string;
  codingLevel: string;
  billingModel: string;
  keyDifference: string;
}

export interface ComparisonGroup {
  id: string;
  title: string;
  question: string;
  takeaway: string;
  columns: ComparisonColumn[];
}

export interface LineageStep {
  name: string;
  period: string;
  status: 'past' | 'current' | 'restricted' | 'sunset_soon' | 'sunset';
  serviceId?: string;
  note: string;
}

export interface LineageChain {
  id: string;
  title: string;
  category: '명칭 변경·복원' | '서비스 통합' | '역할 분리·전환' | '종료·기능 내재화';
  summary: string;
  caution?: string;
  steps: LineageStep[];
}

export interface LayerMeta {
  id: LayerId;
  number: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  colorKey: 'blue' | 'orange' | 'violet' | 'cyan' | 'emerald' | 'amber' | 'indigo' | 'rose';
}
