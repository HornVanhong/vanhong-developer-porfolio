import type { ContentTranslation } from "./types";

/** 한국어 — translated portfolio content. */
export const koContent: ContentTranslation = {
  profile: {
    roles: ["소프트웨어 개발자", "풀스택 개발자", "모바일 개발자", "보안을 생각하는 엔지니어"],
    headline: "빠르고 확장 가능하며 안전한 웹·모바일 앱을 만듭니다.",
    tagline: "Next.js와 Spring Boot부터 React Native와 Flutter까지, 첫 커밋부터 보안을 고려합니다.",
    quote: "저는 소프트웨어를 만들기만 하지 않습니다. 그것을 지키는 방법도 압니다.",
    statement:
      "기술은 개발자, 사고방식은 방어자: 첫 커밋부터 마지막 로그까지, 소프트웨어를 처음부터 끝까지 설계하고 만들고 강화합니다.",
    bio: [
      {
        title: "만드는 것",
        text: "Next.js와 Spring Boot 기반의 풀스택 웹 앱, React Native와 Flutter 기반의 크로스 플랫폼 모바일 앱을 Docker와 AWS로 배포하며, 빠르고 유지보수하기 쉬운 코드를 지향합니다.",
      },
      {
        title: "보안 마인드",
        text: "ThinkCyber India가 강의한 ANT Technology Training Center의 MPTC Think Cyber 장학 과정에서 Linux, Python, 네트워크 리서치, 모의 해킹을 훈련했습니다. 코드가 어떻게 공격받을 수 있는지 알고 작성합니다.",
      },
      {
        title: "경력",
        text: "RHB Bank Cambodia 모바일 뱅킹 프론트엔드 인턴, Golden Bridge International School ICT 교사, 그리고 KSHRD 장학생으로서 팀과 함께 Coding Challenge 2026 1위를 수상했습니다.",
      },
    ],
    facts: [
      { label: "학위", value: "RUPP 컴퓨터공학 학사 '25" },
      { label: "장학", value: "MPTC Think Cyber · KSHRD" },
      { label: "경력", value: "RHB Bank · Golden Bridge · DDD" },
      { label: "위치", value: "캄보디아 프놈펜" },
      { label: "상태", value: "새로운 기회 환영" },
    ],
    location: "캄보디아 프놈펜",
    availability: "새로운 기회를 찾고 있습니다",
    badges: ["RUPP 컴퓨터공학 '25", "MPTC Think Cyber 장학생", "KSHRD 장학생"],
  },
  nav: {
    about: "소개",
    skills: "기술",
    showcase: "3D 작업",
    stack: "스택",
    projects: "프로젝트",
    experience: "경력",
    education: "학력",
    certifications: "자격증",
    contact: "연락처",
  },
  heroFocus: ["풀스택 웹", "모바일 앱", "AI 엔지니어링", "설계 단계부터 보안"],
  stats: ["엔지니어링 프로젝트", "자격증 & 수상", "컴퓨팅 경력(년)", "RUPP 컴퓨터공학 졸업"],
  skillGroups: [
    { title: "사이버 보안", description: "방어 운영, 모니터링, 호스트 보안 강화." },
    { title: "웹 개발", description: "현대적이고 타입 안전한 반응형 프론트엔드." },
    { title: "모바일 개발", description: "iOS와 Android용 크로스 플랫폼 앱." },
    { title: "백엔드 & 데이터베이스", description: "앱을 움직이는 API와 서비스." },
    { title: "네트워크", description: "트래픽의 흐름과 이를 분석하는 방법." },
    { title: "도구 & 워크플로", description: "팀으로서 안정적으로 출시하기." },
  ],
  securityFocus: [
    { area: "애플리케이션 보안", level: "핵심" },
    { area: "모의 해킹", level: "실무" },
    { area: "취약점 평가", level: "전문" },
    { area: "보안 자동화", level: "실무" },
    { area: "사이버 보안을 위한 AI", level: "연구" },
  ],
  softSkills: ["애자일 & 팀워크", "교육 & 리더십", "분석적 사고", "코드 리뷰 & 스프린트", "지속적인 학습"],
  projects: {
    "coffee-commerce": {
      summary: "캄보디아를 위한 영어·크메르어 지원 스페셜티 커피 이커머스 플랫폼.",
      description:
        "영어와 크메르어를 지원하는 캄보디아 시장용 풀스택 스페셜티 커피 스토어입니다. Next.js 프론트엔드, Spring Boot·PostgreSQL 백엔드를 Docker로 컨테이너화하고 Terraform으로 AWS ECS Fargate에 배포했습니다.",
    },
    "smart-certificate": {
      summary: "인증서 디자인, 일괄 발급, QR 검증.",
      description:
        "Fabric.js 캔버스 디자이너, 일괄 발급, QR 코드 검증 기능을 갖춘 인증서 플랫폼입니다. Next.js와 Spring Boot, PostgreSQL로 만들어 AWS ECS에서 운영합니다.",
    },
    cyberlab: {
      summary: "프로토콜 모듈과 트래픽 분석을 갖춘 방어형 사이버 보안 실습 환경.",
      description: "방어 보안을 위한 실습형 학습 환경으로, 네트워크 프로토콜 모듈과 Wireshark 기반 트래픽 분석 실습을 Next.js 앱으로 제공합니다.",
    },
    edutrace: {
      summary: "교사와 학생을 위한 학사 관리 및 학습 진도 추적.",
      description: "교사가 수업을 관리하고 학생의 진도를 추적할 수 있는 플랫폼으로, Next.js 클라이언트와 PostgreSQL 기반 Spring Boot REST API로 구성됩니다.",
    },
    "smartcv-v2": {
      summary: "실시간 A4 편집기와 브라우저 내 PDF 내보내기를 갖춘 이력서 빌더.",
      description: "이력서를 작성하면 A4 미리보기가 실시간으로 업데이트되고, React PDF로 브라우저에서 바로 PDF를 생성합니다.",
    },
    textsnap: {
      summary: "브라우저에서 완전히 동작하는 OCR.",
      description: "이미지를 어디에도 업로드하지 않고 텍스트를 추출합니다. WebAssembly로 컴파일된 Tesseract.js가 클라이언트에서 인식을 처리합니다.",
    },
    dramtranslatorapp: {
      summary: "동영상 자막 추출 및 번역 파이프라인.",
      description:
        "FFmpeg로 영상의 음성을 추출하고, FastAPI 서비스의 Faster Whisper로 받아쓴 뒤 자막을 번역합니다. Dart와 Next.js 클라이언트를 Docker로 운영합니다.",
    },
    "flutter-mobile-app": {
      summary: "잔액·서비스 화면을 갖춘 통신사 스타일 모바일 앱.",
      description:
        "Cellcard 같은 캄보디아 통신사 앱에서 영감을 받은 Flutter 앱으로, 계정 잔액, 서비스 패키지, REST API 기반의 세련된 모바일 UI를 제공합니다.",
    },
  },
  experiences: [
    {
      role: "ICT 교사",
      type: "정규직",
      location: "캄보디아 프놈펜",
      summary: "ICT와 컴퓨터 활용 능력을 가르치며 학생들의 실용적인 디지털 역량을 키웠습니다.",
      achievements: [
        "여러 학급에서 ICT 및 컴퓨터 활용 수업을 진행했습니다.",
        "수업 자료와 실습 과제를 준비했습니다.",
        "학생의 진도를 평가하고 수업을 조정했습니다.",
      ],
    },
    {
      role: "디지털 뱅킹 인턴 — 프론트엔드 개발자",
      type: "인턴십",
      location: "캄보디아 프놈펜",
      summary: "디지털 뱅킹 팀에서 React Native로 모바일 뱅킹 기능을 개발했습니다.",
      achievements: [
        "React Native와 TypeScript로 모바일 뱅킹 기능을 개발했습니다.",
        "여러 화면에서 재사용되는 UI 컴포넌트를 만들었습니다.",
        "Jira로 스프린트를 진행하고 Bitbucket에서 코드 리뷰에 참여했습니다.",
      ],
    },
    {
      role: "데이터 라벨러",
      type: "정규직",
      location: "캄보디아 프놈펜",
      summary: "머신러닝 데이터셋을 위한 고품질 학습 데이터를 제작했습니다.",
      achievements: ["머신러닝 데이터셋의 데이터를 라벨링했습니다.", "데이터셋 품질을 검사하고 일관성을 감사했습니다."],
    },
  ],
  education: [
    {
      degree: "컴퓨터공학 학사",
      location: "캄보디아 프놈펜",
      description: "알고리즘, 데이터베이스, 네트워크, 소프트웨어 공학을 다루는 컴퓨터공학 학위로, 사이버 보안 및 소프트웨어 개발 트랙을 이수했습니다.",
      highlights: ["사이버 보안 트랙", "소프트웨어 개발", "알고리즘", "데이터베이스", "네트워크"],
      stats: ["년", "졸업", "트랙"],
    },
    {
      degree: "소프트웨어 전문가 양성 과정",
      location: "캄보디아 프놈펜",
      status: "KSHRD 장학생",
      description:
        "백엔드, 프론트엔드, 모바일, AI 엔지니어링에 걸친 강의, 랩 리서치, 팀 프로젝트로 구성된 전일제 장학 프로그램 — 팀이 Coding Challenge 1위를 수상했습니다.",
      highlights: ["제14기 기초 과정", "Spring Boot", "Java", "REST API", "Next.js", "React Native", "AI 엔지니어링"],
      stats: ["시간", "챌린지", "기수"],
    },
    {
      degree: "모의 해킹 & 사이버 보안",
      location: "캄보디아 프놈펜",
      status: "MPTC Think Cyber 장학생",
      description:
        "ThinkCyber India가 Cyberium Arena 시뮬레이터로 강의한 장학 프로그램: 사이버 기초, Linux, Python부터 네트워크 리서치와 실전 모의 해킹까지.",
      highlights: ["사이버 입문", "Linux", "Python", "네트워크 리서치", "모의 해킹", "Cyberium Arena"],
      stats: ["개월", "모듈", "수료"],
    },
    {
      degree: "CCNAv7 & 사이버 보안 과정",
      description: "CCNAv7 네트워크 과정에 이어 Junior Cybersecurity Analyst 커리어 패스를 Cisco Packet Tracer 실습과 함께 이수했습니다.",
    },
    {
      description: "Flutter와 Dart를 활용한 크로스 플랫폼 모바일 개발.",
    },
    {
      degree: "고등학교 졸업",
      description: "고등학교 과정.",
    },
  ],
  certificationNotes: {
    "/images/certificates/kshrd-coding-challenge-excellence.webp": "1위 수상 — 36시간 팀 개발",
    "/images/certificates/ant-penetration-testing.webp": "MPTC Think Cyber 장학 · Nov 2025 – Aug 2026",
    "/images/certificates/kshrd-basic-course.webp": "810시간, 전일제",
    "/images/certificates/kshrd-coding-challenge-participation.webp": "HRD Community Platform 프로젝트",
    "/images/certificates/cisco-learn-a-thon.webp": "우수 학습 성취",
    "/images/certificates/hallym-video-editing.webp": "18시간 하이브리드 과정",
  },
  showcase: [
    {
      title: "모바일 개발",
      description:
        "네이티브 같은 크로스 플랫폼 앱: 부드러운 제스처, 오프라인 대응 데이터, 세련된 UI — RHB의 뱅킹 기능부터 Flutter 앱까지.",
      points: ["React Native 기반 실서비스 뱅킹 기능", "REST API를 활용한 Flutter·Dart 앱", "재사용 가능한 컴포넌트 시스템"],
    },
    {
      title: "웹 개발",
      description:
        "빠르고 접근성 높은 풀스택 제품: Spring Boot API와 PostgreSQL 위의 Next.js 프론트엔드를 컨테이너화하여 AWS에 배포합니다.",
      points: ["App Router, SSR, 엣지 대응 Next.js", "Spring Boot REST API + PostgreSQL", "Docker, Terraform, AWS ECS"],
    },
    {
      title: "모의 해킹",
      description:
        "MPTC Think Cyber 과정에서 익힌 실전 보안: 허가된 진단, 로그 포렌식, 시스템 강화 — 발견한 문제를 해결책으로 연결합니다.",
      points: ["Nmap, Nuclei를 활용한 정찰·스캐닝", "Burp Suite와 ZAP을 활용한 웹 보안", "Wazuh, Snort, Suricata를 활용한 탐지"],
    },
  ],
};
