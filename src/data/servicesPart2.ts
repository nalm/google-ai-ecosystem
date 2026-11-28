import { ServiceNode } from '../types/ecosystem';

export const SERVICES_PART_2: ServiceNode[] = [
  // ==========================================
  // 5. AI 모델 — 범용·생성·오픈·과학 (models)
  // ==========================================
  {
    id: 'model-gemini',
    name: 'Gemini (Pro · Flash · Flash-Lite)',
    koreanSub: '텍스트·코드·이미지·음성·영상을 아우르는 핵심 범용 추론·생성 모델군',
    layer: 'models',
    subGroup: '범용·멀티모달 Gemini 계열',
    status: 'active',
    formerNames: ['PaLM / PaLM 2 (이전 세대 언어 모델)'],
    summary: 'Gemini 앱, AI Studio, Antigravity, Workspace, Enterprise 전반에 지능을 공급하는 Google DeepMind의 주력 파운데이션 모델',
    description:
      '최고 난도 복합 추론·코딩에 강한 Pro, 속도와 지능 균형이 뛰어난 주력 에이전트 모델 Flash, 초고속·저비용 대량 처리용 Flash-Lite 등으로 나뉩니다. 처음부터 텍스트·이미지·오디오·비디오·코드를 단일 신경망으로 학습한 네이티브 멀티모달 아키텍처입니다.',
    audiences: ['개인', '조직', '개발자', '기업', '연구자'],
    badges: ['생태계 코어 엔진'],
    links: [
      { label: 'Google DeepMind Gemini 소개', url: 'https://deepmind.google/technologies/gemini/', kind: 'product' },
      { label: 'Gemini API 지원 모델 목록', url: 'https://ai.google.dev/gemini-api/docs/models', kind: 'docs' },
    ],
    history: [
      { date: '2023.12', title: 'Gemini 1.0 공개', detail: '네이티브 멀티모달 모델 시대의 개막', type: 'launch' },
      { date: '2025~2026', title: 'Gemini 2.5 → 3.x / 4 세대 진화', detail: '심층 사고(Thinking), 자율 도구 사용 및 장기 문맥 추론 비약적 향상', type: 'merge' },
    ],
  },
  {
    id: 'model-gemini-omni',
    name: 'Gemini Omni',
    koreanSub: '물리 법칙 이해와 대화형 영상 생성·편집을 결합한 멀티모달 모델',
    layer: 'models',
    subGroup: '범용·멀티모달 Gemini 계열',
    parentServiceId: 'model-gemini',
    status: 'active',
    formerNames: [],
    isAddedInUpdate: true,
    summary: '추론 지능과 네이티브 영상 생성·실시간 장면 수정을 결합해 캐릭터 일관성과 직관적 물리를 유지하는 Any-to-Any 멀티모달 모델',
    description:
      '단순 텍스트-투-비디오 렌더링을 넘어, 기존 영상을 보며 자연어 대화로 사물·동작·조명을 연속 편집하고 인과관계와 물리 역학을 반영하는 차세대 멀티모달 생성·편집 계열입니다("영상판 Nano Banana"로도 비유됨).',
    audiences: ['개발자', '기업', '개인'],
    badges: ['2026 추가', '영상 생성·편집 지능'],
    links: [
      { label: 'Google AI 모델 허브', url: 'https://ai.google/build/', kind: 'product' },
    ],
    history: [
      { date: '2026', title: 'Gemini Omni 계열 공개', detail: '추론과 네이티브 비디오 생성·편집의 융합 달성', type: 'launch' },
    ],
  },
  {
    id: 'model-gemini-audio',
    name: 'Gemini Audio',
    koreanSub: '초저지연 실시간 양방향 음성 대화 · 감정·억양 표현 음성 생성 계열',
    layer: 'models',
    subGroup: '범용·멀티모달 Gemini 계열',
    parentServiceId: 'model-gemini',
    status: 'active',
    formerNames: ['Gemini Native Audio'],
    isAddedInUpdate: true,
    summary: '텍스트 변환(STT→LLM→TTS) 중간 손실 없이 음성을 직접 듣고 감정이 담긴 자연스러운 다국어 목소리로 실시간 응답·낭독하는 오디오 모델',
    description:
      'Gemini Live의 실시간 음성 대화, Gemini Notebook의 두 진행자 오디오 오버뷰(팟캐스트형 요약), Gemini Live API 기반 콜센터·보이스 에이전트를 구동하는 핵심 음성 모델군입니다.',
    audiences: ['개발자', '기업', '개인'],
    badges: ['2026 추가', '네이티브 오디오'],
    links: [
      { label: 'Gemini 오디오·Live API 문서', url: 'https://ai.google.dev/gemini-api/docs/audio', kind: 'docs' },
    ],
    history: [
      { date: '2024.12~2026', title: '네이티브 오디오 스트리밍 및 다화자 생성 고도화', detail: '억양·속삭임·끼어들기(Barge-in) 자연 처리 지원', type: 'launch' },
    ],
  },
  {
    id: 'model-gemini-embedding',
    name: 'Gemini Embedding',
    koreanSub: '시맨틱 검색 · 유사도 비교 · RAG 파이프라인용 클라우드 임베딩 모델',
    layer: 'models',
    subGroup: '범용·멀티모달 Gemini 계열',
    parentServiceId: 'model-gemini',
    status: 'active',
    formerNames: ['text-embedding-004'],
    isAddedInUpdate: true,
    summary: '문서·코드·질문을 고차원 숫자 벡터로 변환해 의미 기반 검색, 군집화, 추천, RAG 근거 추출을 수행하는 API 임베딩 모델',
    description:
      'Gemini 지식을 증류해 다국어·코드 검색 정확도를 극대화했으며, Matryoshka 표현 학습(MRL)을 지원해 저장 공간에 맞춰 벡터 차원 크기를 유연하게 조절할 수 있습니다.',
    confusionTip: 'API로 호출하는 고성능 관리형 임베딩은 "Gemini Embedding", 내 서버나 스마트폰에 직접 내려받아 무료·오프라인으로 돌리는 공개 임베딩 모델은 "EmbeddingGemma"입니다.',
    audiences: ['개발자', '기업'],
    badges: ['2026 추가', '검색·RAG 벡터'],
    links: [
      { label: 'Gemini Embedding 문서', url: 'https://ai.google.dev/gemini-api/docs/embeddings', kind: 'docs' },
    ],
    history: [
      { date: '2025.03', title: '통합 Gemini Embedding 모델 정식 출시', detail: '기존 text-embedding 계열을 통합·대체하며 MTEB 최상위 성능 달성', type: 'rebrand' },
    ],
  },
  {
    id: 'model-nano-banana',
    name: 'Nano Banana',
    koreanSub: 'Gemini Image 계열의 네이티브 이미지 생성·대화형 편집 모델 브랜드',
    layer: 'models',
    subGroup: '미디어·월드·로보틱스 모델',
    parentServiceId: 'model-gemini',
    status: 'active',
    formerNames: ['Gemini 2.5 Flash Image (코드명 유래 정식 브랜드화)'],
    summary: '인물·사물 일관성을 유지한 채 대화로 이미지를 연속 수정·합성하고 정확한 텍스트 렌더링을 수행하는 Gemini 이미지 모델 브랜드',
    description:
      'Nano Banana(및 Nano Banana Pro / 2 계열)는 Gemini와 완전히 동떨어진 별개 연구 조직의 독립 기술이라기보다, Gemini 네이티브 이미지 생성·편집 모델 라인업의 공식 브랜드입니다. Gemini 앱, Google Pics, Google AI Studio, Flow 전반에서 빠른 시각 편집과 에셋 합성을 담당합니다.',
    confusionTip: '독립 디퓨전 계열인 Imagen과 구분하여, "Gemini의 세계 지식·대화 맥락이 결합된 네이티브 이미지 모델 브랜드 = Nano Banana"라는 소속 관계를 기억해 두세요.',
    audiences: ['개인', '개발자', '기업'],
    badges: ['Gemini 이미지 브랜드', '대화형 이미지 편집'],
    links: [
      { label: 'Google AI Build (모델 안내)', url: 'https://ai.google/build/', kind: 'product' },
    ],
    history: [
      { date: '2025.08', title: '아레나 코드명 Nano Banana 정식 브랜드 채택', detail: '캐릭터 일관성·멀티턴 이미지 편집으로 폭발적 호응 획득', type: 'launch' },
      { date: '2025.11~2026', title: 'Nano Banana Pro / 2 세대 확장', detail: '고해상도 타이포그래피·인포그래픽 생성 능력 대폭 강화', type: 'merge' },
    ],
  },
  {
    id: 'model-veo',
    name: 'Veo',
    koreanSub: '동기화된 오디오와 시네마틱 연출을 지원하는 고해상도 영상 생성 모델',
    layer: 'models',
    subGroup: '미디어·월드·로보틱스 모델',
    status: 'active',
    formerNames: [],
    summary: '텍스트나 레퍼런스 이미지를 입력받아 대사·효과음·배경음악까지 맞물린 고화질 시네마틱 영상을 생성하는 모델군',
    description:
      'Google Flow, Google Vids, Gemini 앱, YouTube Shorts 생성 기능 및 Gemini API / Agent Platform에 탑재되어 동작하는 Google DeepMind의 대표 비디오 생성 파운데이션 모델입니다.',
    audiences: ['개인', '개발자', '기업'],
    badges: ['시네마틱 영상 생성'],
    links: [
      { label: 'DeepMind Veo 소개', url: 'https://deepmind.google/technologies/veo/', kind: 'product' },
    ],
    history: [
      { date: '2024.05', title: 'Veo 최초 공개', detail: '1080p 이상 장초수 시네마틱 영상 생성 발표', type: 'launch' },
      { date: '2025.05~2026', title: 'Veo 3 이후 네이티브 오디오 동시 생성 표준화', detail: '영상과 대사·폴리 사운드를 한 번에 합성', type: 'merge' },
    ],
  },
  {
    id: 'model-imagen',
    name: 'Imagen',
    koreanSub: '포토리얼리즘과 정밀 묘사에 특화된 고품질 텍스트-투-이미지 생성 모델',
    layer: 'models',
    subGroup: '미디어·월드·로보틱스 모델',
    status: 'active',
    formerNames: [],
    summary: '프롬프트 한 줄로 사진급 실사 이미지, 일러스트, 제품 목업을 고해상도로 렌더링하는 이미지 전용 생성 모델군',
    description:
      'Google Flow, Gemini API, Agent Platform(Model Garden)을 통해 제공됩니다. 단일 샷 초고화질 렌더링에 강점이 있으며, 멀티턴 대화 편집에 강한 Nano Banana와 상호보완적으로 쓰입니다.',
    audiences: ['개인', '개발자', '기업'],
    badges: ['고정밀 이미지 생성'],
    links: [
      { label: 'DeepMind Imagen 소개', url: 'https://deepmind.google/technologies/imagen/', kind: 'product' },
    ],
    history: [
      { date: '2022~2026', title: 'Imagen → Imagen 3 / 4 진화', detail: '조명·질감 사실성 및 SynthID 워터마크 기본 내장', type: 'launch' },
    ],
  },
  {
    id: 'model-lyria',
    name: 'Lyria',
    koreanSub: '보컬·악기·실시간 사운드스케이프를 작곡하는 고음질 AI 음악 생성 모델',
    layer: 'models',
    subGroup: '미디어·월드·로보틱스 모델',
    status: 'active',
    formerNames: [],
    summary: 'Google Flow Music, YouTube Dream Track, Gemini API 실시간 음악 생성에 동력을 공급하는 DeepMind 오디오·음악 모델',
    description:
      '장르·BPM·악기 구성을 실시간으로 조작하는 Lyria RealTime부터 보컬과 가사가 포함된 완곡 프로듀싱까지 폭넓은 음악 생성을 담당하며 모든 출력물에 SynthID 오디오 워터마크가 삽입됩니다.',
    audiences: ['개인', '개발자', '기업'],
    badges: ['음악 생성 모델'],
    links: [
      { label: 'DeepMind Lyria 소개', url: 'https://deepmind.google/technologies/lyria/', kind: 'product' },
    ],
    history: [
      { date: '2023.11', title: 'Lyria 공개', detail: '고품질 음악·보컬 생성 모델 발표', type: 'launch' },
      { date: '2025~2026', title: 'Lyria 2 및 Flow Music 핵심 엔진 탑재', detail: '실시간 인터랙티브 믹싱 및 상업용 배경음·작곡 확장', type: 'merge' },
    ],
  },
  {
    id: 'model-chirp',
    name: 'Chirp',
    koreanSub: '100여 개 다국어 음성 인식(ASR) 및 고자연성 음성 합성(TTS) 엔터프라이즈 모델',
    layer: 'models',
    subGroup: '미디어·월드·로보틱스 모델',
    status: 'active',
    formerNames: ['Universal Speech Model (USM)'],
    isAddedInUpdate: true,
    summary: 'Google Cloud Speech-to-Text / Text-to-Speech 및 컨택센터 자막·더빙 파이프라인에서 쓰이는 대규모 음성 전용 파운데이션 모델',
    description:
      'Chirp 3 세대에 이르러 정밀 전사(화자 분리·타임스탬프)뿐 아니라 HD 보이스 및 짧은 샘플 기반 커스텀 보이스 생성까지 기업용 음성 API 전반을 뒷받침합니다.',
    audiences: ['개발자', '기업'],
    badges: ['확장 보완', '엔터프라이즈 음성'],
    links: [
      { label: 'Cloud Speech Chirp 문서', url: 'https://cloud.google.com/speech-to-text/docs/chirp-model', kind: 'docs' },
    ],
    history: [
      { date: '2023~2025', title: 'Chirp → Chirp 3 진화', detail: '다국어 ASR과 HD 생성형 TTS 통합', type: 'launch' },
    ],
  },
  {
    id: 'model-genie',
    name: 'Genie',
    koreanSub: '실시간 조작·탐험이 가능한 상호작용형 가상 세계(World Model) 생성 모델',
    layer: 'models',
    subGroup: '미디어·월드·로보틱스 모델',
    status: 'active',
    formerNames: [],
    isAddedInUpdate: true,
    summary: '정지 이미지나 텍스트 한 줄로부터 키보드·컨트롤러로 직접 걸어 다니고 물리 상호작용할 수 있는 3D/가상 환경을 실시간 합성하는 월드 모델',
    description:
      '수동적으로 재생만 하는 동영상(Veo)과 달리, 사용자의 매 순간 행동 입력에 반응해 다음 프레임과 세계 상태를 일관성 있게 생성합니다. 게임 프로토타이핑뿐 아니라 로봇·체화 에이전트(Embodied AI)의 무한 가상 훈련장 역할을 합니다.',
    confusionTip: '기반 AI 기술·모델 이름이 "Genie"이고, 일반 사용자가 웹에서 직접 가상 세계를 만들고 걸어 다녀 볼 수 있게 열어둔 Google Labs 실험 서비스 이름이 "Project Genie"입니다.',
    audiences: ['연구자', '개발자', '개인'],
    badges: ['2026 추가', '상호작용 월드 모델'],
    links: [
      { label: 'DeepMind Genie 월드 모델 연구', url: 'https://deepmind.google/discover/blog/genie-3-a-new-frontier-for-world-models/', kind: 'docs' },
    ],
    history: [
      { date: '2024.02', title: 'Genie 1 공개', detail: '2D 플랫포머 플레이어블 월드 생성 시연', type: 'launch' },
      { date: '2024.12~2025.08', title: 'Genie 2 → Genie 3 도약', detail: '실시간 720p+ 장시간 3D 인터랙티브 환경 및 프롬프트 세계 변형 지원', type: 'merge' },
    ],
  },
  {
    id: 'model-gemini-robotics',
    name: 'Gemini Robotics',
    koreanSub: '로봇의 시각 인지·공간 추론·정밀 물리 제어를 수행하는 VLA 모델 계열',
    layer: 'models',
    subGroup: '미디어·월드·로보틱스 모델',
    status: 'active',
    formerNames: ['RT-1 / RT-2 (이전 세대 로봇 트랜스포머)'],
    isAddedInUpdate: true,
    summary: '디지털 화면 속 AI를 현실 물리 세계로 확장해 로봇 팔·휴머노이드의 손동작과 이동을 제어하는 비전-언어-행동(VLA) 모델군',
    description:
      '복잡한 작업 순서를 계획하는 Embodied Reasoning(ER) 모델과 실제 모터 관절을 제어하는 VLA 모델(온디바이스 경량 버전 포함)로 구성되어, 처음 보는 물체도 자연어 지시만으로 접거나 조립·정리할 수 있게 합니다.',
    audiences: ['연구자', '개발자', '기업'],
    badges: ['2026 추가', '피지컬 AI · 로보틱스'],
    links: [
      { label: 'DeepMind Gemini Robotics 소개', url: 'https://deepmind.google/discover/blog/gemini-robotics-brings-ai-into-the-physical-world/', kind: 'product' },
    ],
    history: [
      { date: '2025.03', title: 'Gemini Robotics 최초 발표', detail: 'Gemini 멀티모달 추론을 물리 로봇 행동 제어와 결합', type: 'launch' },
      { date: '2025.06~2026', title: '온디바이스 로봇 모델 및 전신 제어 고도화', detail: '네트워크 지연 없는 로컬 로봇 제어 및 장기 작업 수행 확장', type: 'merge' },
    ],
  },
  {
    id: 'model-learnlm',
    name: 'LearnLM & Sec-Gemini',
    koreanSub: '교육학 원리 특화 튜터링 모델(LearnLM) · 사이버보안 특화 모델(Sec-Gemini)',
    layer: 'models',
    subGroup: '범용·멀티모달 Gemini 계열',
    parentServiceId: 'model-gemini',
    status: 'active',
    formerNames: [],
    isAddedInUpdate: true,
    summary: '정답 주입 대신 스스로 깨우치게 유도하는 교육 특화 모델(LearnLM)과 Mandiant·위협 인텔리전스를 결합한 보안 방어 모델(Sec-Gemini)',
    description:
      'LearnLM의 교수법 능력은 현재 주력 Gemini 모델 자체에 깊숙이 내재화되었고 Google Labs의 "Learn Your Way" 실험을 직접 구동합니다. Sec-Gemini는 침해 사고 근본 원인 분석(RCA)과 취약점 영향도 평가에 특화되어 있습니다.',
    audiences: ['조직', '기업', '연구자', '개인'],
    badges: ['확장 보완', '도메인 특화 Gemini'],
    links: [
      { label: 'LearnLM 안내', url: 'https://ai.google.dev/gemini-api/docs/learnlm', kind: 'docs' },
      { label: 'Sec-Gemini 소개', url: 'https://secgemini.google', kind: 'product' },
    ],
    history: [
      { date: '2024~2025', title: 'LearnLM 및 Sec-Gemini v1 공개', detail: '교육·보안 전문 도메인 파인튜닝 및 코어 모델 역량 전이', type: 'launch' },
    ],
  },

  // --- 오픈 가중치 (Gemmaverse) ---
  {
    id: 'model-gemma',
    name: 'Gemma (Gemma 3 · Gemma 4)',
    koreanSub: '내 서버·노트북·모바일에 직접 내려받아 실행·배포하는 공개 가중치 모델군',
    layer: 'models',
    subGroup: '오픈 가중치 모델군 (Gemmaverse)',
    status: 'active',
    formerNames: [],
    isAddedInUpdate: true,
    summary: 'Gemini와 동일한 연구 기술로 설계되었으나 가중치가 공개되어 폐쇄망 서버, Cloud Run GPU, 개인 PC, 스마트폰(LiteRT)에서 자유롭게 파인튜닝·상업 배포할 수 있는 오픈 모델',
    description:
      '2026년 봄 출시된 Gemma 4 세대는 완전 개방형인 Apache 2.0 라이선스를 채택했으며, 초경량 온디바이스 모델부터 고성능 MoE(Mixture-of-Experts) 추론·에이전트 특화 크기까지 폭넓은 라인업을 Kaggle·Hugging Face·Ollama·Model Garden에 공급합니다.',
    confusionTip: 'Google 서버에 API 요청을 보내 쓰는 폐쇄형 플래그십이 "Gemini", 가중치 파일을 직접 다운로드해 내 하드웨어에서 돌릴 수 있는 오픈 모델이 "Gemma"입니다.',
    audiences: ['개발자', '기업', '연구자'],
    badges: ['2026 추가', '공개 가중치 (Apache 2.0)'],
    links: [
      { label: 'Gemma 공식 개발자 허브', url: 'https://ai.google.dev/gemma', kind: 'product' },
    ],
    history: [
      { date: '2024.02', title: 'Gemma 1 공개', detail: '경량 오픈 가중치 언어 모델군 첫 출시', type: 'launch' },
      { date: '2025.03', title: 'Gemma 3 멀티모달 확장', detail: '128K 문맥 및 이미지 이해 지원', type: 'merge' },
      { date: '2026.04', title: 'Gemma 4 및 Apache 2.0 라이선스 전환', detail: 'Thinking 추론·에이전트 호출 및 네이티브 멀티모달 오픈 생태계 확장', type: 'rebrand' },
    ],
  },
  {
    id: 'model-embedding-gemma',
    name: 'EmbeddingGemma',
    koreanSub: '온디바이스·자체 서버에서 직접 실행하는 초경량 공개 임베딩 모델',
    layer: 'models',
    subGroup: '오픈 가중치 모델군 (Gemmaverse)',
    parentServiceId: 'model-gemma',
    status: 'active',
    formerNames: [],
    isAddedInUpdate: true,
    summary: '인터넷 연결 없이 스마트폰·노트북·사내 서버 안에서 문서·이미지·오디오의 로컬 벡터 검색과 오프라인 RAG를 구현하는 공개 가중치 임베딩 모델',
    description:
      '308M 텍스트 모델로 시작해 2026년 EmbeddingGemma 2에서는 텍스트·코드·이미지·오디오·비디오를 단일 벡터 공간에 매핑하는 네이티브 멀티모달 오픈 모델(Apache 2.0)로 진화했습니다. Google AI Edge(LiteRT)와 찰떡궁합을 이룹니다.',
    audiences: ['개발자', '기업'],
    badges: ['2026 추가', '로컬·오프라인 RAG'],
    links: [
      { label: 'EmbeddingGemma 안내', url: 'https://ai.google.dev/gemma', kind: 'docs' },
    ],
    history: [
      { date: '2025.09', title: 'EmbeddingGemma 출시', detail: '온디바이스 다국어 시맨틱 검색용 308M 오픈 임베딩 공개', type: 'launch' },
      { date: '2026', title: 'EmbeddingGemma 2 멀티모달 확장', detail: 'Gemma 4 아키텍처 기반 크로스모달 로컬 검색 지원', type: 'merge' },
    ],
  },
  {
    id: 'model-paligemma-shieldgemma',
    name: 'PaliGemma · ShieldGemma · FunctionGemma',
    koreanSub: '비전 인식 · 유해성 안전 필터 · 초소형 함수 호출 특화 파생 모델 묶음',
    layer: 'models',
    subGroup: '오픈 가중치 모델군 (Gemmaverse)',
    parentServiceId: 'model-gemma',
    status: 'active',
    formerNames: ['CodeGemma', 'RecurrentGemma'],
    isAddedInUpdate: true,
    summary: '객체 탐지·캡셔닝(PaliGemma), 입출력 안전성 검수(ShieldGemma), 로컬 API·도구 호출 라우팅(FunctionGemma)을 전담하는 경량 오픈 특화 모델들',
    description:
      '거대 모델 하나에 모든 전처리를 맡기는 대신, 앞뒤 단에 가벼운 오픈 가드레일(ShieldGemma)이나 로컬 툴 라우터(FunctionGemma)를 배치해 비용과 지연 시간을 줄일 때 활용됩니다.',
    audiences: ['개발자', '연구자'],
    badges: ['확장 보완', 'Gemmaverse 파생'],
    links: [
      { label: 'Gemma 모델 패밀리 전체 보기', url: 'https://ai.google.dev/gemma/docs', kind: 'docs' },
    ],
    history: [
      { date: '2024~2026', title: 'Gemmaverse 특화 라인업 지속 출시', detail: '시각·보안·함수 호출·번역(TranslateGemma) 특화 가중치 공개', type: 'launch' },
    ],
  },
  {
    id: 'model-medgemma-txgemma',
    name: 'MedGemma & TxGemma',
    koreanSub: '의료 영상·임상 텍스트 판독 보조(MedGemma) 및 신약 치료제 탐색(TxGemma) 오픈 모델',
    layer: 'models',
    subGroup: 'DeepMind 과학·의료·지구 특화 모델',
    parentServiceId: 'model-gemma',
    status: 'active',
    formerNames: ['Med-PaLM 계열 오픈 계보 (Health AI Developer Foundations)'],
    isAddedInUpdate: true,
    summary: '병원·바이오 연구기관이 환자 데이터 외부 반출 없이 자체 인프라에서 파인튜닝할 수 있도록 공개된 의료·신약 특화 오픈 가중치 모델군',
    description:
      'MedGemma는 흉부 X선, CT/MRI, 병리 슬라이드, 피부 영상과 전자의무기록(EHR)을 함께 분석하며, TxGemma는 분자 구조·타깃 상호작용·임상시험 결과 예측을 통해 신약 후보 발굴을 가속합니다.',
    audiences: ['연구자', '개발자', '기업'],
    badges: ['확장판 과학·의료', '오픈 가중치'],
    links: [
      { label: 'Health AI Developer Foundations (HAI-DEF)', url: 'https://developers.google.com/health-ai-developer-foundations', kind: 'product' },
    ],
    history: [
      { date: '2025.03~05', title: 'TxGemma 및 MedGemma 공개', detail: '의료·생명과학 연구용 오픈 가중치 파운데이션 모델 배포', type: 'launch' },
      { date: '2026', title: 'MedGemma 1.5 고차원 3D 의료 영상 확장', detail: 'CT·MRI 볼륨 및 종단 의료 기록 추론 강화', type: 'merge' },
    ],
  },

  // --- DeepMind 과학·지구 시스템 특화 모델 ---
  {
    id: 'model-alphafold',
    name: 'AlphaFold 3 (& AlphaFold Server)',
    koreanSub: '단백질 · DNA · RNA · 소분자 리간드 3D 구조 및 복합 상호작용 예측 AI',
    layer: 'models',
    subGroup: 'DeepMind 과학·의료·지구 특화 모델',
    status: 'active',
    formerNames: ['AlphaFold 2 (노벨 화학상 수상 모델)'],
    isAddedInUpdate: true,
    summary: '생명 현상을 이루는 모든 주요 분자들의 3차원 결합 구조를 원자 수준 정밀도로 예측하는 구조생물학 혁명 모델 및 무료 연구 웹 서버',
    description:
      '단일 단백질 접힘 문제를 해결해 2024 노벨 화학상을 받은 AlphaFold 2를 넘어, AlphaFold 3는 단백질이 DNA·RNA·항체·신약 후보 화합물(리간드)과 어떻게 맞물리는지 한 번에 예측합니다. 비영리 연구자는 AlphaFold Server 웹에서 클릭 몇 번으로 구조를 생성할 수 있고, 2억 개 이상의 예측 구조는 AlphaFold DB로 공개되어 있습니다.',
    audiences: ['연구자', '기업'],
    badges: ['확장판 DeepMind Science', '노벨상 계보'],
    links: [
      { label: 'AlphaFold Server 바로가기', url: 'https://alphafoldserver.com', kind: 'product' },
      { label: 'AlphaFold Protein Structure DB', url: 'https://alphafold.ebi.ac.uk', kind: 'docs' },
    ],
    history: [
      { date: '2020.11', title: 'AlphaFold 2 발표', detail: '50년 난제였던 단백질 3D 구조 예측 해결 (2024 노벨 화학상 수상)', type: 'launch' },
      { date: '2024.05', title: 'AlphaFold 3 및 AlphaFold Server 출시', detail: 'DNA·RNA·리간드 전 생체분자 복합체 상호작용 예측으로 확장', type: 'merge' },
    ],
  },
  {
    id: 'model-alphagenome',
    name: 'AlphaGenome',
    koreanSub: '100만 염기서열 문맥에서 유전자 조절과 변이 병원성을 해독하는 유전체 AI',
    layer: 'models',
    subGroup: 'DeepMind 과학·의료·지구 특화 모델',
    status: 'active',
    formerNames: ['Enformer · AlphaMissense (선행 유전체 연구 계보)'],
    isAddedInUpdate: true,
    summary: '방대한 비암호화(Non-coding) DNA 영역의 돌연변이가 유전자 발현·RNA 스플라이싱·염색질 구조에 미치는 영향을 단일 염기 해상도로 예측하는 모델',
    description:
      '인간 유전체의 98%를 차지하는 조절 서열 속 변이가 왜 특정 질환을 유발하는지 규명하기 위해 최대 1M 염기쌍을 한 번에 읽고 수천 개의 분자 트랙과 변이 영향 점수(AVI)를 산출합니다.',
    audiences: ['연구자'],
    badges: ['확장판 DeepMind Science', '유전체 해독'],
    links: [
      { label: 'DeepMind AlphaGenome 소개', url: 'https://deepmind.google/discover/blog/alphagenome-ai-for-better-understanding-the-genome/', kind: 'product' },
    ],
    history: [
      { date: '2025.06~2026', title: 'AlphaGenome 공개 및 확장', detail: '긴 DNA 서열 조절 메커니즘 통합 예측 및 연구자 API 제공', type: 'launch' },
    ],
  },
  {
    id: 'model-alphaproteo',
    name: 'AlphaProteo',
    koreanSub: '특정 표적 분자에 강력히 결합하는 새로운 단백질을 처음부터 설계하는 AI',
    layer: 'models',
    subGroup: 'DeepMind 과학·의료·지구 특화 모델',
    status: 'active',
    formerNames: [],
    isAddedInUpdate: true,
    summary: '자연계에 이미 존재하는 구조를 예측(AlphaFold)하는 단계를 넘어, 암·감염병 표적에 꼭 들어맞는 인공 결합 단백질(Binder)을 de novo로 창조하는 생성 모델',
    description:
      '바이러스·암 관련 타깃 단백질의 원하는 부위에 높은 친화도로 달라붙는 신규 단백질을 설계해 바이오센서, 진단 키트, 차세대 바이오 의약품 개발 기간을 단축합니다.',
    audiences: ['연구자', '기업'],
    badges: ['확장판 DeepMind Science', '신규 단백질 설계'],
    links: [
      { label: 'DeepMind AlphaProteo 블로그', url: 'https://deepmind.google/discover/blog/alphaproteo-generates-novel-proteins-for-biology-and-health-research/', kind: 'docs' },
    ],
    history: [
      { date: '2024.09', title: 'AlphaProteo 발표', detail: '실험 검증된 고친화도 신규 단백질 바인더 설계 입증', type: 'launch' },
    ],
  },
  {
    id: 'model-alphaevolve',
    name: 'AlphaEvolve',
    koreanSub: 'Gemini 추론과 자동 검증 평가기를 결합해 새로운 수학·컴퓨팅 알고리즘을 발견하는 진화 에이전트',
    layer: 'models',
    subGroup: 'DeepMind 과학·의료·지구 특화 모델',
    status: 'active',
    formerNames: ['FunSearch (선행 알고리즘 탐색 연구)'],
    isAddedInUpdate: true,
    summary: '수십 년간 개선되지 않던 행렬 곱셈 알고리즘, 데이터센터 스케줄링, TPU 회로 설계 최적화를 스스로 코딩·실험·진화시켜 찾아내는 과학 코딩 에이전트',
    description:
      'Gemini 모델들이 창의적인 코드 변형을 제안하면 자동 채점기(Evaluator)가 수학적 정합성과 실행 속도를 즉시 검증해 유망한 해법만 다음 세대로 진화시키는 루프를 돌려 환각 없는 순수 알고리즘 혁신을 달성합니다.',
    audiences: ['연구자', '개발자'],
    badges: ['확장판 DeepMind Science', '알고리즘 발견'],
    links: [
      { label: 'DeepMind AlphaEvolve 발표', url: 'https://deepmind.google/discover/blog/alphaevolve-a-gemini-powered-coding-agent-for-designing-advanced-algorithms/', kind: 'docs' },
    ],
    history: [
      { date: '2025.05', title: 'AlphaEvolve 공개', detail: 'Google 데이터센터 효율 개선 및 56년 만의 4x4 복소행렬 곱셈 알고리즘 갱신 발표', type: 'launch' },
    ],
  },
  {
    id: 'model-weathernext',
    name: 'WeatherNext',
    koreanSub: '슈퍼컴퓨터 수 시간 시뮬레이션을 수십 초로 단축한 고정밀 글로벌 기상·태풍 예측 모델군',
    layer: 'models',
    subGroup: 'DeepMind 과학·의료·지구 특화 모델',
    status: 'active',
    formerNames: ['GraphCast', 'GenCast'],
    isAddedInUpdate: true,
    summary: '중장기 결정론적·확률론적 일기예보와 열대성 저기압 경로·극한 기상 시나리오를 초고속 생성해 Google 검색·지도·Earth Engine에 공급하는 기상 AI',
    description:
      'DeepMind의 GraphCast·GenCast 연구가 상용·실전 예보 라인업인 WeatherNext 시리즈로 통합 발전했습니다. Google Cloud(Earth Engine / BigQuery)에서도 기상 데이터셋과 모델 결과를 기업 의사결정에 활용할 수 있습니다.',
    audiences: ['연구자', '기업', '개인'],
    badges: ['확장판 DeepMind Science', '기상·기후 AI'],
    links: [
      { label: 'DeepMind Science (기상·환경)', url: 'https://deepmind.google/science/', kind: 'product' },
    ],
    history: [
      { date: '2023.11~2024.12', title: 'GraphCast · GenCast 공개 및 WeatherNext 제품화', detail: '전통 수치예보 모델을 능가하는 15일 글로벌 앙상블 기상 예측 달성', type: 'rebrand' },
    ],
  },
  {
    id: 'model-earth-timesfm',
    name: 'Earth AI & TimesFM',
    koreanSub: '전 지구 위성·지리공간 추론(Earth AI) 및 제로샷 다변량 시계열 예측(TimesFM)',
    layer: 'models',
    subGroup: 'DeepMind 과학·의료·지구 특화 모델',
    status: 'active',
    formerNames: ['AlphaEarth Foundations'],
    isAddedInUpdate: true,
    summary: '위성 영상·환경 데이터를 통합 분석하는 지리공간 AI(Earth AI)와 별도 재학습 없이 수요·트래픽·금융 지표를 예측하는 시계열 파운데이션 모델(TimesFM)',
    description:
      'Earth AI(AlphaEarth Foundations 포함)는 파편화된 위성·레이더·기후 관측치를 통합 임베딩으로 묶어 환경·재난 분석을 지원하며, Google Research의 TimesFM(TimesFM-3)은 BigQuery 및 오픈 가중치를 통해 즉시 실무 수요 예측에 투입할 수 있습니다.',
    audiences: ['연구자', '개발자', '기업'],
    badges: ['확장판 지리·시계열', 'BigQuery 연동'],
    links: [
      { label: 'TimesFM 공식 저장소', url: 'https://github.com/google-research/timesfm', kind: 'docs' },
      { label: 'Google Research 블로그', url: 'https://research.google/blog/', kind: 'product' },
    ],
    history: [
      { date: '2024~2026', title: 'TimesFM 1→3 다변량 진화 및 Earth AI 공개', detail: '시계열 제로샷 예측 및 행성 규모 위성 임베딩 공개', type: 'launch' },
    ],
  },

  // ==========================================
  // 6. Google Labs·실험 서비스 (labs)
  // ==========================================
  {
    id: 'labs-stitch',
    name: 'Stitch',
    koreanSub: '자연어·스케치로 웹·모바일 UI 디자인과 프런트엔드 코드를 생성하는 실험 도구',
    layer: 'labs',
    subGroup: '디자인·개발·평가 실험',
    status: 'labs',
    formerNames: ['Galileo AI (인수 후 재탄생 계보)'],
    summary: '아이디어 설명이나 와이어프레임 이미지를 넣으면 깔끔한 앱 화면 디자인을 여러 시안으로 뽑고 Figma 붙여넣기 및 HTML/CSS 코드 내보내기를 지원하는 Labs 디자인 도구',
    description:
      '"실험"은 기능 분류가 아니라 소속·출시 상태를 뜻하는 태그입니다. Stitch는 기능상 "UI 디자인·프로토타이핑 도구"이면서 출시 형태가 "Google Labs 실험"이며, 만든 UI를 AI Studio나 Antigravity로 넘겨 실제 앱으로 완성하기 좋습니다.',
    audiences: ['개인', '개발자', '조직'],
    badges: ['Labs 실험', 'UI 디자인 도구'],
    links: [
      { label: 'Stitch 바로가기', url: 'https://stitch.withgoogle.com', kind: 'product' },
      { label: 'Google Labs 홈', url: 'https://labs.google', kind: 'docs' },
    ],
    history: [
      { date: '2025.05', title: 'Google I/O 2025에서 Stitch 공개', detail: '프롬프트 기반 UI 디자인·코드 변환 실험 출시', type: 'launch' },
    ],
  },
  {
    id: 'labs-stitch-loop',
    name: 'Stitch Loop',
    koreanSub: '사용자 피드백과 반복 실험을 통해 제품·UI 개선을 돕는 에이전트 실험',
    layer: 'labs',
    subGroup: '디자인·개발·평가 실험',
    parentServiceId: 'labs-stitch',
    status: 'labs',
    formerNames: [],
    isAddedInUpdate: true,
    summary: '일회성 화면 생성을 넘어 지속적인 제품 개선 사이클과 디자인 이터레이션을 자율 보조하는 Labs 에이전트',
    description:
      'Stitch와 연계되어 프로토타입의 사용성 점검, 변형 시안 탐색, 반복적인 제품 고도화 루프를 돕는 실험 서비스입니다.',
    audiences: ['개발자', '조직'],
    badges: ['2026 추가', 'Labs 실험'],
    links: [
      { label: 'Google Labs 실험 목록', url: 'https://labs.google', kind: 'product' },
    ],
    history: [
      { date: '2026', title: 'Stitch Loop 실험 공개', detail: '반복 제품 개선 에이전트 워크플로 실험', type: 'launch' },
    ],
  },
  {
    id: 'labs-stax',
    name: 'Stax',
    koreanSub: 'LLM 모델 비교 및 프롬프트 품질·루브릭 자동 평가 실험 도구',
    layer: 'labs',
    subGroup: '디자인·개발·평가 실험',
    status: 'labs',
    formerNames: [],
    isAddedInUpdate: true,
    summary: '내 서비스의 기준(커스텀 루브릭·LLM 심판)에 맞춰 여러 모델과 프롬프트 버전의 응답 품질을 체계적으로 벤치마킹하는 개발자용 Labs 평가 툴킷',
    description:
      '감에 의존한 프롬프트 수정을 벗어나 테스트 데이터셋과 평가 지표를 등록해 모델 업그레이드나 프롬프트 변경 시 회귀(품질 저하)가 없는지 빠르게 검증하도록 돕습니다.',
    audiences: ['개발자'],
    badges: ['2026 추가', 'Labs 실험', '프롬프트 평가'],
    links: [
      { label: 'Stax 바로가기', url: 'https://stax.withgoogle.com', kind: 'product' },
    ],
    history: [
      { date: '2025.08', title: 'Google Labs Stax 출시', detail: '개발자용 정량·정성 AI 평가 실험 도구 공개', type: 'launch' },
    ],
  },
  {
    id: 'labs-pomelli',
    name: 'Pomelli',
    koreanSub: '웹사이트 URL만으로 브랜드 톤앤매너에 맞는 마케팅 콘텐츠를 생성하는 실험',
    layer: 'labs',
    subGroup: '비즈니스·일상·창작 실험',
    status: 'labs',
    formerNames: [],
    isAddedInUpdate: true,
    summary: '소상공인·마케터가 자사 웹사이트를 연결하면 브랜드 DNA(색상·서체·어조)를 분석해 캠페인 아이디어와 소셜·배너 에셋을 일관되게 뽑아주는 마케팅 에이전트',
    description:
      'Google Labs와 Google DeepMind가 공동 개발한 실험 서비스로, 별도 디자인 팀이 부족한 팀도 온브랜드(On-brand) 마케팅 소재를 손쉽게 제작할 수 있습니다.',
    audiences: ['개인', '조직'],
    badges: ['2026 추가', 'Labs 실험', '마케팅 에이전트'],
    links: [
      { label: 'Google Labs (Pomelli)', url: 'https://labs.google', kind: 'product' },
    ],
    history: [
      { date: '2025.10~2026', title: 'Pomelli 실험 출시 및 기능 확장', detail: '브랜드 DNA 자동 추출 및 캠페인 에셋·애니메이션 생성 지원', type: 'launch' },
    ],
  },
  {
    id: 'labs-project-genie',
    name: 'Project Genie',
    koreanSub: 'Genie 월드 모델을 직접 체험해 가상 세계를 생성·탐험하는 실험 서비스',
    layer: 'labs',
    subGroup: '비즈니스·일상·창작 실험',
    status: 'labs',
    formerNames: [],
    isAddedInUpdate: true,
    summary: '프롬프트나 이미지를 넣어 나만의 인터랙티브 가상 세계를 즉석 생성하고 그 안을 직접 돌아다니며 탐색해 볼 수 있는 웹 실험장',
    description:
      'AI 모델 계층의 "Genie" 기술을 사용자 친화적인 체험 인터페이스로 감싼 Google Labs 실험 앱입니다(지역·계정 등급별 순차 제공).',
    confusionTip: 'Genie는 밑바탕 "AI 모델 이름"이고, Project Genie는 이를 체험하는 "Labs 실험 서비스 이름"입니다.',
    audiences: ['개인', '개발자', '연구자'],
    badges: ['2026 추가', 'Labs 실험', '월드 모델 체험'],
    links: [
      { label: 'Google Labs (Project Genie)', url: 'https://labs.google', kind: 'product' },
    ],
    history: [
      { date: '2026', title: 'Project Genie 체험 실험 공개', detail: '인터랙티브 월드 생성 소비자·크리에이터 실험 개방', type: 'launch' },
    ],
  },
  {
    id: 'labs-disco',
    name: 'Disco / GenTabs',
    koreanSub: '웹 탐색 맥락과 열린 탭들을 조합해 즉석 미니 웹앱을 구성하는 브라우저 실험',
    layer: 'labs',
    subGroup: '비즈니스·일상·창작 실험',
    status: 'labs',
    formerNames: [],
    isAddedInUpdate: true,
    summary: '여행 계획·제품 비교·학습 조사 중 열어둔 여러 웹 탭의 정보를 엮어 나에게 딱 맞는 인터랙티브 대시보드/앱(GenTabs)으로 재조합하는 실험',
    description:
      '정적인 북마크나 탭 그룹을 넘어 브라우징 맥락 자체를 동적인 맞춤형 도구 화면으로 바꿔주는 차세대 웹 탐색 실험입니다.',
    audiences: ['개인', '개발자'],
    badges: ['2026 추가', 'Labs 실험', '동적 탭 앱'],
    links: [
      { label: 'Google Labs (Disco)', url: 'https://labs.google', kind: 'product' },
    ],
    history: [
      { date: '2025.12~2026', title: 'Disco 및 GenTabs 실험 공개', detail: '브라우징 탭 기반 생성형 UI 앱 구성 실험 시작', type: 'launch' },
    ],
  },
  {
    id: 'labs-learn-your-way',
    name: 'Learn Your Way',
    koreanSub: '교재·문서 자료를 학습자의 수준과 관심사에 맞춘 다중 포맷 학습 경험으로 변환',
    layer: 'labs',
    subGroup: '학습·협업·과학 실험',
    status: 'labs',
    formerNames: [],
    isAddedInUpdate: true,
    summary: '딱딱한 PDF 교과서나 아티클을 넣으면 학년·관심사 비유에 맞춰 재구성된 본문, 마인드맵, 오디오 강의, 확인 퀴즈로 변환해 주는 교육 실험',
    description:
      'LearnLM 모델을 기반으로 학습자마다 가장 잘 이해할 수 있는 표현 방식과 시각·청각 보조 자료를 실시간 생성하는 Google Labs 교육 실험입니다.',
    audiences: ['개인', '연구자'],
    badges: ['2026 추가', 'Labs 실험', '개인화 학습'],
    links: [
      { label: 'Learn Your Way 안내', url: 'https://labs.google', kind: 'product' },
    ],
    history: [
      { date: '2025.09~2026', title: 'Learn Your Way 실험 운영', detail: '적응형 멀티모달 교재 변환 실험 공개', type: 'launch' },
    ],
  },
  {
    id: 'labs-tabletop',
    name: 'Tabletop',
    koreanSub: '팀·그룹이 함께 계획하고 만들고 활동하는 인터랙티브 공동 작업 공간',
    layer: 'labs',
    subGroup: '학습·협업·과학 실험',
    status: 'labs',
    formerNames: [],
    isAddedInUpdate: true,
    summary: '여러 사람과 AI가 한 테이블에 둘러앉은 것처럼 자료·아이디어·미니 도구를 펼쳐놓고 공동 기획·제작을 수행하는 멀티플레이어 실험 공간',
    description:
      '기존 종료된 개인용 아이디어 보드(Mixboard)와 달리 실시간 공동 활동·계획·창작 경험에 초점을 맞춘 Labs 협업 공간입니다.',
    audiences: ['개인', '조직'],
    badges: ['2026 추가', 'Labs 실험'],
    links: [
      { label: 'Google Labs (Tabletop)', url: 'https://labs.google', kind: 'product' },
    ],
    history: [
      { date: '2026', title: 'Tabletop 공개', detail: '협업형 공간 캔버스 실험 등재', type: 'launch' },
    ],
  },
  {
    id: 'labs-playground',
    name: 'Playground',
    koreanSub: '코딩 없이 AI로 인터랙티브 게임을 만들고 공유하는 창작 실험',
    layer: 'labs',
    subGroup: '비즈니스·일상·창작 실험',
    status: 'labs',
    formerNames: [],
    isAddedInUpdate: true,
    summary: '아이디어와 규칙을 설명해 플레이 가능한 미니 게임을 빠르게 제작·리믹스·공유하는 Labs 실험 서비스',
    description:
      '생성형 AI를 활용해 누구나 가벼운 웹 게임과 인터랙티브 놀이를 창작하고 커뮤니티와 나눌 수 있는 실험 환경입니다.',
    audiences: ['개인'],
    badges: ['2026 추가', 'Labs 실험'],
    links: [
      { label: 'Google Labs (Playground)', url: 'https://labs.google', kind: 'product' },
    ],
    history: [
      { date: '2026', title: 'Playground 실험 운영', detail: 'AI 게임 제작·공유 실험 공개', type: 'launch' },
    ],
  },
  {
    id: 'labs-cc',
    name: 'CC',
    koreanSub: '가족·가정의 일정·할 일·공동 생활 조율을 돕는 실험 에이전트',
    layer: 'labs',
    subGroup: '학습·협업·과학 실험',
    status: 'labs',
    formerNames: [],
    isAddedInUpdate: true,
    summary: '가정 내 여러 구성원 사이에 흩어진 연락·안내문·일정·장보기 등 공동 작업을 정리하고 챙겨주는 생활 밀착형 실험 에이전트',
    description:
      '기업용 에이전트와 달리 가족·가정 단위의 일상 조율과 커뮤니케이션 부담을 덜어주기 위해 기획된 Google Labs 실험입니다.',
    audiences: ['개인'],
    badges: ['2026 추가', 'Labs 실험'],
    links: [
      { label: 'Google Labs (CC)', url: 'https://labs.google', kind: 'product' },
    ],
    history: [
      { date: '2026', title: 'CC 실험 등재', detail: '가정용 공동 작업 보조 에이전트 실험 시작', type: 'launch' },
    ],
  },
  {
    id: 'labs-co-scientist',
    name: 'Co-Scientist Workbench',
    koreanSub: '다중 AI 에이전트 토론·검증으로 신규 과학 가설과 연구 계획서를 도출하는 연구 환경',
    layer: 'labs',
    subGroup: '학습·협업·과학 실험',
    status: 'labs',
    formerNames: ['AI Co-Scientist'],
    isAddedInUpdate: true,
    summary: '생성·성찰·토너먼트 평가·진화 역할을 맡은 여러 Gemini 에이전트들이 최신 논문을 교차 검토하며 독창적이고 실험 가능한 과학 가설을 설계하는 워크벤치',
    description:
      '단순 논문 요약을 넘어 신약 재창출(Drug Repurposing), 후성유전학 표적 발굴, 항생제 내성 메커니즘 등 실제 실험실 검증에서 유효성이 확인된 수준의 과학적 가설 수립을 보조합니다.',
    audiences: ['연구자'],
    badges: ['2026 추가', 'Labs 실험', '과학 연구 파트너'],
    links: [
      { label: 'AI Co-Scientist 연구 소개', url: 'https://research.google/blog/accelerating-scientific-breakthroughs-with-an-ai-co-scientist/', kind: 'docs' },
      { label: 'Google Labs 홈', url: 'https://labs.google', kind: 'product' },
    ],
    history: [
      { date: '2025.02', title: 'AI Co-Scientist 발표', detail: '멀티에이전트 과학 가설 생성 시스템 공개', type: 'launch' },
      { date: '2026', title: 'Co-Scientist Workbench 실험 확대', detail: '연구자용 대화형 가설 탐색·실험 설계 워크벤치 제공', type: 'merge' },
    ],
  },
  {
    id: 'labs-more',
    name: '기타 Google Labs 실험군',
    koreanSub: 'Dreambeans · Play with Putty · Vantage · AI Edge Eloquent / Foresight 등',
    layer: 'labs',
    subGroup: '학습·협업·과학 실험',
    status: 'labs',
    formerNames: [],
    isAddedInUpdate: true,
    summary: '창작·접근성(발화 보조 Eloquent 등)·시각 실험을 아우르는 공식 Labs 등재 소규모 실험 프로젝트 묶음',
    description:
      'Google Labs 목록에 등재된 실험들은 국가·언어 제한, 대기 명단(Waitlist), 신뢰 테스터 프로그램 여부에 따라 계정별 이용 가능 상태가 다릅니다. 검증된 기능은 정식 앱으로 졸업하고 일부는 조기 종료되므로 상시 유동적인 영역입니다.',
    confusionTip: '목록 등재가 곧 모든 계정의 즉시 이용 가능을 뜻하지 않으며, 이미 종료된 Opal·Mixboard·Whisk는 현행 실험 목록이 아닌 "종료·통합 이력"으로 분리해 보아야 합니다.',
    audiences: ['개인', '개발자'],
    badges: ['2026 추가', '지역·대기명단 상이'],
    links: [
      { label: 'Google Labs 전체 실험 보기', url: 'https://labs.google', kind: 'product' },
    ],
    history: [
      { date: '상시 갱신', title: 'Google Labs 실험 인큐베이팅', detail: '신규 실험 출시 및 정식 서비스 졸업·종료 순환', type: 'launch' },
    ],
  },

  // ==========================================
  // 7. 관리 화면·회원·결제 (governance)
  // ==========================================
  {
    id: 'cloud-console',
    name: 'Google Cloud Console',
    koreanSub: 'Cloud 프로젝트 · 자원 · IAM 권한 · 비용을 조작하는 웹 관리 화면',
    layer: 'governance',
    subGroup: '관리 화면 & 개발자 포털',
    status: 'active',
    formerNames: ['GCP Console'],
    summary: 'Google Cloud의 모든 서버·DB·BigQuery·Agent Platform 설정과 결제 계정을 웹 브라우저에서 관리하는 운영 콘솔',
    description:
      '플랫폼 본체(Google Cloud)와 관리 화면(Cloud Console)을 구별하기 위해 이 분류에 배치합니다. Agent Studio나 Cloud Shell도 이 콘솔 상단·내부 메뉴를 통해 접근할 수 있습니다.',
    confusionTip: 'Cloud Console은 클라우드 서비스 자체가 아니라 그것을 제어하는 "계기판(관리 화면)"입니다.',
    audiences: ['개발자', '기업'],
    badges: ['관리 화면', '분류 이동'],
    links: [
      { label: 'Google Cloud Console 열기', url: 'https://console.cloud.google.com', kind: 'console' },
    ],
    history: [
      { date: '상시 운영', title: 'Google Cloud 통합 웹 관리 콘솔', detail: 'Gemini Cloud Assist를 통한 자연어 트러블슈팅 내장', type: 'launch' },
    ],
  },
  {
    id: 'admin-console',
    name: 'Google Admin Console',
    koreanSub: 'Workspace 임직원 계정 · 보안 정책 · 앱 사용 권한을 통제하는 조직 관리자 화면',
    layer: 'governance',
    subGroup: '관리 화면 & 개발자 포털',
    status: 'active',
    formerNames: [],
    isAddedInUpdate: true,
    summary: '회사·학교 도메인의 사용자 추가/삭제, 2단계 인증, 부서별 Gemini·Vids·Pics·Workspace Studio 허용 여부 및 라이선스를 설정하는 IT 관리 콘솔',
    description:
      '인프라 자원을 다루는 Cloud Console과 달리, "조직의 사람(계정)·기기·Workspace 앱 정책"을 중앙에서 관리하는 관리자 전용 화면(`admin.google.com`)입니다.',
    audiences: ['조직', '기업'],
    badges: ['2026 추가', '관리 화면'],
    links: [
      { label: 'Google Admin Console 열기', url: 'https://admin.google.com', kind: 'console' },
    ],
    history: [
      { date: '상시 운영', title: 'Workspace 및 조직 ID 통합 관리 콘솔', detail: 'AI 기능 데이터 보호·접근 권한 정책 제어 포함', type: 'launch' },
    ],
  },
  {
    id: 'firebase-console',
    name: 'Firebase Console',
    koreanSub: 'Firebase 프로젝트 · 인증 · Firestore · AI Logic · 앱 배포 현황 관리 화면',
    layer: 'governance',
    subGroup: '관리 화면 & 개발자 포털',
    status: 'active',
    formerNames: [],
    isAddedInUpdate: true,
    summary: '모바일·웹 개발자 눈높이에 맞춰 Auth 회원 목록, Firestore 데이터, Crashlytics 오류, Firebase AI Logic 사용량을 한눈에 관리하는 전용 콘솔',
    description:
      '밑바탕 프로젝트는 Google Cloud 프로젝트와 동일하지만, 복잡한 엔터프라이즈 인프라 메뉴를 덜어내고 앱 개발·운영 지표 중심으로 최적화된 관리 화면입니다.',
    audiences: ['개발자', '기업'],
    badges: ['2026 추가', '관리 화면'],
    links: [
      { label: 'Firebase Console 열기', url: 'https://console.firebase.google.com', kind: 'console' },
    ],
    history: [
      { date: '상시 운영', title: 'Firebase 전용 프로젝트 관리 콘솔', detail: 'App Check·AI Logic·App Hosting 모니터링 통합', type: 'launch' },
    ],
  },
  {
    id: 'builders-hub',
    name: 'Google Developer Program / Builders Hub',
    koreanSub: '개발자 개인 프로필 · Cloud/AI Studio/Firebase 프로젝트 통합 조회 · 학습 · 혜택 포털',
    layer: 'governance',
    subGroup: '관리 화면 & 개발자 포털',
    status: 'active',
    formerNames: ['Google Developer Profile'],
    summary: '개발자 개인이 여러 콘솔에 흩어진 내 프로젝트들을 한곳에 모아 보고, 맞춤형 학습 경로·배지와 멤버십 크레딧 혜택을 받는 개인 포털',
    description:
      'Builders Hub는 `developers.google.com` 위에서 동작하는 개발자 개인 워크벤치 포털이고, Google Developer Program은 그 포털을 통해 가입·이용하는 회원(Standard 무료 / Premium 유료 등) 프로그램입니다.',
    audiences: ['개발자', '개인'],
    badges: ['개인 개발자 포털', '멤버십 혜택'],
    links: [
      { label: 'Google Developer Program 포털', url: 'https://developers.google.com/program', kind: 'product' },
    ],
    history: [
      { date: '2024~2026', title: 'Google Developer Program 출범 및 Builders Hub 고도화', detail: 'AI Studio·Firebase·Cloud 프로젝트 대시보드 연결 및 혜택 통합', type: 'launch' },
    ],
  },
  {
    id: 'sub-google-ai',
    name: 'Google AI Plus / Pro / Ultra',
    koreanSub: '개인용 AI 앱 사용 한도 · 스토리지 · 크리에이티브/개발 크레딧 통합 구독제',
    layer: 'governance',
    subGroup: '구독 & 종량 과금 체계',
    status: 'active',
    formerNames: ['Google One AI Premium', 'Gemini Advanced 구독'],
    isAddedInUpdate: true,
    summary: '개인 사용자의 Gemini 앱, Gemini Notebook, Flow 사용량 한도와 Google One 용량, 부가 크레딧 혜택을 단계별로 여는 3단계 유료 구독 체계',
    description:
      '가벼운 활용을 위한 합리적인 Plus(400GB급), 심층 연구·실무 표준인 Pro(구 Gemini Advanced급, 5TB급 + 월간 AI Studio/Flow 크레딧 등), 초대용량 생성·최상위 모델 한도와 프리미엄 번들(YouTube Premium Family 등 지역별 상이)을 묶은 Ultra로 구성됩니다.',
    confusionTip: '매우 중요: 개인이 AI Pro/Ultra를 구독해도(일부 프로모션 월간 크레딧 외에) 상용 프로그램의 무제한 Gemini API 종량 과금을 대체하지 않으며, 2026년 6월부터 Gemini CLI·Code Assist 개인 인증 경로로도 쓸 수 없습니다.',
    audiences: ['개인', '개발자'],
    badges: ['Plus 등급 보완', '개인 AI 구독'],
    links: [
      { label: 'Google AI 구독 플랜 비교', url: 'https://gemini.google/subscriptions/', kind: 'product' },
    ],
    history: [
      { date: '2024.02', title: 'Google One AI Premium 출시', detail: '단일 유료 AI 구독 플랜으로 시작', type: 'launch' },
      { date: '2025.05~2026', title: 'Google AI Plus · Pro · Ultra 3단계 개편', detail: '입문형 Plus와 파워유저용 Ultra 신설 및 크리에이티브·API 크레딧 혜택 세분화', type: 'rebrand' },
    ],
  },
  {
    id: 'sub-workspace',
    name: 'Google Workspace 에디션',
    koreanSub: 'Business · Enterprise · Education 등 조직 단위 사용자당 월간 구독',
    layer: 'governance',
    subGroup: '구독 & 종량 과금 체계',
    status: 'active',
    formerNames: ['Gemini for Google Workspace 애드온 (기본 요금제 흡수)'],
    summary: '도메인 소속 구성원들에게 Gmail·Drive·Docs·Vids·Pics·Workspace Studio·Gemini 내장 기능과 관리 권한을 부여하는 조직 라이선스',
    description:
      '과거 별도 고가 애드온으로 팔던 Workspace 내 Gemini 기능들이 Business·Enterprise 기본 에디션에 통합되어, 조직 구성원의 데이터가 모델 재학습에 쓰이지 않는 기업용 보호 약관 아래 제공됩니다.',
    audiences: ['조직', '기업'],
    badges: ['조직 구독 라이선스'],
    links: [
      { label: 'Workspace 요금제 안내', url: 'https://workspace.google.com/pricing.html', kind: 'product' },
    ],
    history: [
      { date: '2025.01', title: 'Gemini 기능을 Workspace 기본 요금제에 전면 통합', detail: '별도 AI 애드온 구매 복잡성 해소', type: 'merge' },
    ],
  },
  {
    id: 'sub-gemini-enterprise',
    name: 'Gemini Enterprise 앱 라이선스',
    koreanSub: '사내 통합 검색·전사 에이전트 포털(구 Agentspace) 이용을 위한 시트당 구독 권한',
    layer: 'governance',
    subGroup: '구독 & 종량 과금 체계',
    status: 'active',
    formerNames: ['Google Agentspace 라이선스'],
    isAddedInUpdate: true,
    summary: '조직 구성원이 사내 여러 시스템(Jira, SharePoint, ServiceNow, BigQuery 등)을 아우르는 Gemini Enterprise 앱과 사전 구축 에이전트를 쓰기 위한 권한',
    description:
      '임직원 머릿수(Seat) 기준으로 부여되는 "Gemini Enterprise 앱 라이선스"와, 백엔드에서 커스텀 에이전트 API·런타임을 돌린 만큼 내는 "Agent Platform 사용량 과금(Cloud Billing)"은 별개 항목이므로 구분해 예산을 잡아야 합니다.',
    audiences: ['조직', '기업'],
    badges: ['2026 추가', '조직 AI 시트 라이선스'],
    links: [
      { label: 'Gemini Enterprise 에디션 안내', url: 'https://cloud.google.com/gemini-enterprise', kind: 'product' },
    ],
    history: [
      { date: '2025.10~2026', title: 'Gemini Enterprise 시트 구독 체계 정립', detail: 'Standard / Plus / Frontline 등 기업 역할별 라이선스 구성', type: 'launch' },
    ],
  },
  {
    id: 'bill-cloud',
    name: 'Google Cloud Billing',
    koreanSub: 'Cloud 인프라 · BigQuery · Agent Platform 사용량을 정산하는 종량제 결제 계정',
    layer: 'governance',
    subGroup: '구독 & 종량 과금 체계',
    status: 'active',
    formerNames: [],
    summary: '하나 이상의 Google Cloud / Firebase(Blaze 플랜) 프로젝트에 연결되어 토큰·컴퓨팅·스토리지 실사용량만큼 청구되는 통합 과금 체계',
    description:
      '예산 알림(Budget Alert), 비용 분석 리포트, 약정 할인(CUD)을 관리합니다. Firebase에서 무료 Spark 등급을 넘어 프로덕션(Blaze 종량제)으로 전환할 때도 내부적으로 이 Cloud Billing 계정이 연결됩니다.',
    audiences: ['개발자', '기업'],
    badges: ['인프라 종량 과금'],
    links: [
      { label: 'Cloud Billing 안내', url: 'https://cloud.google.com/billing', kind: 'docs' },
    ],
    history: [
      { date: '상시 운영', title: 'Google Cloud 및 Firebase Blaze 통합 결제 기반', detail: '프로젝트별 비용 추적 및 예산 한도 경보 지원', type: 'launch' },
    ],
  },
  {
    id: 'bill-gemini-api',
    name: 'Gemini API 무료·유료 등급',
    koreanSub: 'AI Studio / Gemini API의 분당 호출 한도(RPM) 및 입출력 토큰 종량 과금 체계',
    layer: 'governance',
    subGroup: '구독 & 종량 과금 체계',
    status: 'active',
    formerNames: [],
    isAddedInUpdate: true,
    summary: '결제 수단 연결 여부에 따라 테스트용 무료 등급(Free Tier)과 상용 서비스용 유료 등급(Pay-as-you-go Tier 1~3)으로 나뉘는 개발자 API 과금표',
    description:
      '무료 등급은 비용이 0원인 대신 호출 속도 제한이 낮고 입력 데이터가 Google 서비스 개선에 활용될 수 있는 반면, Cloud Billing을 연결한 유료 등급은 높은 처리 한도와 데이터 프라이버시(모델 학습 미사용 보장), 컨텍스트 캐싱·배치 API 할인을 제공합니다.',
    confusionTip: '무료 등급과 유료 등급은 데이터 학습 활용 약관 자체가 다르므로, 실제 고객 데이터를 다루는 프로덕션 앱은 반드시 유료 등급(Pay-as-you-go) 또는 Agent Platform을 사용해야 합니다.',
    audiences: ['개발자', '기업'],
    badges: ['2026 추가', '토큰 종량 과금'],
    links: [
      { label: 'Gemini API 공식 요금표', url: 'https://ai.google.dev/pricing', kind: 'product' },
    ],
    history: [
      { date: '2024~2026', title: '무료 등급 및 사용량 기반 유료 Tier 세분화', detail: 'Batch API 반값 할인 및 Context Caching 요금 도입', type: 'launch' },
    ],
  },
  {
    id: 'bill-colab',
    name: 'Colab 유료 플랜 · 컴퓨팅 단위',
    koreanSub: '일반 Google Colab에서 고성능 GPU(A100·L4 등)와 긴 런타임을 쓰기 위한 별도 과금',
    layer: 'governance',
    subGroup: '구독 & 종량 과금 체계',
    status: 'active',
    formerNames: ['Colab Pro / Pro+'],
    isAddedInUpdate: true,
    summary: '일반 Colab 사용자가 필요할 때 선불 컴퓨팅 단위(Compute Units)를 충전하거나 월간 Pro/Pro+를 구독해 고사양 가속기를 배정받는 체계',
    description:
      'Google Cloud Billing과 별도로 일반 Colab(`colab.research.google.com`) 자체 결제 시스템을 통해 운영됩니다(기업 프로젝트 비용으로 통합 정산하려면 Colab Enterprise를 사용).',
    audiences: ['개인', '개발자', '연구자'],
    badges: ['2026 추가', '노트북 컴퓨팅 과금'],
    links: [
      { label: 'Colab 유료 플랜 안내', url: 'https://colab.research.google.com/signup', kind: 'product' },
    ],
    history: [
      { date: '2022.09~현재', title: '컴퓨팅 단위(Pay As You Go) 및 구독 병행 체계 도입', detail: 'GPU 종류·사용 시간에 비례한 유연한 크레딧 차감', type: 'launch' },
    ],
  },

  // ==========================================
  // 8. 종료·통합·전환 이력 (sunset)
  // ==========================================
  {
    id: 'sunset-opal',
    name: 'Opal',
    koreanSub: '2026.11.17 종료 완료 → Gemini의 Skills 및 Workspace Studio로 방향 전환',
    layer: 'sunset',
    subGroup: '2026 종료 완료 서비스',
    status: 'sunset',
    formerNames: ['Google Opal (opal.google)'],
    replacedByIds: ['gemini-app', 'workspace-studio'],
    summary: '자연어와 시각적 노드로 AI 미니앱·워크플로를 조립하던 Labs 실험 도구였으나 2026년 11월 17일 종료됨',
    description:
      '기존에 만든 Opal 앱은 더 이상 실행되지 않으며 자동으로 타 서비스에 이전되지 않습니다. 다만 사용자의 프롬프트 원본 데이터 파일은 개인 Google Drive(`My Drive > Opal`)에 그대로 남아 있어 텍스트 지시어를 추출해 Gemini의 Skills 등으로 수동 재구성할 수 있습니다.',
    confusionTip: '현행 Google Labs 사용 가능 목록에 남겨두면 안 되며, 자동 마이그레이션이 지원되지 않는다는 점을 꼭 유의하세요.',
    audiences: ['개인', '개발자'],
    badges: ['2026.11.17 종료', '원본 Drive 보관'],
    links: [
      { label: 'Opal 공식 종료 FAQ', url: 'https://developers.google.com/opal/faq', kind: 'notice' },
    ],
    history: [
      { date: '2025.07', title: 'Google Labs Opal 공개', detail: '노코드 비주얼 미니앱 빌더 실험 시작', type: 'launch' },
      { date: '2026.11.17', title: 'Opal 공식 종료', detail: 'Gemini Skills로 기능 방향 집중, 기존 파일은 Google Drive 내 유지', type: 'sunset' },
    ],
  },
  {
    id: 'sunset-jules',
    name: 'Jules',
    koreanSub: '2026.11.11 이후 읽기 전용 전환 → 2026.12.31 완전 종료 예정',
    layer: 'sunset',
    subGroup: '종료 절차 진행 중 (읽기 전용 / 유예)',
    status: 'sunset_soon',
    formerNames: ['jules.google'],
    replacedByIds: ['antigravity', 'antigravity-cli'],
    summary: 'GitHub 저장소를 복제해 클라우드 VM에서 비동기로 이슈 해결·PR 생성을 수행하던 코딩 에이전트로, Antigravity 중심 통합에 따라 종료 절차 진행 중',
    description:
      '2026년 11월 11일을 끝으로 신규 작업 생성이 마감되어 현재(2026년 11월 28일 기준)는 과거 세션 기록 열람 및 설정 내보내기만 가능한 "읽기 전용(Read-only)" 상태입니다. 2026년 12월 31일 이후 서비스가 완전히 닫힙니다.',
    audiences: ['개발자'],
    badges: ['현재 읽기 전용', '2026.12.31 종료 예정'],
    links: [
      { label: 'Jules 공지 및 데이터 내보내기 안내', url: 'https://jules.google', kind: 'notice' },
    ],
    history: [
      { date: '2024.12~2025.05', title: 'Jules 공개 베타 출시', detail: '비동기 클라우드 소프트웨어 엔지니어링 에이전트 도입', type: 'launch' },
      { date: '2026.11.11', title: '신규 태스크 중단 및 읽기 전용 전환', detail: '기존 GitHub PR은 유지되며 세션 로그 내보내기 기간 부여', type: 'restrict' },
      { date: '2026.12.31', title: 'Jules 최종 서비스 종료 예정', detail: '에이전트 개발 워크플로를 Google Antigravity로 일원화', type: 'sunset' },
    ],
  },
  {
    id: 'sunset-firebase-studio',
    name: 'Firebase Studio (구 Project IDX)',
    koreanSub: '2026.06.22 신규 생성 중단 → 2027.03.22 최종 종료 예정',
    layer: 'sunset',
    subGroup: '종료 절차 진행 중 (읽기 전용 / 유예)',
    status: 'sunset_soon',
    formerNames: ['Project IDX'],
    replacedByIds: ['google-ai-studio', 'antigravity'],
    summary: '브라우저 기반 클라우드 풀스택 IDE였으나, 빠른 웹 프로토타이핑은 AI Studio로·본격 에이전트 개발은 Antigravity로 역할을 명확히 나누면서 단계적 종료 중',
    description:
      '2023년 Project IDX로 출발해 2025년 4월 Firebase Studio로 개편되었으나, 2026년 3월 종료 일정이 발표되었습니다. 2026년 6월 22일부터 신규 가입과 새 워크스페이스 생성이 막혔고 기존 사용자는 2027년 3월 22일 전까지 코드를 GitHub나 로컬(Antigravity)로 백업·이전해야 합니다.',
    confusionTip: '가장 흔한 오해: "Firebase Studio 종료"는 웹 IDE 도구의 종료일 뿐, Firebase 플랫폼(Auth·Firestore·Hosting)이나 이미 배포되어 운영 중인 앱의 종료를 뜻하지 않습니다!',
    audiences: ['개발자'],
    badges: ['신규 생성 중단', '2027.03.22 종료 예정'],
    links: [
      { label: 'Firebase Studio 마이그레이션 안내', url: 'https://firebase.studio', kind: 'notice' },
    ],
    history: [
      { date: '2023.08', title: 'Project IDX 프리뷰 출시', detail: '클라우드 VM 기반 풀스택 웹 IDE 실험 공개', type: 'launch' },
      { date: '2025.04.15', title: 'Project IDX → Firebase Studio 리브랜딩', detail: '앱 프로토타이핑 에이전트 결합 및 Firebase 브랜드 편입', type: 'rebrand' },
      { date: '2026.06.22', title: '신규 가입 및 워크스페이스 생성 중단', detail: '기존 워크스페이스 유지보수·코드 추출만 허용', type: 'restrict' },
      { date: '2027.03.22', title: 'Firebase Studio 최종 종료 예정', detail: 'AI Studio(웹 실험)와 Antigravity(에이전트 IDE) 양대 체제로 완전 이관', type: 'sunset' },
    ],
  },
  {
    id: 'sunset-mixboard',
    name: 'Mixboard',
    koreanSub: '2026.09.28 종료 완료된 Labs 시각 아이디어·무드보드 실험',
    layer: 'sunset',
    subGroup: '2026 종료 완료 서비스',
    status: 'sunset',
    formerNames: ['Google Labs Mixboard'],
    replacedByIds: ['google-flow', 'labs-tabletop'],
    summary: '이미지와 텍스트 아이디어를 자유로운 보드 위에 배치·확장하던 Labs 컨셉팅 실험으로 2026년 9월 28일 운영 종료',
    description:
      '초기 비주얼 브레인스토밍 실험 역할을 마치고 2026년 9월 28일부로 공식 종료되었습니다.',
    audiences: ['개인'],
    badges: ['2026.09.28 종료'],
    links: [
      { label: 'Google Labs 고객센터 종료 안내', url: 'https://support.google.com/labs/answer/16689296?hl=en', kind: 'notice' },
    ],
    history: [
      { date: '2025.09', title: 'Mixboard 실험 공개', detail: 'AI 무드보드·컨셉 보드 실험 시작', type: 'launch' },
      { date: '2026.09.28', title: 'Mixboard 공식 종료', detail: '실험 운영 마감 및 아카이브 전환', type: 'sunset' },
    ],
  },
  {
    id: 'sunset-whisk',
    name: 'Whisk',
    koreanSub: '2026.04.30 종료 완료 → 주요 이미지 리믹스 기능 Google Flow로 통합',
    layer: 'sunset',
    subGroup: '2026 종료 완료 서비스',
    status: 'sunset',
    formerNames: ['Google Labs Whisk'],
    replacedByIds: ['google-flow'],
    summary: '피사체·장면·스타일 참고 이미지를 조합해 새로운 비주얼을 만들던 실험 도구로, 2026년 4월 30일 종료 후 Google Flow에 흡수됨',
    description:
      '긴 텍스트 프롬프트 대신 레퍼런스 이미지를 끌어다 놓아 캐릭터·화풍 일관성을 잡던 핵심 경험이 현재 Google Flow의 에셋·장면 연출 워크플로 안으로 자연스럽게 통합되었습니다.',
    audiences: ['개인'],
    badges: ['2026.04.30 종료', 'Flow로 통합'],
    links: [
      { label: 'Google Labs FX / Flow 안내', url: 'https://labs.google/fx', kind: 'notice' },
    ],
    history: [
      { date: '2024.12', title: 'Whisk 실험 출시', detail: '이미지-투-이미지 리믹스 실험 공개', type: 'launch' },
      { date: '2026.04.30', title: 'Whisk 단독 서비스 종료 및 Flow 통합', detail: 'Google Flow 단일 크리에이티브 스튜디오로 기능 이관 완료', type: 'merge' },
    ],
  },
  {
    id: 'sunset-imagefx-videofx',
    name: 'ImageFX · VideoFX · MusicFX',
    koreanSub: '초기 개별 생성 샌드박스 → 주요 기능 Google Flow / Flow Music으로 통합',
    layer: 'sunset',
    subGroup: '서비스 통합·전환 이력',
    status: 'sunset',
    formerNames: ['AI Test Kitchen 계보'],
    replacedByIds: ['google-flow', 'google-flow-music'],
    isAddedInUpdate: true,
    summary: 'Google Labs FX 산하에서 이미지·영상·음악 생성을 각각 실험하던 초기 도구들로, 주요 제작 기능이 Flow 및 Flow Music으로 통합 발표됨',
    description:
      '특히 ImageFX는 주요 이미지 생성 기능이 Google Flow로 통합된다고 공식 발표되었으나, Whisk(2026.04.30 종료)와 세부 종료 일정·리다이렉트 방식이 완전히 동일하다고 단정하지 않고 별도 통합 이력으로 구분해 기록합니다.',
    audiences: ['개인'],
    badges: ['2026 추가 이력', 'Flow 패밀리 통합'],
    links: [
      { label: 'Labs FX 허브 확인', url: 'https://labs.google/fx', kind: 'notice' },
    ],
    history: [
      { date: '2024.02~05', title: 'ImageFX · MusicFX · VideoFX 순차 공개', detail: 'Expressive Chips UI 기반 미디어 생성 샌드박스 제공', type: 'launch' },
      { date: '2025~2026', title: '주요 생성 기능의 Google Flow · Flow Music 통합', detail: '개별 프롬프트 상자에서 통합 멀티미디어 스튜디오로 진화', type: 'merge' },
    ],
  },
  {
    id: 'sunset-mariner',
    name: 'Project Mariner',
    koreanSub: '2026.05.04 단독 연구 프로토타입 중단 → 핵심 기술 Gemini API·Search·Chrome 흡수',
    layer: 'sunset',
    subGroup: '2026 종료 완료 서비스',
    status: 'sunset',
    formerNames: ['Project Jarvis (초기 루머 코드명)'],
    replacedByIds: ['gemini-api', 'google-search-ai-mode', 'gemini-in-chrome'],
    isAddedInUpdate: true,
    summary: '브라우저 화면을 직접 읽고 클릭·입력하던 자율 웹 에이전트 프로토타입으로, 단독 실험을 마치고 핵심 Computer Use 역량이 정식 플랫폼들에 내재화됨',
    description:
      '별도 실험 서비스로서의 Project Mariner는 2026년 5월 중단되었으나, 그 기반이 된 화면 조작·웹 작업 자동화 기술은 Gemini API(Computer Use 도구), Search AI Mode, Gemini in Chrome, Antigravity 내장 브라우저 에이전트 등으로 흡수되었습니다.',
    audiences: ['개발자', '개인'],
    badges: ['확장 보완', '2026.05 중단 · 기술 내재화'],
    links: [
      { label: 'DeepMind Project Mariner 아카이브', url: 'https://deepmind.google/technologies/project-mariner/', kind: 'notice' },
    ],
    history: [
      { date: '2024.12', title: 'Project Mariner 연구 프로토타입 공개', detail: 'Chrome 확장 기반 자율 웹 탐색 실험 발표', type: 'launch' },
      { date: '2026.05.04', title: '단독 실험 종료 및 에코시스템 내재화', detail: 'Gemini API·Search·Chrome 정식 기능으로 아키텍처 흡수', type: 'merge' },
    ],
  },
];
