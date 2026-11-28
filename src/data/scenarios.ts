import { ScenarioPath } from '../types/ecosystem';

export const SCENARIO_PATHS: ScenarioPath[] = [
  {
    id: 'proto-webapp',
    title: '아이디어 → AI 웹앱 초고속 출시',
    subtitle: '혼자서 빠르게 프로토타입을 만들고 실제 URL로 배포하고 싶을 때',
    persona: '1인 메이커 · 스타트업 · 기획/개발자',
    accentColor: 'violet',
    steps: [
      {
        stepNum: 1,
        stage: 'UI 초안 · 프롬프트 실험',
        nodeIds: ['labs-stitch', 'google-ai-studio'],
        note: 'Stitch로 화면 시안을 잡고 Google AI Studio에서 프롬프트와 앱 프로토타입을 즉시 테스트합니다.',
      },
      {
        stepNum: 2,
        stage: '모델 · API · SDK 연결',
        nodeIds: ['model-gemini', 'model-nano-banana', 'gemini-api', 'google-gen-ai-sdk'],
        note: 'AI Studio에서 발급한 키로 Gemini API와 Google Gen AI SDK를 연결합니다.',
      },
      {
        stepNum: 3,
        stage: '에이전트 기반 본격 구현',
        nodeIds: ['antigravity', 'antigravity-cli'],
        note: '프로토타입 코드를 로컬/GitHub로 가져와 Antigravity 에이전트와 함께 기능·테스트를 완성합니다.',
      },
      {
        stepNum: 4,
        stage: '서버리스 배포 · DB 운영',
        nodeIds: ['cloud-run', 'firebase', 'firebase-components'],
        note: '백엔드·컨테이너는 Cloud Run에, 로그인·실시간 DB는 Firebase(Auth·Firestore)에 올립니다.',
      },
      {
        stepNum: 5,
        stage: '콘솔 관리 · 과금',
        nodeIds: ['firebase-console', 'bill-gemini-api', 'sub-google-ai'],
        note: '초기엔 무료 등급이나 AI Pro/Ultra 월간 크레딧으로 실험하고, 상용 출시 시 유료 API 등급으로 전환합니다.',
      },
    ],
  },
  {
    id: 'mobile-ondevice',
    title: '모바일 · 온디바이스 하이브리드 AI 앱',
    subtitle: '스마트폰 앱에서 서버 없이 안전하게 Gemini를 부르거나 오프라인 모델을 돌릴 때',
    persona: 'Android · iOS · Flutter 앱 개발자',
    accentColor: 'emerald',
    steps: [
      {
        stepNum: 1,
        stage: '모바일 개발 환경',
        nodeIds: ['android-studio', 'antigravity'],
        note: 'Android Studio 또는 Antigravity에서 앱 코드와 에뮬레이터를 구성합니다.',
      },
      {
        stepNum: 2,
        stage: '클라이언트 SDK · 로컬 런타임',
        nodeIds: ['firebase-ai-logic', 'google-ai-edge'],
        note: '클라우드 호출은 백엔드 없이 안전한 Firebase AI Logic으로, 오프라인 추론은 Google AI Edge(LiteRT)로 연결합니다.',
      },
      {
        stepNum: 3,
        stage: '클라우드 & 경량 오픈 모델',
        nodeIds: ['model-gemini', 'model-gemma', 'model-embedding-gemma'],
        note: '고난도 추론은 Gemini가, 기기 내 오프라인 처리·로컬 검색은 Gemma 4와 EmbeddingGemma가 맡습니다.',
      },
      {
        stepNum: 4,
        stage: '앱 백엔드 · 위변조 보안',
        nodeIds: ['firebase', 'firebase-components', 'firebase-console'],
        note: 'Firebase App Check로 무단 API 키 도용을 차단하고 Firestore·Auth로 앱 데이터를 운영합니다.',
      },
    ],
  },
  {
    id: 'enterprise-agent',
    title: '사내 데이터 연결 엔터프라이즈 에이전트 구축',
    subtitle: '회사 보안·거버넌스 안에서 사내 DB·문서를 활용하는 자율 에이전트를 배포할 때',
    persona: '기업 IT · AI 엔지니어링 팀 · 데이터 조직',
    accentColor: 'cyan',
    steps: [
      {
        stepNum: 1,
        stage: '에이전트 설계 · 코드 개발',
        nodeIds: ['agent-studio', 'adk', 'genkit', 'mcp-a2a'],
        note: '로우코드 프로토타이핑은 Agent Studio에서, 복잡한 멀티에이전트·MCP 오케스트레이션은 ADK/Genkit으로 개발합니다.',
      },
      {
        stepNum: 2,
        stage: '클라우드 AI 플랫폼 · 보안 런타임',
        nodeIds: ['google-cloud', 'gemini-enterprise-agent-platform', 'model-garden-runtime'],
        note: '구 Vertex AI인 Gemini Enterprise Agent Platform의 Agent Runtime에 배포하고 Model Armor로 보안을 통제합니다.',
      },
      {
        stepNum: 3,
        stage: '사내 데이터 · BI 연결',
        nodeIds: ['bigquery', 'cloud-storage', 'cloud-sql', 'looker'],
        note: 'BigQuery·Cloud SQL·Storage의 사내 데이터를 그라운딩하고 Looker 거버넌스 지표와 결합합니다.',
      },
      {
        stepNum: 4,
        stage: '전사 임직원 포털 배포',
        nodeIds: ['gemini-enterprise-app', 'gemini-code-assist'],
        note: '완성된 에이전트를 임직원용 Gemini Enterprise 앱(구 Agentspace)에 게시합니다.',
      },
      {
        stepNum: 5,
        stage: '조직 관리 · 이중 과금 구조 파악',
        nodeIds: ['cloud-console', 'bill-cloud', 'sub-gemini-enterprise'],
        note: '인프라·토큰 비용은 Cloud Billing으로, 임직원 포털 접근 권한은 Gemini Enterprise 라이선스로 각각 관리합니다.',
      },
    ],
  },
  {
    id: 'workspace-automation',
    title: '코딩 없는 팀 업무 · 문서 · 리포트 자동화',
    subtitle: '메일·시트·회의·대시보드·커스텀 업무 앱을 유기적으로 자동화하고 싶을 때',
    persona: '현업 실무자 · 운영팀 · 조직 관리자',
    accentColor: 'blue',
    steps: [
      {
        stepNum: 1,
        stage: '일상 협업 · 자료 연구',
        nodeIds: ['workspace-core', 'workspace-productivity', 'gemini-notebook'],
        note: 'Gmail·Docs·Sheets·Calendar의 실무 자료를 다루고 핵심 문서는 Gemini Notebook에 모아 분석합니다.',
      },
      {
        stepNum: 2,
        stage: '에이전트 흐름 · 노코드 앱 · 스크립트',
        nodeIds: ['workspace-studio', 'appsheet', 'apps-script'],
        note: '작업 흐름 자동화는 Workspace Studio, 입력 폼·현장 앱은 AppSheet, 정밀 로직은 Apps Script로 분담합니다.',
      },
      {
        stepNum: 3,
        stage: '시각 제작 · 대시보드 공유',
        nodeIds: ['google-vids', 'google-pics', 'data-studio'],
        note: '발표 영상·이미지는 Vids·Pics로 만들고, 누적된 시트·BigQuery 지표는 Data Studio(구 Looker Studio)로 시각화합니다.',
      },
      {
        stepNum: 4,
        stage: '조직 정책 · 구독 관리',
        nodeIds: ['admin-console', 'sub-workspace'],
        note: 'Google Admin Console에서 부서별 앱 사용 권한과 Workspace 에디션 라이선스를 관리합니다.',
      },
    ],
  },
  {
    id: 'creative-studio',
    title: '이미지 · 영상 · 음악 멀티미디어 창작',
    subtitle: '기획부터 캐릭터 일관성 유지, 시네마틱 영상, 오리지널 음악까지 제작할 때',
    persona: '크리에이터 · 디자이너 · 마케터 · 영상 제작자',
    accentColor: 'amber',
    steps: [
      {
        stepNum: 1,
        stage: '기반 크리에이티브 모델',
        nodeIds: ['model-veo', 'model-imagen', 'model-nano-banana', 'model-gemini-omni', 'model-lyria'],
        note: '영상(Veo·Gemini Omni), 이미지·편집(Imagen·Nano Banana), 음악(Lyria) 모델이 창작 엔진 역할을 합니다.',
      },
      {
        stepNum: 2,
        stage: '통합 제작 스튜디오 & 마케팅 실험',
        nodeIds: ['google-flow', 'google-flow-music', 'labs-pomelli', 'labs-project-genie'],
        note: 'Whisk·ImageFX가 통합된 Google Flow로 영상을, Flow Music으로 음악을, Pomelli로 브랜드 마케팅 소재를 제작합니다.',
      },
      {
        stepNum: 3,
        stage: '워터마크 검증 · 구독 크레딧',
        nodeIds: ['synthid', 'sub-google-ai'],
        note: 'Google AI Pro / Ultra 구독 크레딧으로 넉넉히 생성하고 SynthID로 AI 생성 출처를 투명하게 관리합니다.',
      },
    ],
  },
  {
    id: 'science-research',
    title: '생명과학 · 의료 · 기후 · 알고리즘 연구 AI 활용',
    subtitle: '논문 탐색을 넘어 가설 수립, 단백질·유전체 분석, 데이터 노트북 실험을 수행할 때',
    persona: '과학 연구자 · 바이오/의료진 · 대학원생 · R&D팀',
    accentColor: 'rose',
    steps: [
      {
        stepNum: 1,
        stage: '문헌 분석 · 가설 설계 파트너',
        nodeIds: ['gemini-notebook', 'labs-co-scientist'],
        note: '수백 편의 논문을 Gemini Notebook에 넣고 Co-Scientist Workbench로 실험 가능한 신규 연구 가설을 도출합니다.',
      },
      {
        stepNum: 2,
        stage: 'DeepMind 과학 · 의료 특화 모델',
        nodeIds: [
          'model-alphafold',
          'model-alphagenome',
          'model-alphaproteo',
          'model-medgemma-txgemma',
          'model-alphaevolve',
          'model-weathernext',
        ],
        note: '생체분자 3D 구조(AlphaFold 3), 유전체 변이(AlphaGenome), 신약·의료 오픈모델(MedGemma·TxGemma)을 투입합니다.',
      },
      {
        stepNum: 3,
        stage: '노트북 실험 · 대규모 연산',
        nodeIds: ['google-colab', 'colab-enterprise', 'kaggle', 'bigquery', 'bill-colab'],
        note: 'Colab / Kaggle 노트북과 BigQuery에서 대규모 실험 데이터를 분석·시각화합니다.',
      },
    ],
  },
];
