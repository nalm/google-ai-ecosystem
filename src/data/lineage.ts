import { LineageChain } from '../types/ecosystem';

export const LINEAGE_CHAINS: LineageChain[] = [
  {
    id: 'lin-datastudio',
    title: 'Data Studio → Looker Studio → Data Studio 명칭 복원',
    category: '명칭 변경·복원',
    summary: '엔터프라이즈 BI인 Looker와의 브랜드 혼선을 해결하기 위해 2026년 4월 3년 반 만에 원래 이름으로 되돌아온 대표 사례입니다.',
    caution: '기존 Looker Studio 보고서 링크와 데이터 소스 권한은 깨지지 않고 자동으로 Data Studio로 연결됩니다. Looker와는 여전히 별도 제품입니다.',
    steps: [
      { name: 'Google Data Studio', period: '2016.05 ~ 2022.10', status: 'past', note: '무료 셀프서비스 대시보드·리포팅 도구로 탄생' },
      { name: 'Looker Studio', period: '2022.10 ~ 2026.04', status: 'past', note: 'Google Cloud BI 브랜드 단일화를 위해 개칭했으나 Looker 본체와 혼동 발생' },
      { name: 'Data Studio (및 Pro)', period: '2026.04 ~ 현재', status: 'current', serviceId: 'data-studio', note: '원래 명칭으로 공식 복원 및 BigQuery·Colab 연동 프런트엔드로 확장' },
    ],
  },
  {
    id: 'lin-notebook',
    title: 'Project Tailwind → NotebookLM → Gemini Notebook',
    category: '명칭 변경·복원',
    summary: 'Google Labs 실험에서 출발해 출처 기반 연구 AI의 대명사가 된 뒤, 2026년 7월 Gemini 패밀리 브랜드로 통합되었습니다.',
    steps: [
      { name: 'Project Tailwind', period: '2023.05 ~ 2023.07', status: 'past', note: 'Google I/O 2023에서 첫선을 보인 AI 노트 프로토타입' },
      { name: 'NotebookLM', period: '2023.07 ~ 2026.07', status: 'past', note: '오디오 오버뷰·인용 요약으로 세계적 인기를 얻은 연구 도구' },
      { name: 'Gemini Notebook', period: '2026.07.16 ~ 현재', status: 'current', serviceId: 'gemini-notebook', note: 'notebook.google 도메인 및 Gemini 앱·구독 생태계와 긴밀히 결합' },
    ],
  },
  {
    id: 'lin-vertex',
    title: 'AI Platform → Vertex AI → Gemini Enterprise Agent Platform',
    category: '명칭 변경·복원',
    summary: '전통적인 머신러닝 모델 학습 플랫폼에서 자율 엔터프라이즈 에이전트 구축·거버넌스 플랫폼으로 진화했습니다.',
    caution: '하위 실험 화면이었던 Vertex AI Studio 역시 "Agent Studio"로 함께 이름이 바뀌었습니다.',
    steps: [
      { name: 'Cloud AI Platform', period: '~ 2021.05', status: 'past', note: '초기 머신러닝 학습·서빙 서비스' },
      { name: 'Vertex AI (+ Agent Builder)', period: '2021.05 ~ 2026.04', status: 'past', note: '통합 ML 및 생성형 AI 플랫폼으로 성장' },
      { name: 'Gemini Enterprise Agent Platform', period: '2026.04 ~ 현재', status: 'current', serviceId: 'gemini-enterprise-agent-platform', note: '전사 에이전트 구축(Agent Studio·ADK)·실행(Agent Runtime)·통제(Model Armor) 통합' },
    ],
  },
  {
    id: 'lin-agentspace',
    title: 'Google Agentspace → Gemini Enterprise 앱',
    category: '명칭 변경·복원',
    summary: '기업 내부 검색과 노코드 에이전트 실행을 결합했던 Agentspace가 임직원용 대표 AI 업무 포털 브랜드로 자리 잡았습니다.',
    steps: [
      { name: 'Google Agentspace', period: '2024.12 ~ 2025.10', status: 'past', note: '사내 SaaS 통합 검색 및 에이전트 갤러리 플랫폼 출시' },
      { name: 'Gemini Enterprise 앱', period: '2025.10 ~ 현재', status: 'current', serviceId: 'gemini-enterprise-app', note: '조직 데이터·도구에 연결된 전사 AI 출입문으로 리브랜딩' },
    ],
  },
  {
    id: 'lin-flow',
    title: 'VideoFX · Whisk · ImageFX → Google Flow & ProducerAI → Flow Music',
    category: '서비스 통합',
    summary: '프롬프트 한 줄씩 테스트하던 개별 미디어 실험 도구들이 전문 크리에이티브 스튜디오인 Flow 패밀리로 집결했습니다.',
    caution: 'Whisk는 2026년 4월 30일 명확히 종료·통합되었고, ImageFX 역시 주요 생성 기능의 Flow 통합이 발표되었으나 종료일을 Whisk와 동일하다고 단정하지 않고 별도 이력으로 관리합니다.',
    steps: [
      { name: 'ImageFX · VideoFX · Whisk', period: '2024 ~ 2026.04', status: 'sunset', serviceId: 'sunset-whisk', note: 'Labs FX 산하 개별 이미지·레퍼런스 리믹스·영상 실험 운영 (Whisk 2026.04.30 종료)' },
      { name: 'Google Flow', period: '2025.05 출시 · 2026 통합', status: 'current', serviceId: 'google-flow', note: 'Veo·Imagen·Nano Banana 기반 올인원 영상·이미지 스튜디오로 흡수' },
      { name: 'MusicFX · ProducerAI → Flow Music', period: '2024 ~ 2026 현재', status: 'current', serviceId: 'google-flow-music', note: 'Lyria 기반 음악·노래 프로듀싱 전용 스튜디오(Google Flow Music)로 편성' },
    ],
  },
  {
    id: 'lin-idx-firebase-studio',
    title: 'Project IDX → Firebase Studio → 종료 예정 (AI Studio & Antigravity로 이관)',
    category: '역할 분리·전환',
    summary: '어중간한 브라우저 클라우드 IDE를 유지하는 대신, 즉시 웹 실험은 AI Studio로·본격 에이전트 코딩은 Antigravity로 선택과 집중을 단행했습니다.',
    caution: 'Firebase Studio 종료는 오직 웹 개발 환경(IDE)의 종료일 뿐이며, Firebase 플랫폼 본체나 배포된 Firebase 앱은 전혀 영향받지 않습니다.',
    steps: [
      { name: 'Project IDX', period: '2023.08 ~ 2025.04', status: 'past', note: 'Nix·클라우드 VM 기반 풀스택 웹 IDE 프리뷰' },
      { name: 'Firebase Studio', period: '2025.04.15 ~ 2026.06.22(신규 중단)', status: 'sunset_soon', serviceId: 'sunset-firebase-studio', note: '2026.06.22 신규 생성 중단, 2027.03.22 최종 종료 및 데이터 삭제 예정' },
      { name: 'Google AI Studio + Antigravity', period: '2026 ~ 현재 표준', status: 'current', serviceId: 'antigravity', note: '빠른 프롬프트 앱 프로토타입은 AI Studio, 풀스택 에이전트 개발은 Antigravity가 분담' },
    ],
  },
  {
    id: 'lin-cli-codeassist',
    title: 'Gemini CLI · Code Assist (개인용 중단) → Antigravity & 기업 트랙 분리',
    category: '역할 분리·전환',
    summary: '2026년 6월 18일을 기해 개인 무료·AI Pro/Ultra 경로는 Antigravity 생태계로 일원화되고, 기존 도구는 기업·유료 API 전용으로 남았습니다.',
    caution: 'Gemini CLI와 Code Assist가 "완전 종료"된 것은 아닙니다! 기업용 Standard·Enterprise 라이선스 및 유료 Gemini API 키 경로는 계속 작동합니다.',
    steps: [
      { name: 'Duet AI → Code Assist & Gemini CLI', period: '2023 ~ 2026.06', status: 'past', note: '개인 무료 사용자부터 기업까지 모두 같은 CLI·IDE 확장을 혼용' },
      { name: '개인 무료·Pro/Ultra 경로 중단', period: '2026.06.18 시행', status: 'restricted', serviceId: 'gemini-cli', note: '개인 인증 차단 (기업 라이선스·유료 API 키 경로만 유지)' },
      { name: 'Antigravity & Antigravity CLI', period: '2026.06 ~ 현재 개인/범용 표준', status: 'current', serviceId: 'antigravity-cli', note: '멀티에이전트 아키텍처를 공유하는 차세대 통합 IDE 및 CLI(agy)' },
    ],
  },
  {
    id: 'lin-jules',
    title: 'Jules (비동기 코딩 에이전트) → 읽기 전용 및 2026년 말 종료',
    category: '종료·기능 내재화',
    summary: '백그라운드 GitHub 작업 위임 에이전트였던 Jules 역시 에이전트 개발 경험 단일화를 위해 Antigravity로 통합되며 문을 닫습니다.',
    steps: [
      { name: 'Jules 베타·정식 운영', period: '2024.12 ~ 2026.11.11', status: 'past', note: '클라우드 VM 기반 비동기 이슈 해결·PR 생성 에이전트' },
      { name: 'Jules 읽기 전용 기간', period: '2026.11.11 ~ 2026.12.31', status: 'sunset_soon', serviceId: 'sunset-jules', note: '현재 상태: 신규 작업 불가, 과거 세션 열람·로그 내보내기만 가능 (12.31 최종 종료)' },
      { name: 'Google Antigravity 통합', period: '현재 주력', status: 'current', serviceId: 'antigravity', note: '대화형·백그라운드 서브에이전트 작업을 Antigravity에서 통합 수행' },
    ],
  },
  {
    id: 'lin-opal',
    title: 'Opal (노코드 미니앱 실험) → 2026.11.17 종료 & Gemini Skills 전환',
    category: '종료·기능 내재화',
    summary: '시각적 노드 기반 미니앱 빌더 실험을 마치고, 반복 활용 가능한 맞춤형 지시 체계인 Gemini의 Skills로 방향을 선회했습니다.',
    caution: '기존 Opal 앱은 더 이상 실행되지 않으며 자동 이전도 되지 않습니다. 원본 파일은 Google Drive(My Drive > Opal)에 보존되므로 직접 텍스트를 옮겨야 합니다.',
    steps: [
      { name: 'Google Labs Opal', period: '2025.07 ~ 2026.11.17', status: 'sunset', serviceId: 'sunset-opal', note: '노코드 비주얼 미니앱 실험 운영 후 2026.11.17 공식 종료' },
      { name: 'Skills in Gemini & Workspace Studio', period: '2026.11 ~ 현재', status: 'current', serviceId: 'gemini-app', note: '개인 반복 작업은 Gemini Skills로, 조직 업무 자동화는 Workspace Studio로 대응' },
    ],
  },
  {
    id: 'lin-makersuite-sdk',
    title: 'MakerSuite / PaLM API / 구 SDK → AI Studio / Gemini API / Gen AI SDK',
    category: '명칭 변경·복원',
    summary: '초기 텍스트 중심 API와 이원화되어 있던 클라이언트 라이브러리들이 멀티모달 단일 체계로 정비되었습니다.',
    steps: [
      { name: 'MakerSuite & PaLM API', period: '2023.03 ~ 2023.12', status: 'past', note: '초기 프롬프트 실험 도구와 텍스트 API' },
      { name: '분리된 구형 Gemini/Vertex SDK들', period: '2023.12 ~ 2024.12', status: 'past', note: 'google-generativeai와 vertexai 패키지가 나뉘어 코드 호환 불편' },
      { name: 'AI Studio + Gemini API + Gen AI SDK', period: '2025 ~ 현재', status: 'current', serviceId: 'google-gen-ai-sdk', note: '단일 통합 SDK(google-genai) 및 클라이언트용 Firebase AI Logic(구 Vertex AI in Firebase) 완성' },
    ],
  },
  {
    id: 'lin-edge-mariner-mixboard',
    title: '기타 주요 전환: TensorFlow Lite → LiteRT, Mariner 내재화, Mixboard 종료',
    category: '종료·기능 내재화',
    summary: '온디바이스 추론 엔진의 리브랜딩과 실험 프로토타입들의 기술 흡수·정리 이력입니다.',
    steps: [
      { name: 'TensorFlow Lite → Google AI Edge (LiteRT)', period: '2024.09 리브랜딩 ~ 현재', status: 'current', serviceId: 'google-ai-edge', note: 'Gemma·다중 프레임워크 온디바이스 추론 런타임으로 진화' },
      { name: 'Project Mariner 단독 중단 → 제품 내재화', period: '2026.05.04 중단', status: 'sunset', serviceId: 'sunset-mariner', note: '웹 조작 기술이 Gemini API·Search AI Mode·Gemini in Chrome에 흡수' },
      { name: 'Mixboard 종료', period: '2026.09.28 종료', status: 'sunset', serviceId: 'sunset-mixboard', note: '초기 컨셉 보드 실험 종료 (협업 공간 실험은 Tabletop 등이 진행)' },
    ],
  },
];
