import { EcosystemEdge } from '../types/ecosystem';

export const ECOSYSTEM_EDGES: EcosystemEdge[] = [
  // ==========================================
  // 모델 → 앱/플랫폼 (model_powers)
  // ==========================================
  { id: 'e-gem-app', source: 'model-gemini', target: 'gemini-app', type: 'model_powers', label: '핵심 추론·대화 공급' },
  { id: 'e-gem-nb', source: 'model-gemini', target: 'gemini-notebook', type: 'model_powers', label: '장문 출처 추론' },
  { id: 'e-gem-search', source: 'model-gemini', target: 'google-search-ai-mode', type: 'model_powers', label: '쿼리 분해·요약' },
  { id: 'e-gem-chrome', source: 'model-gemini', target: 'gemini-in-chrome', type: 'model_powers', label: '화면·탭 문맥 이해' },
  { id: 'e-gem-ws', source: 'model-gemini', target: 'workspace-core', type: 'model_powers', label: '문서·메일 내장 AI' },
  { id: 'e-gem-wsstudio', source: 'model-gemini', target: 'workspace-studio', type: 'model_powers', label: '에이전트 판단 수행' },
  { id: 'e-gem-entapp', source: 'model-gemini', target: 'gemini-enterprise-app', type: 'model_powers', label: '전사 검색·에이전트 추론' },
  { id: 'e-gem-aistudio', source: 'model-gemini', target: 'google-ai-studio', type: 'model_powers', label: '실험·프로토타입 모델' },
  { id: 'e-gem-agy', source: 'model-gemini', target: 'antigravity', type: 'model_powers', label: '자율 코딩·계획 에이전트' },
  { id: 'e-gem-api', source: 'model-gemini', target: 'gemini-api', type: 'model_powers', label: 'API 모델 호출' },
  { id: 'e-gem-agentplat', source: 'model-gemini', target: 'gemini-enterprise-agent-platform', type: 'model_powers', label: '엔터프라이즈 모델 서빙' },

  { id: 'e-omni-flow', source: 'model-gemini-omni', target: 'google-flow', type: 'model_powers', label: '대화형 영상 편집·물리 이해' },
  { id: 'e-audio-app', source: 'model-gemini-audio', target: 'gemini-app', type: 'model_powers', label: 'Gemini Live 실시간 음성' },
  { id: 'e-audio-nb', source: 'model-gemini-audio', target: 'gemini-notebook', type: 'model_powers', label: '오디오 오버뷰 합성' },
  { id: 'e-emb-api', source: 'model-gemini-embedding', target: 'gemini-api', type: 'model_powers', label: '벡터 임베딩 API' },
  { id: 'e-emb-bq', source: 'model-gemini-embedding', target: 'bigquery', type: 'model_powers', label: '시맨틱 벡터 검색' },

  { id: 'e-nano-app', source: 'model-nano-banana', target: 'gemini-app', type: 'model_powers', label: '대화형 이미지 생성·편집' },
  { id: 'e-nano-pics', source: 'model-nano-banana', target: 'google-pics', type: 'model_powers', label: '업무용 비주얼 편집' },
  { id: 'e-nano-flow', source: 'model-nano-banana', target: 'google-flow', type: 'model_powers', label: '캐릭터·장면 에셋 합성' },
  { id: 'e-veo-flow', source: 'model-veo', target: 'google-flow', type: 'model_powers', label: '시네마틱 영상·사운드 생성' },
  { id: 'e-veo-vids', source: 'model-veo', target: 'google-vids', type: 'model_powers', label: '업무용 영상 클립 생성' },
  { id: 'e-imagen-flow', source: 'model-imagen', target: 'google-flow', type: 'model_powers', label: '고정밀 실사 이미지 생성' },
  { id: 'e-imagen-pics', source: 'model-imagen', target: 'google-pics', type: 'model_powers', label: '고화질 이미지 생성' },
  { id: 'e-lyria-flowmusic', source: 'model-lyria', target: 'google-flow-music', type: 'model_powers', label: '작곡·보컬·트랙 생성' },
  { id: 'e-chirp-agentplat', source: 'model-chirp', target: 'gemini-enterprise-agent-platform', type: 'model_powers', label: '기업용 다국어 ASR/TTS' },

  { id: 'e-genie-pgenie', source: 'model-genie', target: 'labs-project-genie', type: 'model_powers', label: '월드 모델 → 체험 실험 앱' },
  { id: 'e-learnlm-lyw', source: 'model-learnlm', target: 'labs-learn-your-way', type: 'model_powers', label: '교육학 기반 개인화 변환' },
  { id: 'e-gem-cosci', source: 'model-gemini', target: 'labs-co-scientist', type: 'model_powers', label: '다중 에이전트 가설 토론' },
  { id: 'e-gem-stitch', source: 'model-gemini', target: 'labs-stitch', type: 'model_powers', label: 'UI 레이아웃·코드 생성' },
  { id: 'e-gem-pomelli', source: 'model-gemini', target: 'labs-pomelli', type: 'model_powers', label: '브랜드 DNA 분석·카피 생성' },

  { id: 'e-gemma-edge', source: 'model-gemma', target: 'google-ai-edge', type: 'model_powers', label: '온디바이스 로컬 추론' },
  { id: 'e-gemma-kaggle', source: 'model-gemma', target: 'kaggle', type: 'model_powers', label: '공식 가중치 배포·튜닝' },
  { id: 'e-gemma-mg', source: 'model-gemma', target: 'model-garden-runtime', type: 'model_powers', label: '클라우드 오픈 모델 서빙' },
  { id: 'e-gemma-run', source: 'model-gemma', target: 'cloud-run', type: 'model_powers', label: '서버리스 GPU 자체 배포' },
  { id: 'e-embgemma-edge', source: 'model-embedding-gemma', target: 'google-ai-edge', type: 'model_powers', label: '오프라인 멀티모달 검색' },
  { id: 'e-medgemma-mg', source: 'model-medgemma-txgemma', target: 'model-garden-runtime', type: 'model_powers', label: '의료·신약 오픈 모델 배포' },
  { id: 'e-alphafold-cosci', source: 'model-alphafold', target: 'labs-co-scientist', type: 'model_powers', label: '생명과학 구조 검증 연계' },
  { id: 'e-timesfm-bq', source: 'model-earth-timesfm', target: 'bigquery', type: 'model_powers', label: 'BigQuery 시계열 예측' },
  { id: 'e-weather-cloud', source: 'model-weathernext', target: 'google-cloud', type: 'model_powers', label: '기상 예측 데이터 공급' },

  // ==========================================
  // API · SDK · 개발 도구 연결 (api_sdk)
  // ==========================================
  { id: 'e-aistudio-api', source: 'google-ai-studio', target: 'gemini-api', type: 'api_sdk', label: 'API 키 발급·프롬프트 코드 변환' },
  { id: 'e-sdk-api', source: 'google-gen-ai-sdk', target: 'gemini-api', type: 'api_sdk', label: '표준 코드 호출' },
  { id: 'e-sdk-agentplat', source: 'google-gen-ai-sdk', target: 'gemini-enterprise-agent-platform', type: 'api_sdk', label: '인증 전환만으로 엔터프라이즈 이관' },
  { id: 'e-adk-sdk', source: 'adk', target: 'google-gen-ai-sdk', type: 'api_sdk', label: '기반 모델 호출' },
  { id: 'e-adk-mcp', source: 'adk', target: 'mcp-a2a', type: 'api_sdk', label: '에이전트 간 통신·도구 연결' },
  { id: 'e-agy-mcp', source: 'antigravity', target: 'mcp-a2a', type: 'api_sdk', label: 'MCP 서버·스킬 연결' },
  { id: 'e-genkit-api', source: 'genkit', target: 'gemini-api', type: 'api_sdk', label: '서버 플로우·RAG 연결' },
  { id: 'e-fbai-api', source: 'firebase-ai-logic', target: 'gemini-api', type: 'api_sdk', label: '모바일·웹 클라이언트 보안 호출' },
  { id: 'e-fbai-fb', source: 'firebase-ai-logic', target: 'firebase', type: 'api_sdk', label: 'App Check·Auth 연동' },
  { id: 'e-android-fbai', source: 'android-studio', target: 'firebase-ai-logic', type: 'api_sdk', label: 'Android 앱 AI 연동' },
  { id: 'e-android-edge', source: 'android-studio', target: 'google-ai-edge', type: 'api_sdk', label: 'LiteRT 온디바이스 탑재' },
  { id: 'e-gas-wsapi', source: 'apps-script', target: 'workspace-apis', type: 'api_sdk', label: 'Workspace 스크립트 확장' },
  { id: 'e-wsapi-wscore', source: 'workspace-apis', target: 'workspace-core', type: 'api_sdk', label: '외부 앱·에이전트 데이터 연동' },
  { id: 'e-synth-veo', source: 'synthid', target: 'model-veo', type: 'api_sdk', label: '영상·오디오 워터마크 삽입' },
  { id: 'e-synth-imagen', source: 'synthid', target: 'model-imagen', type: 'api_sdk', label: '이미지 워터마크 삽입' },
  { id: 'e-stax-api', source: 'labs-stax', target: 'gemini-api', type: 'api_sdk', label: '모델·프롬프트 벤치마크 호출' },

  // ==========================================
  // 클라우드 배포·실행·데이터 연결 (cloud_infra)
  // ==========================================
  { id: 'e-aistudio-run', source: 'google-ai-studio', target: 'cloud-run', type: 'cloud_infra', label: '원클릭 웹앱 배포' },
  { id: 'e-agy-run', source: 'antigravity', target: 'cloud-run', type: 'cloud_infra', label: '풀스택 서비스·API 배포' },
  { id: 'e-agy-fb', source: 'antigravity', target: 'firebase', type: 'cloud_infra', label: '로컬 에뮬레이터·앱 배포' },
  { id: 'e-adk-runtime', source: 'adk', target: 'model-garden-runtime', type: 'cloud_infra', label: 'Agent Runtime 서버리스 배포' },
  { id: 'e-adk-run', source: 'adk', target: 'cloud-run', type: 'cloud_infra', label: '컨테이너 에이전트 배포' },
  { id: 'e-genkit-run', source: 'genkit', target: 'cloud-run', type: 'cloud_infra', label: '백엔드 AI 워크플로 배포' },
  { id: 'e-genkit-fb', source: 'genkit', target: 'firebase-components', type: 'cloud_infra', label: 'Firebase 함수·App Hosting 배포' },
  { id: 'e-entapp-agentplat', source: 'gemini-enterprise-app', target: 'gemini-enterprise-agent-platform', type: 'cloud_infra', label: '커스텀 에이전트·거버넌스 연동' },
  { id: 'e-entapp-bq', source: 'gemini-enterprise-app', target: 'bigquery', type: 'cloud_infra', label: '사내 정형 데이터 그라운딩' },
  { id: 'e-entapp-ws', source: 'gemini-enterprise-app', target: 'workspace-core', type: 'cloud_infra', label: '사내 문서·메일 통합 검색' },
  { id: 'e-datastudio-bq', source: 'data-studio', target: 'bigquery', type: 'cloud_infra', label: '실시간 대시보드 시각화' },
  { id: 'e-looker-bq', source: 'looker', target: 'bigquery', type: 'cloud_infra', label: 'LookML 시맨틱 분석' },
  { id: 'e-appsheet-sql', source: 'appsheet', target: 'cloud-sql', type: 'cloud_infra', label: '노코드 앱 DB 연결' },
  { id: 'e-colabent-bq', source: 'colab-enterprise', target: 'bigquery', type: 'cloud_infra', label: 'BigQuery 내장 노트북 분석' },
  { id: 'e-shell-cloud', source: 'cloud-shell', target: 'google-cloud', type: 'cloud_infra', label: 'gcloud 인프라 직접 제어' },
  { id: 'e-wsstudio-nb', source: 'workspace-studio', target: 'gemini-notebook', type: 'cloud_infra', label: '자료 자동 동기화·축적' },

  // ==========================================
  // 상위·하위 소속 관계 (hierarchy)
  // ==========================================
  { id: 'h-ws-prod', source: 'workspace-core', target: 'workspace-productivity', type: 'hierarchy', label: 'Workspace 기본 앱 소속' },
  { id: 'h-ws-vids', source: 'workspace-core', target: 'google-vids', type: 'hierarchy', label: 'Workspace 소속 앱' },
  { id: 'h-ws-pics', source: 'workspace-core', target: 'google-pics', type: 'hierarchy', label: 'Workspace 소속 앱' },
  { id: 'h-ws-studio', source: 'workspace-core', target: 'workspace-studio', type: 'hierarchy', label: 'Workspace 소속 자동화' },
  { id: 'h-agy-cli', source: 'antigravity', target: 'antigravity-cli', type: 'hierarchy', label: '동일 에이전트 엔진 터미널판' },
  { id: 'h-gc-agentplat', source: 'google-cloud', target: 'gemini-enterprise-agent-platform', type: 'hierarchy', label: '하위 AI 플랫폼' },
  { id: 'h-gc-bq', source: 'google-cloud', target: 'bigquery', type: 'hierarchy', label: '하위 데이터 서비스' },
  { id: 'h-gc-run', source: 'google-cloud', target: 'cloud-run', type: 'hierarchy', label: '하위 서버리스 실행' },
  { id: 'h-gc-storage', source: 'google-cloud', target: 'cloud-storage', type: 'hierarchy', label: '하위 객체 저장소' },
  { id: 'h-gc-compute', source: 'google-cloud', target: 'compute-engine', type: 'hierarchy', label: '하위 가상머신 인프라' },
  { id: 'h-gc-sql', source: 'google-cloud', target: 'cloud-sql', type: 'hierarchy', label: '하위 관계형 DB' },
  { id: 'h-gc-fb', source: 'google-cloud', target: 'firebase', type: 'hierarchy', label: 'Cloud 프로젝트 기반 앱 플랫폼' },
  { id: 'h-ap-studio', source: 'gemini-enterprise-agent-platform', target: 'agent-studio', type: 'hierarchy', label: '내부 개발·실험 화면' },
  { id: 'h-ap-colab', source: 'gemini-enterprise-agent-platform', target: 'colab-enterprise', type: 'hierarchy', label: '관리형 노트북 환경' },
  { id: 'h-ap-mg', source: 'gemini-enterprise-agent-platform', target: 'model-garden-runtime', type: 'hierarchy', label: '모델 카탈로그·런타임·보안' },
  { id: 'h-fb-comp', source: 'firebase', target: 'firebase-components', type: 'hierarchy', label: '핵심 빌드 모듈' },
  { id: 'h-gem-nano', source: 'model-gemini', target: 'model-nano-banana', type: 'hierarchy', label: 'Gemini 이미지 모델 브랜드' },
  { id: 'h-gem-omni', source: 'model-gemini', target: 'model-gemini-omni', type: 'hierarchy', label: '멀티모달 영상 계열' },
  { id: 'h-gem-audio', source: 'model-gemini', target: 'model-gemini-audio', type: 'hierarchy', label: '네이티브 음성 계열' },
  { id: 'h-gem-emb', source: 'model-gemini', target: 'model-gemini-embedding', type: 'hierarchy', label: '임베딩 계열' },
  { id: 'h-gemma-emb', source: 'model-gemma', target: 'model-embedding-gemma', type: 'hierarchy', label: 'Gemma 임베딩 계열' },
  { id: 'h-gemma-pali', source: 'model-gemma', target: 'model-paligemma-shieldgemma', type: 'hierarchy', label: '비전·안전·함수 파생' },
  { id: 'h-gemma-med', source: 'model-gemma', target: 'model-medgemma-txgemma', type: 'hierarchy', label: '의료·신약 오픈 파생' },
  { id: 'h-stitch-loop', source: 'labs-stitch', target: 'labs-stitch-loop', type: 'hierarchy', label: '연계 개선 에이전트' },

  // ==========================================
  // 관리 화면 · 구독 · 과금 연결 (governance_billing)
  // ==========================================
  { id: 'g-cc-gc', source: 'cloud-console', target: 'google-cloud', type: 'governance_billing', label: '프로젝트·IAM·자원 웹 관리' },
  { id: 'g-cc-ap', source: 'cloud-console', target: 'gemini-enterprise-agent-platform', type: 'governance_billing', label: '콘솔 내 관리·모니터링' },
  { id: 'g-ac-ws', source: 'admin-console', target: 'workspace-core', type: 'governance_billing', label: '조직 사용자·앱 정책 통제' },
  { id: 'g-fc-fb', source: 'firebase-console', target: 'firebase', type: 'governance_billing', label: 'Firebase 앱·서비스 관리' },
  { id: 'g-bh-aistudio', source: 'builders-hub', target: 'google-ai-studio', type: 'governance_billing', label: '개발자 프로젝트·혜택 연결' },
  { id: 'g-bh-fb', source: 'builders-hub', target: 'firebase', type: 'governance_billing', label: '프로젝트 대시보드 통합' },

  { id: 'g-subai-gem', source: 'sub-google-ai', target: 'gemini-app', type: 'governance_billing', label: '사용 한도·고급 모델 혜택' },
  { id: 'g-subai-nb', source: 'sub-google-ai', target: 'gemini-notebook', type: 'governance_billing', label: '노트북·소스 대용량 한도' },
  { id: 'g-subai-flow', source: 'sub-google-ai', target: 'google-flow', type: 'governance_billing', label: '생성 크레딧 부여' },
  { id: 'g-subai-aistudio', source: 'sub-google-ai', target: 'google-ai-studio', type: 'governance_billing', label: 'Pro·Ultra 월간 API 크레딧 혜택' },
  { id: 'g-subws-ws', source: 'sub-workspace', target: 'workspace-core', type: 'governance_billing', label: 'Business·Enterprise 구독' },
  { id: 'g-subent-ent', source: 'sub-gemini-enterprise', target: 'gemini-enterprise-app', type: 'governance_billing', label: '조직 임직원 시트 라이선스' },
  { id: 'g-billc-gc', source: 'bill-cloud', target: 'google-cloud', type: 'governance_billing', label: '인프라 실사용량 정산' },
  { id: 'g-billc-ap', source: 'bill-cloud', target: 'gemini-enterprise-agent-platform', type: 'governance_billing', label: '모델·런타임 종량 과금' },
  { id: 'g-billapi-api', source: 'bill-gemini-api', target: 'gemini-api', type: 'governance_billing', label: '무료 한도·유료 토큰 과금' },
  { id: 'g-billcolab-colab', source: 'bill-colab', target: 'google-colab', type: 'governance_billing', label: '컴퓨팅 단위·Pro 가속기 과금' },

  // ==========================================
  // 종료 · 통합 · 전환 연결 (rebrand_merge)
  // ==========================================
  { id: 'r-opal-gem', source: 'sunset-opal', target: 'gemini-app', type: 'rebrand_merge', label: '2026.11 종료 → Gemini Skills 전환' },
  { id: 'r-opal-wsstudio', source: 'sunset-opal', target: 'workspace-studio', type: 'rebrand_merge', label: '업무 자동화 수요 흡수' },
  { id: 'r-jules-agy', source: 'sunset-jules', target: 'antigravity', type: 'rebrand_merge', label: '2026.12 종료 → Antigravity 통합' },
  { id: 'r-gemcli-agycli', source: 'gemini-cli', target: 'antigravity-cli', type: 'rebrand_merge', label: '개인 경로 → Antigravity CLI 전환' },
  { id: 'r-gca-agy', source: 'gemini-code-assist', target: 'antigravity', type: 'rebrand_merge', label: '개인 개발자 → Antigravity 전환' },
  { id: 'r-fbs-aistudio', source: 'sunset-firebase-studio', target: 'google-ai-studio', type: 'rebrand_merge', label: '웹 즉시 프로토타이핑 이관' },
  { id: 'r-fbs-agy', source: 'sunset-firebase-studio', target: 'antigravity', type: 'rebrand_merge', label: '코드·에이전트 개발 이관' },
  { id: 'r-whisk-flow', source: 'sunset-whisk', target: 'google-flow', type: 'rebrand_merge', label: '2026.04 종료 → Flow 통합' },
  { id: 'r-imgfx-flow', source: 'sunset-imagefx-videofx', target: 'google-flow', type: 'rebrand_merge', label: '이미지·영상 생성 기능 Flow 통합' },
  { id: 'r-musfx-flowm', source: 'sunset-imagefx-videofx', target: 'google-flow-music', type: 'rebrand_merge', label: '음악 생성 기능 Flow Music 통합' },
  { id: 'r-mix-tabletop', source: 'sunset-mixboard', target: 'labs-tabletop', type: 'rebrand_merge', label: '2026.09 종료 (공간 실험 계승)' },
  { id: 'r-mariner-api', source: 'sunset-mariner', target: 'gemini-api', type: 'rebrand_merge', label: 'Computer Use 기능 내재화' },
  { id: 'r-mariner-search', source: 'sunset-mariner', target: 'google-search-ai-mode', type: 'rebrand_merge', label: '탐색 에이전트 아키텍처 흡수' },
];
