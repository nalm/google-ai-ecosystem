import { LayerMeta, ServiceNode } from '../types/ecosystem';
import { SERVICES_PART_1 } from './servicesPart1';
import { SERVICES_PART_2 } from './servicesPart2';

export const LAYERS_META: LayerMeta[] = [
  {
    id: 'apps',
    number: 1,
    title: '사용자·비즈니스 앱',
    shortTitle: '1. 사용자 앱',
    subtitle: '사람과 조직이 직접 사용하는 AI·협업·크리에이티브·BI 서비스',
    colorKey: 'blue',
  },
  {
    id: 'devtools',
    number: 2,
    title: '개발·자동화 도구',
    shortTitle: '2. 개발·자동화',
    subtitle: '앱, 에이전트, 데이터 노트북, 자동화를 만드는 작업 환경',
    colorKey: 'orange',
  },
  {
    id: 'apis',
    number: 3,
    title: 'API · SDK · 개발 프레임워크',
    shortTitle: '3. API·SDK·엣지',
    subtitle: 'AI 모델과 내가 만드는 프로그램·온디바이스 기기를 연결하는 코드 도구',
    colorKey: 'violet',
  },
  {
    id: 'cloud',
    number: 4,
    title: '클라우드·앱 운영 플랫폼',
    shortTitle: '4. 클라우드·인프라',
    subtitle: '실행·저장·데이터 분석·전사 에이전트 배포를 지탱하는 기반 플랫폼',
    colorKey: 'cyan',
  },
  {
    id: 'models',
    number: 5,
    title: 'AI 모델 (범용 · 오픈 · 과학)',
    shortTitle: '5. AI 모델',
    subtitle: '모든 앱과 플랫폼에 지능·생성·과학적 추론 능력을 공급하는 기반 기술',
    colorKey: 'emerald',
  },
  {
    id: 'labs',
    number: 6,
    title: 'Google Labs · 실험 서비스',
    shortTitle: '6. Labs 실험',
    subtitle: '소속·출시 상태 태그로서 운영되는 차세대 AI 프로토타입 및 실험 제품군',
    colorKey: 'amber',
  },
  {
    id: 'governance',
    number: 7,
    title: '관리 화면 · 회원 · 결제',
    shortTitle: '7. 관리·구독·과금',
    subtitle: '플랫폼을 제어하는 관리 콘솔과 개인 포털, 구독 라이선스 및 종량 과금 체계',
    colorKey: 'indigo',
  },
  {
    id: 'sunset',
    number: 8,
    title: '종료 · 통합 · 전환 이력',
    shortTitle: '8. 종료·통합 이력',
    subtitle: '단독 운영을 마치고 차세대 주력 플랫폼으로 흡수·전환되었거나 종료 예정인 서비스',
    colorKey: 'rose',
  },
];

export const ALL_SERVICES: ServiceNode[] = [...SERVICES_PART_1, ...SERVICES_PART_2];

export const SERVICE_MAP: Record<string, ServiceNode> = Object.fromEntries(
  ALL_SERVICES.map((s) => [s.id, s])
);
