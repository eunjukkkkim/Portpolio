// 이력서와 포트폴리오 사이트의 단일 데이터 소스.
// 문구의 기준은 Claude Docs "김은주 이력서 2026"의 기본 이력서 탭이다.
// 사이트와 PDF(/print/[role]) 모두 이 파일에서 읽는다.

export type BlockColor = "lime" | "lilac" | "cream" | "pink" | "mint" | "coral" | "navy";

export interface StackGroup {
  category: string;
  items: string[];
}

export interface Metric {
  label: string;
  before?: string;
  after: string;
  // 수치를 누가, 어떻게 확인했는지(작은 글씨로 붙인다)
  source?: string;
}

export interface DetailSection {
  title: string;
  // 이 과정에서 부딪힌 문제. 있으면 해결 불릿 위에 한 단락으로 보여 준다
  problem?: string;
  items: string[];
}

export interface Goal {
  label: string;
  goal: string;
  approach: string[];
}

export interface TimelineStep {
  phase: string;
  title: string;
  items: string[];
}

export interface Project {
  slug: string;
  title: string;
  company: string;
  period: string;
  color: BlockColor;
  featured: boolean;
  summary: string;
  highlights: string[];
  metrics?: Metric[];
  background?: string[];
  goals?: Goal[];
  asIs?: string[];
  toBe?: string[];
  sections?: DetailSection[];
  timeline?: TimelineStep[];
  stack: StackGroup[];
}

export interface Company {
  name: string;
  role: string;
  period: string;
  // 홈 경력 타임라인에 쓰는 한 줄 설명
  brief: string;
  // PDF 회사 머리줄 아래 한 줄. 원본 이력서의 회사별 기술 스택 중 주력만
  stack: string[];
  duties: string[];
  projectSlugs: string[];
}

// 이력서의 핵심 프로젝트 한 건. detailSlug가 있으면 사이트 상세 페이지로 연결한다.
export interface CoreProject {
  key: string;
  title: string;
  company: string;
  detailSlug?: string;
  // PDF 경력 안에서 문제, 해결, 결과 칸으로 나눠 보여 준다
  problem: string;
  actions: string[];
  // 진행 순서를 화살표 단계로 그린다(원본 이력서에 있는 흐름만)
  flow?: string[];
  // 전→후 수치. before가 없으면 값만 보여 준다
  metrics?: Metric[];
  outcome?: string;
  // 직군과 관계없이 PDF 경력의 회사 블록에 늘 보여 준다(핵심 프로젝트 목록과 홈에는 넣지 않는다)
  always?: boolean;
  // 이 프로젝트와 같은 내용인 경력 업무 줄(앞부분). 같은 회사 블록에 함께 나오면 업무 목록에서 뺀다
  dutyPrefix?: string;
}

export type RoleKey = "base" | "frontend" | "product" | "fde";

export interface RoleVariant {
  key: RoleKey;
  label: string;
  projectKeys: string[];
  // 있으면 홈 소개 대신 이 문단 하나를 소개로 쓴다
  intro?: string;
  // 있으면 홈의 역량 요약(siteStrengths) 대신 쓴다
  strengths?: { title: string; items: string[] }[];
}

export const profile = {
  name: "김은주",
  nameEn: "Eunju Kim",
  role: "Frontend Engineer",
  totalCareer: "10년 11개월",
  email: "kimeunju14@naver.com",
  phone: "+82 10 4107 4416",
  // Vercel 운영 주소. 비우면 PDF 상단과 상세 링크를 표시하지 않는다.
  siteUrl: "https://portfolio-eunju.vercel.app",
  // 홈 프로필 카드 이름 아래 한 줄: 직무, 연차, 주력 스택
  headline: "프론트엔드 엔지니어",
  mainStack: "React, Next.js, TypeScript",
};

// 소개. 사이트 홈과 기본, 프론트엔드 PDF가 쓴다. 프로덕트와 FDE PDF는 RoleVariant.intro를 쓴다.
export const siteIntroduction: string[] = [
  "온프레미스 기반의 보안 솔루션 회사에서 화면과 Java API를 함께 개발하며 커리어를 시작했고, 인하우스 회사였지만 일정 기간은 고객사에 상주하며 요구사항에 맞춰 솔루션을 커스터마이징했습니다.",
  "이후에는 프론트엔드에 집중해 Vue.js로 클라우드 관리 콘솔과 사내 인프라 플랫폼, B2B SaaS를 만들었고, 학습 앱의 WebView를 Android, iOS 개발자와 함께 개발했습니다. 최근 2년 반은 세컨신드롬에서 프론트엔드 리딩을 하며 Next.js, React, TypeScript로 서비스와 백오피스, 하이브리드 앱을 맡았습니다.",
  "인하우스와 고객사 상주 경험으로 고객의 니즈와 서비스의 방향을 넓은 시선으로 바라보며, 기술적인 부분의 균형을 맞춰 갑니다. 백엔드를 직접 개발해 본 경험이 있어 API와 데이터 구조를 이해한 상태로 이야기할 수 있었고, 그만큼 백엔드 개발자와의 소통이 수월했습니다. 협의할 때는 화면에 필요한 데이터부터 정리해 맞춰 왔습니다. 서비스 개발뿐만 아니라 프론트의 개발 환경도 함께 개선하며, 팀이 더 효율적으로 일할 수 있도록 비효율적인 부분을 함께 논의하고 시험 단계를 거쳐 정착시켜 왔습니다.",
  "잘 모르는 인프라의 영역은 AI의 도움을 받아 분석하며 레거시를 개선해 왔고, 실무에서 경험하지 못한 부분이나 부족한 부분은 개인 프로젝트를 통해 채우고 있습니다. 앞으로도 발전하는 기술에 맞춰 팀과 함께 호흡을 맞추며, 오랫동안 운영할 수 있는 서비스를 만들고 싶습니다.",
];

// 검색 결과와 링크 미리보기에 쓰는 설명. 홈 소개의 첫 문장을 그대로 쓴다(소개를 고치면 같이 바뀐다).
export const lead = siteIntroduction[0].split(/(?<=다\.)\s/)[0];

// 홈 소개 아래 역량별 경험 요약. 지금 소개가 경력 흐름과 협업 방식을 다 담고 있어 비워 둔다(비어 있으면 화면과 PDF에 나오지 않는다).
export const siteStrengths: { title: string; items: string[] }[] = [];

// 순서가 PDF 경력의 회사 안 프로젝트 순서가 된다
export const coreProjects: CoreProject[] = [
  {
    key: "frontend-system",
    title: "프론트 시스템 개선",
    company: "세컨신드롬",
    detailSlug: "frontend-system",
    problem:
      "배포 라이브러리가 Next.js v13 이상을 지원하지 않아 버전업이 막혔고, 배포마다 Lambda 버전이 약 7천 개까지 쌓여 저장소 용량 초과로 배포가 실패함",
    actions: [
      "삭제를 막던 연결 함수를 예외로 빼고 나머지를 일괄 정리한 뒤, 고정 이름 규칙으로 버전이 다시 쌓이지 않게 함(저장소 99% 확보)",
      "SST, Docker와 ECS 같은 대안을 직접 테스트해 지금 팀이 유지보수할 수 있는 Vercel로 전환하고 Next.js v12 → v14.2로 버전업. 기능 개발과 병행하도록 서비스별로 나눠 순차 전환",
      "twin.macro 때문에 SWC로 바로 옮길 수 없는 문제를 Babel과 SWC Hybrid 구성으로 풀고, Bundle Analyzer로 찾은 무거운 패키지를 교체",
      "모바일 사용자 비중이 높아 모바일 첫 화면이 늦게 그려지는 문제를 줄이기 위해, prefetchQuery와 dehydrate로 서버에서 데이터를 미리 채우고 요청 병렬화와 불필요한 리렌더 차단을 적용",
      "쓰지 않는 서버와 CloudFront 같은 레거시 리소스는 AI로 기존 AWS 구성을 분석해 정리",
    ],
    metrics: [
      { label: "배포 시간", before: "평균 10분", after: "3분 이내" },
      { label: "빌드 시간", before: "64초", after: "27초" },
      { label: "공통 번들", before: "489kB", after: "339kB" },
      { label: "FCP", before: "3.4s", after: "1.6s" },
    ],
  },
  {
    key: "branch-map",
    title: "지점맵 시스템 구축 & 업무 프로세스 표준화",
    company: "세컨신드롬",
    detailSlug: "branch-map",
    problem:
      "사용자는 텍스트로 된 유닛 번호와 지점맵 이미지를 직접 대조해야 했고, 운영, 인테리어, 디자인, 개발 부서가 지점맵을 따로 관리해 신규 지점마다 제작과 검수, 화면 반영을 수작업으로 처리",
    flow: ["기능 정의", "프로토타입", "부서별 리뷰", "개선 및 반영", "순차 배포"],
    actions: [
      "부서별 업무 흐름과 요구사항을 정리해 관리 기준과 기능 범위를 정의하고, 프론트엔드 개발을 전담",
      "SVG export 규칙과 유닛 단위 데이터 매핑 구조를 설계해 이미지였던 지점맵을 데이터로 전환",
      "조회, 수정, 업로드, 생성 규칙 검증까지 하는 백오피스를 만들고, 앱에서 사용자가 위치 확인과 유닛 제어까지 이어 쓰도록 WebView와 연동",
    ],
    metrics: [
      { label: "지점맵 평균 작업 시간", before: "약 2시간", after: "30분", source: "실제 작업하는 타 팀 담당자 확인" },
      { label: "적용 지점", after: "약 100개" },
    ],
    outcome: "제작부터 화면 반영까지 전사 표준 프로세스로 전환",
  },
  {
    key: "hybrid-app",
    title: "하이브리드 앱 전환과 결제 흐름",
    company: "세컨신드롬",
    detailSlug: "hybrid-app",
    problem:
      "결제가 WebView와 Native를 오가는 사이 끊기면 사용자가 결제 도중 이탈하거나 완료 상태를 받지 못할 수 있었고, 특히 네이버페이는 보증금과 이용료를 두 번에 나눠 결제하는데 리다이렉트 결제창 때문에 앞 단계 결과를 잃을 수 있었음",
    flow: ["결제 구간 진입", "인증/결제", "결제 완료 이후"],
    actions: [
      "Bridge Interface를 설계하고 명세서를 관리하며, Native 개발자와 리뷰를 반복해 크로스 체크",
      "앱이 넘겨준 로그인 토큰을 웹이 이어받아 기존 인증 흐름을 유지하고, iOS, Android, 웹 분기는 하나의 레이어로 모음",
      "페이지가 바뀌어도 남아야 하는 결제 단계와 결과는 sessionStorage, 화면 안 진행 상태는 Zustand로 나눠 관리",
      "두 번째 결제나 서버 확인이 실패하면 보증금까지 자동으로 전체 취소해, 결제만 되고 계약은 안 된 상태가 남지 않게 함",
      "초기에는 데일리 스크럼, 개발 집중 기간에는 주 2~3회 미팅으로 우선순위를 맞추며 Android, iOS 개발자와의 협업을 주도",
    ],
    outcome: "앱 전환 뒤에도 결제와 인증 흐름이 끊기지 않았고, Web과 App 사이의 협업 기준을 명세로 남김",
  },
  {
    key: "securities-iam",
    title: "증권사 통합 계정관리 시스템 구축 (고객사 상주)",
    company: "넷앤드",
    dutyPrefix: "삼성증권 통합 계정관리 시스템 구축",
    problem: "표준 솔루션을 증권사의 사용 방식과 결재 절차에 맞춰 바꿔야 했음",
    actions: [
      "삼성증권에 상주하며 본사 담당자와 함께 고객 요구를 정리하고, 솔루션을 고객의 사용 방식에 맞게 커스터마이징",
      "사용자 맞춤형 대시보드와 위젯형 화면, 결재 프로세스 화면을 개발하고 고객사 운영 이슈에 대응",
      "계정관리와 결재 화면, Java RESTful API, 쿼리 작성과 튜닝까지 함께 담당",
    ],
  },
  {
    key: "cloudgate",
    title: "Cloudgate 운영 개선과 가입 승인 자동화",
    company: "더화이트커뮤니케이션",
    detailSlug: "cloudgate",
    always: true,
    problem:
      "사용자 화면과 관리자 화면이 한 레포지토리에 섞여 고칠 때마다 영향 범위를 가늠하기 어려웠고, 가입 승인과 반려, 상담 채널 연결은 관리자가 하나씩 처리",
    actions: [
      "사용자 화면과 관리자 화면을 화면 책임 기준으로 나누고, 다른 서비스와 섞인 코드와 쓰지 않는 코드를 정리",
      "중복 API 호출을 줄이고 Vuex와 EventBus는 꼭 필요한 곳에만 남겨 화면 사이 의존을 줄임",
      "정책상 사람이 확인해야 하는 항목과 자동화할 항목을 나눠 가입 승인과 반려, 상담 채널 흐름을 자동화",
      "백엔드 개발자와의 소통을 맡고, 프론트 작업은 팀원과 나눠 진행한 뒤 합침",
    ],
    outcome: "서비스별 변경 영향 범위를 줄이고, 관리자가 손으로 하던 가입 승인 흐름을 자동화",
  },
  {
    key: "k8s-monitoring",
    title: "쿠버네티스 모니터링 리뉴얼",
    company: "스마일게이트스토브",
    detailSlug: "k8s-monitoring",
    always: true,
    problem: "대량 메트릭 차트가 늦게 그려졌고, 메뉴가 깊어 운영자가 지금 어디에 있는지 파악하기 어려웠음",
    flow: ["직접 사용과 테스트", "개선 과제 정리", "관련 팀 피드백", "개발과 적용"],
    actions: [
      "운영자 입장에서 플랫폼을 직접 써 보며 UI/UX 개선 과제 17건을 불편한 이유와 개선 방향까지 정리해 관련 팀과 공유",
      "Chrome DevTools로 렌더링 시간을 측정하고, 대량 데이터를 반복 탐색하던 로직의 시간 복잡도를 낮추며 API 응답 구조를 함께 조정",
      "KendoGrid를 커스터마이징해 그리드 안에서 Highcharts 메트릭 추세 차트를 바로 보게 함",
      "Breadcrumb UI를 설계해 Kubernetes Monitoring에 먼저 적용하고 플랫폼 공통 탐색 패턴으로 확장",
      "기능을 확인할 때마다 반복하던 선행 작업은 Cypress E2E로 자동화",
    ],
    outcome: "대량 메트릭 차트가 늦게 그려지던 문제를 줄이고, 깊은 메뉴에서도 현재 위치를 알 수 있는 탐색 방식을 플랫폼 전반에 적용",
  },
  {
    key: "wrong-answer-note",
    title: "오답노트 WebView 개발",
    company: "이감",
    detailSlug: "wrong-answer-note",
    always: true,
    problem:
      "새로 시작한 학습 앱 WebView라 앱 연동 규격과 배포 환경이 없었고, 지문이 늦게 그려져 스크롤 위치가 어긋나며 옛한글 지문은 원문대로 표시되지 않았음",
    actions: [
      "WebView 연동 URL과 콜백 함수 규격을 정리해 Android, iOS 개발자와 연동하고, 원격 디버깅으로 실제 기기의 WebView 이슈를 확인",
      "렌더링이 끝난 뒤 스크롤 위치를 맞추고 전체 조회는 지문 기준으로 스크롤되게 조정. 옛한글 지문은 전용 폰트로 원문 그대로 표시",
      "Jenkins와 GitHub를 연동해 빌드부터 Nginx 재시작까지 자동화하고, SPA 라우팅을 Nginx 설정으로 처리",
    ],
  },
];

export const roles: RoleVariant[] = [
  {
    key: "base",
    label: "기본",
    // 홈 핵심 프로젝트 카드도 이 순서를 쓴다. PDF 경력의 세컨신드롬 순서와 같게 둔다.
    projectKeys: ["frontend-system", "branch-map", "hybrid-app"],
  },
  {
    key: "frontend",
    label: "프론트엔드",
    projectKeys: ["frontend-system", "hybrid-app", "branch-map"],
  },
  {
    key: "product",
    label: "프로덕트 엔지니어",
    projectKeys: ["branch-map", "frontend-system", "hybrid-app"],
    // 근거: 원본 이력서 문서의 프로덕트 엔지니어 탭(소개, GA와 Clarity, B2B 홈페이지 자동화, 가입 승인 자동화)
    intro:
      "문제 정의부터 현장 적용까지 끝내는 엔지니어입니다. 최근에는 네 부서가 따로 관리하던 지점맵을 업무 흐름 정리부터 시작해 약 100개 지점에 적용했습니다. 개인 프로젝트로 iOS 앱을 기획부터 출시까지 진행해 운영하고 있습니다.",
  },
  {
    key: "fde",
    label: "FDE",
    projectKeys: ["branch-map", "securities-iam", "frontend-system"],
    // 근거: 원본 이력서 문서의 FDE 탭(소개, 네이버페이 연동), 넷앤드 경력(2013.12 – 2018.03, 다국어와 고객사 이슈 대응)
    intro:
      "고객과 현업의 업무 안에서 문제를 찾아 시스템으로 바꾸는 엔지니어입니다. 보안 솔루션 회사에서는 증권사에 상주하며 고객 요구에 맞춰 솔루션을 커스터마이징했습니다. 최근에는 Next.js 기반 서비스와 백오피스를 만들며 운영 부서의 수작업을 줄이는 일을 해 왔습니다.",
  },
];

export function getRole(key: string) {
  return roles.find((r) => r.key === key);
}

// 직군별 소개. 직군 문단이 있으면 그것만 쓰고(홈 소개와 내용이 겹치지 않게), 없으면 홈 소개를 그대로 쓴다.
export function getIntroduction(role?: RoleVariant): string[] {
  if (!role?.intro) return siteIntroduction;
  return [role.intro];
}

export function getStrengths(role?: RoleVariant) {
  return role?.strengths ?? siteStrengths;
}

export function getCoreProject(key: string) {
  return coreProjects.find((p) => p.key === key);
}

// 홈 상단의 측정 막대. before와 after는 같은 단위의 숫자다.
export const measurements: {
  label: string;
  before: number;
  after: number;
  beforeText: string;
  afterText: string;
  slug: string;
}[] = [
  { label: "빌드 시간", before: 64, after: 27, beforeText: "64초", afterText: "27초", slug: "frontend-system" },
  { label: "배포 시간", before: 10, after: 3, beforeText: "평균 10분", afterText: "3분 이내", slug: "frontend-system" },
  { label: "지점맵 평균 작업 시간", before: 120, after: 30, beforeText: "약 2시간", afterText: "30분", slug: "branch-map" },
];

// 개인 프로젝트 요약. 소개 페이지 본문은 src/features/chagok에 따로 있다.
export const personalProject = {
  title: "차곡차곡",
  subtitle: "습관 기록 iOS 앱",
  summary:
    "기획부터 디자인, 개발까지 진행해 App Store에 출시했고, 8개국에서 한국어, 영어, 일본어로 운영하고 있습니다.",
  // PDF용 요약. 경력 항목과 같은 개조식 끝맺음으로 쓴다(홈은 summary의 문장형을 쓴다)
  docSummary: "기획부터 디자인, 개발까지 진행해 App Store에 출시하고, 8개국에서 한국어, 영어, 일본어로 운영 중",
  // 홈 카드에만 쓰는 핵심 설계 한 줄
  homeNote: "네트워크나 로그인 상태와 관계없이 기록이 남도록 기기 저장을 원본으로 두고, 매일 암호화 백업과 복구 테스트로 데이터를 지켰습니다.",
  stack: ["React Native", "TypeScript", "SwiftUI(Apple Watch)", "Supabase", "Storybook"],
  bullets: [
    "네트워크나 로그인 상태와 관계없이 기록이 남도록 기기 저장을 원본으로 두고, 앱, 위젯, Apple Watch가 동시에 기록해도 어긋나지 않게 반영 순서를 한곳에서 관리",
    "매일 암호화 백업과 복구 테스트, 5분 단위 서버 점검으로 기록이 사라지지 않게 운영",
    "출시 감지부터 main 병합, 버전 태그, 출시 기록까지 App Store Connect API와 GitHub Actions로 자동화하고, 심사 기간에만 켜지고 끝나면 스스로 꺼지게 해 무료 한도 안에서 운영",
    "기능이 늘어도 화면이 흐트러지지 않도록 디자인 토큰과 Storybook으로 컴포넌트를 관리",
    "몰아 쓰기와 테스트 계정이 지표를 부풀리지 않도록 사람 수 기준으로 집계하고, 개인정보 열은 DB 권한 단계에서 차단",
    "AI 협업: 설계와 결정은 직접 하고, AI가 만든 코드는 구현과 분리한 검토 에이전트와 실기기 확인을 거친 뒤 출시",
  ],
  links: {
    landing: "https://chagok.novum-lab.com",
    detail: "/projects/chagok/",
    // 배포 후 채운다. 비어 있으면 표시하지 않는다.
    storybook: "https://novum-lab-kr.github.io/chagok-storybook/?path=/docs/design-system-overview--docs",
  },
};

// 개인 프로젝트 ai-chat. 근거는 저장소 README(eunjukkkkim/ai-chat)의 구현 범위만 쓴다
export const aiChatProject = {
  title: "AI Chat",
  subtitle: "LLM 채팅 웹 서비스",
  summary:
    "OpenRouter가 보내는 SSE 스트림을 브라우저로 그대로 중계하면서 같은 스트림을 파싱해 응답을 DB에 저장하는 채팅 웹 서비스입니다.",
  docSummary: "OpenRouter의 SSE 스트림을 브라우저로 그대로 중계하면서, 같은 스트림을 파싱해 응답을 DB에 저장하는 채팅 웹 서비스 개발",
  stack: ["Next.js", "OpenRouter", "Prisma", "Neon Postgres"],
  bullets: [
    "네트워크 chunk와 SSE 이벤트의 경계가 달라도 완성된 이벤트만 꺼내는 파서를 만들어 서버와 클라이언트가 함께 사용. chunk 사이에 걸린 한글도 깨지지 않게 복원",
    "스트림이 끝나는 방식(정상 종료, 에러, 사용자 중단)에 따라 응답 상태를 한 번만 저장하고 중단해도 그때까지 받은 내용은 보존",
    "브라우저의 중단 요청을 OpenRouter 호출까지 전달해 모델 호출도 함께 정리",
    "메시지 저장은 짧은 트랜잭션으로 끝내고 수십 초 걸리는 스트리밍은 트랜잭션 밖에서 실행",
  ],
  links: {
    demo: "https://ai-chat-xi-six-54.vercel.app",
    repo: "https://github.com/eunjukkkkim/ai-chat",
  },
};

export const skills: StackGroup[] = [
  { category: "Frontend", items: ["React", "Next.js(App Router, Pages Router)", "TypeScript", "JavaScript(ES6+)", "Vue.js", "Nuxt.js"] },
  { category: "State & Data", items: ["TanStack Query", "Zustand", "Redux", "Vuex"] },
  { category: "UI & 시각화", items: ["TailwindCSS", "SCSS", "Ant Design", "Highcharts", "Recharts", "ApexCharts", "SVG"] },
  { category: "Infra & CI/CD", items: ["AWS(CloudFront, Lambda, S3, EC2)", "Vercel", "GitHub Actions", "Jenkins", "Nginx"] },
  { category: "Test & 모니터링", items: ["Cypress", "Sentry"] },
  // 실무에서 쓴 기술만 둔다(개인 프로젝트에서만 쓴 React Native, Supabase는 제외). Java, MyBatis는 초반 경력(넷앤드)에서 쓴 기술이라 뒤에 둔다
  { category: "Backend & DB", items: ["Java", "SQL(Oracle, MySQL, MariaDB)", "MyBatis", "iBATIS"] },
];

export const projects: Project[] = [
  {
    slug: "branch-map",
    title: "지점맵 시스템 구축 & 업무 프로세스 표준화",
    company: "세컨신드롬",
    period: "2023.03 ~ 2024.03",
    color: "lime",
    featured: true,
    summary:
      "부서마다 따로 관리하던 지점맵 리소스와 작업 방식을 백오피스 시스템으로 통합해 지점 개설 업무를 전사 표준 프로세스로 전환하고, 앱의 사용자 화면에서 위치 확인과 유닛 제어까지 이어지게 했습니다.",
    highlights: [
      "React, Next.js, TypeScript 기반 SVG 지점맵 관리 시스템 구축",
      "어드민 UI/UX 설계와 지점맵 조회, 수정, 리소스 업로드, 생성 규칙 검증 기능 개발",
      "앱 WebView와 연동해 지점 출입 뒤 사용 위치 확인과 유닛 제어까지 유저 플로우가 끊기지 않도록 설계",
    ],
    metrics: [
      { label: "지점맵 평균 작업 시간", before: "약 2시간", after: "30분", source: "실제 작업하는 타 팀 담당자 확인" },
      { label: "작업시간 감소율", after: "75%" },
      { label: "순차 반영 지점 수", after: "약 100개" },
    ],
    background: [
      "회사 서비스를 직접 이용해 보며 개선점을 찾으려고 시작한 프로젝트입니다. 실제로 서비스를 계약하고 내 유닛을 찾는 과정을 사용자 입장에서 따라가며 불편한 지점을 확인했습니다.",
      "이용 내역에서 유닛 번호는 텍스트로, 실제 위치는 별도의 지점맵 이미지 팝업으로 제공되어 사용자가 둘을 직접 대조해야 했습니다. 특히 모바일에서는 작은 팝업을 확대해 가며 유닛을 찾아야 했고 확대할수록 이미지가 깨졌습니다.",
      "근본 원인은 지점맵이 '이미지'라는 점이었습니다. 데이터를 입힐 수 없으니 유닛 위치를 따로 보여줄 수밖에 없고 시각적인 개선도 매번 디자이너의 수작업을 거쳐야 했습니다. 그래서 '지점맵의 데이터화 + 어디서든 활용할 수 있는 베이스 구축'을 과제로 정의했습니다.",
    ],
    goals: [
      {
        label: "단기",
        goal: "사용자가 계약한 유닛의 위치를 지점맵 위에 바로 보여주기",
        approach: [
          "테스트 지점 3곳의 지점맵을 SVG로 추출해 S3에 올리고 서비스 화면에서 불러오는 구조부터 검증",
          "유닛 단위 데이터를 지점맵 요소와 매핑해 마이페이지 이용 내역에서 내 유닛을 하이라이트",
        ],
      },
      {
        label: "장기",
        goal: "지점맵을 이미지가 아닌 전사 공통 데이터로 운영하기",
        approach: [
          "어드민 지점맵 에디터에서 수정한 내용이 사용자 화면에 바로 반영되도록 데이터 싱크 구조 구성",
          "부서별 SVG 작성 규칙과 제작, 검수, 배포 프로세스를 표준화해 신규 지점 오픈에도 같은 기준 적용",
          "Web과 App이 같은 지점맵 리소스를 쓰도록 통합하고 전 지점으로 순차 확장",
        ],
      },
    ],
    asIs: [
      "지점맵을 운영, 인테리어, 디자인, 개발 등 여러 부서가 따로 관리해 같은 리소스가 중복됨",
      "부서마다 편한 도구를 써서 리소스 구조가 통일되지 않아 관리 혼선과 반복 확인 작업 발생",
      "사용자 화면에서는 지점맵이 단순 이미지로 제공되어 유닛 위치와 관련 정보를 직관적으로 표현하기 어려움",
      "신규 지점 오픈 시 지점맵 제작, 검수, 사용자 화면 반영 과정이 표준화되지 않아 휴먼에러가 생기기 쉬움",
    ],
    toBe: [
      "부서별 업무 흐름과 요구사항을 정리해 지점맵 관리 기준과 기능 범위 정의",
      "디자인 리소스가 같은 SVG 구조로 생성되도록 export 규칙과 작성 기준 수립",
      "유닛 단위 데이터 매핑 구조를 설계해 지점맵 리소스와 운영 데이터를 연결",
      "지점맵 제작, 검수, 배포, 사용자 화면 반영까지 이어지는 운영 프로세스 표준화",
      "Web과 App 환경에서 같은 지점맵 리소스를 활용할 수 있도록 관리 구조 통합",
    ],
    sections: [
      {
        title: "부서마다 다른 기준을 하나로 맞추는 과정",
        problem:
          "운영, 인테리어, 디자인, 개발 부서가 각자 편한 도구로 지점맵을 다뤄 왔기 때문에, 기준을 하나로 바꾸려면 모든 부서가 같은 흐름을 받아들여야 했습니다.",
        items: [
          "기능 정의 → 프로토타입 → 부서별 리뷰 → 개선과 반영 → 순차 배포 순으로 진행해 부서마다 직접 써 보고 의견을 낼 수 있게 함",
          "인테리어, 고객운영, 지점운영, 개발(디자인, 백엔드, App) 부서와 함께 진행",
          "디자이너와 SVG 생성 규칙을 맞추고, 백엔드, App 개발자와 데이터 연동과 WebView 사용 흐름을 크로스 체크",
          "테스트 지점에 먼저 적용한 뒤 약 100개 지점에 순차 반영하며 예외 사항을 보완",
        ],
      },
    ],
    stack: [
      { category: "Frontend", items: ["React", "Next.js(Pages Router)", "TypeScript", "JavaScript(ES6+)"] },
      { category: "UI & Styling", items: ["SCSS", "Ant Design", "TailwindCSS"] },
      { category: "State & Data", items: ["TanStack Query", "Redux"] },
      { category: "Infrastructure", items: ["GitHub Actions", "AWS(CloudFront, Lambda, S3)", "Vercel"] },
    ],
  },
  {
    slug: "frontend-system",
    title: "프론트 시스템 개선",
    company: "세컨신드롬",
    period: "2024.07 ~ 2025.06",
    color: "lime",
    featured: true,
    summary:
      "배포가 자주 실패하고 Next.js 버전도 올릴 수 없던 배포 구조를 바로잡았습니다. 기능 개발을 멈추지 않도록 단계를 나눠 Vercel로 옮기고, 빌드와 초기 로딩 속도까지 개선했습니다.",
    highlights: [
      "프로젝트 개발과 병행할 수 있게 개선 업무를 작은 단위로 나눠 단계별로 검증하고 테스트",
      "프론트엔드 파트 업무 분배와 개선 플랜 수립, 팀 내 업무 진행 주도",
      "개선 이후 생기는 이슈를 트래킹하고 성능을 계속 모니터링",
    ],
    metrics: [
      { label: "배포 시간 (기존 AWS 평균 대비)", before: "평균 10분", after: "3분 이내" },
      { label: "빌드 시간", before: "64.3초", after: "26.9초" },
      { label: "공통 번들 (First Load JS)", before: "489kB", after: "339kB" },
      { label: "Lambda 저장소 확보", after: "99%" },
      { label: "FCP (모바일)", before: "3.4s", after: "1.6s" },
      { label: "TBT (모바일)", before: "1530ms", after: "630ms" },
    ],
    background: [
      "서비스 프론트는 Next.js v12와 서버리스 배포 라이브러리(S3 + CloudFront + Lambda) 조합으로 배포되고 있었습니다. 배포할 때마다 Lambda 버전이 새로 쌓이면서 저장소 용량이 초과되어 배포가 실패하는 일이 생겼고 평균 10분, 길게는 13분까지 걸리는 배포 시간도 부담이었습니다.",
      "더 근본적으로는 배포 라이브러리가 2023년 3월 이후 업데이트가 중단되어 Next.js v13 이상을 지원하지 않았습니다. 배포 구조를 바꾸지 않으면 버전업도, 상위 버전의 최적화 기능도 쓸 수 없는 상태였습니다.",
      "그래서 당장의 배포 실패를 먼저 막고(단기), 버전업이 가능한 배포 구조로 전환한 뒤(구조), 빌드, 번들, 런타임 성능을 순서대로 개선하는(최적화) 3단계로 나누어 진행했습니다.",
    ],
    asIs: [
      "배포마다 새로 생성된 Lambda 버전이 약 7천 개까지 누적돼 저장소 용량 초과로 배포 실패",
      "배포 라이브러리가 Next.js v13 이상을 지원하지 않아 버전업 불가 (Next.js v12, Node v16)",
      "배포 설정 파일에 환경변수가 하드코딩되어 있고 캐시 무효화, Git 태깅은 수동 처리",
      "사용하지 않는 개발/스테이징 서버와 CloudFront 리소스가 정리되지 않은 채 남아 있음",
    ],
    toBe: [
      "배포 객체 이름 규칙을 지정해 Lambda가 새로 쌓이지 않는 구조로 전환하고 누적분은 스크립트로 일괄 정리",
      "Vercel로 배포를 전환해 배포 라이브러리 제약을 없애고 Node v20, Next.js v14, TypeScript v5로 버전업",
      "환경별 환경변수 분리, 캐시 무효화, 태깅 자동화, 배포 워크플로 형식 통일",
      "미사용 서버와 CloudFront 비활성화, 연결된 S3와 Route53 점검",
    ],
    sections: [
      {
        title: "배포할 때마다 Lambda가 쌓여 배포가 실패하던 문제",
        problem:
          "배포할 때마다 Lambda 버전이 새로 만들어져 약 7천 개까지 쌓였고, 저장소 용량을 넘기면서 배포가 실패했습니다. 오래된 버전을 한꺼번에 지우려 해도 일부는 지워지지 않았습니다.",
        items: [
          "삭제를 막는 원인이 다른 리소스와 연결된 함수라는 것을 찾아, 연결된 함수는 예외 목록으로 빼고 나머지를 정리하는 방식으로 바꿈",
          "삭제 스크립트를 테스트한 뒤 2024년 이전, 구버전 런타임 함수부터 지워 용량 81%를, 이어서 나머지를 정리해 99%를 확보",
          "환경, 프로젝트 단위 고정 이름 규칙을 배포 객체에 적용해 새 버전이 다시 쌓이지 않게 함 (레포 7개, production 9개, staging 8개 함수)",
        ],
      },
      {
        title: "느리고 손이 많이 가던 배포 과정",
        problem:
          "배포에 평균 10분이 걸렸고, CloudFront 캐시 무효화와 Git 태깅은 손으로 처리했습니다. 쓰지 않는 개발, 스테이징 리소스도 정리되지 않은 채 남아 있었습니다.",
        items: [
          "패키지 매니저를 yarn으로 통일하고 install 캐시를 적용해 변경이 없으면 설치 결과를 재사용 (캐시 상태 배포 10분대 → 7분 후반)",
          "캐시 무효화를 스크립트로 바꾸고, staging에서 검증한 뒤 production에만 Git 태그가 붙도록 자동화",
          "워크플로 형식을 통일해 메인 서비스에서 먼저 검증하고, 배포가 잦고 효과가 큰 레포부터 순차 적용",
          "쓰지 않는 개발 서버 4개와 스테이징 CloudFront를 끄고 연결된 S3, Route53 레코드까지 확인",
        ],
      },
      {
        title: "Next.js 버전을 올릴 수 없던 배포 구조",
        problem:
          "배포 라이브러리가 Next.js v13 이상을 지원하지 않아, 배포 구조를 바꾸지 않으면 버전업을 할 수 없었습니다. 운영 중인 서비스를 멈추지 않고 구조를 바꿔야 했습니다.",
        items: [
          "SST, Docker + ECR + ECS, Self-hosted Runner를 직접 테스트해 비교하고, 지금 팀 규모와 운영 리소스로 유지보수할 수 있는 Vercel을 선택",
          "Node v16 → v20, Next.js v12 → v14.2, TypeScript 4.4 → 5, TailwindCSS 3.0 → 3.4로 버전업",
          "서비스별로 하나씩 옮겨 운영 중인 서비스에 영향 없이 배포 구조를 교체",
        ],
      },
      {
        title: "빌드가 느리고 번들이 무거운 문제",
        problem:
          "Babel은 500kB를 넘는 파일을 최적화 없이 변환만 하는데, 대부분의 페이지가 이 크기를 넘어 빌드가 느렸습니다. SWC로 바꾸려 했지만 스타일에 쓰던 twin.macro는 SWC가 지원하지 않는 플러그인에 의존하고 있었습니다.",
        items: [
          "twin.macro가 필요한 부분만 Babel로 처리하고 나머지는 SWC로 컴파일하는 Hybrid 구성을 만들어, 스타일 빌드를 지키면서 빌드 속도를 확보",
          "Bundle Analyzer로 무거운 패키지를 찾아 lottie → lottie-light, moment → dayjs로 바꾸고 쓰지 않는 패키지 제거",
          "modal, footer처럼 늦게 떠도 되는 컴포넌트는 Dynamic Import로 분리",
          "결과: _app 청크 395kB → 243kB, 대부분 페이지의 First Load JS 470~500kB → 320~380kB",
        ],
      },
      {
        title: "모바일에서 첫 화면이 늦게 뜨는 문제",
        problem:
          "GA를 보니 모바일 사용자 비중이 높았는데, 모바일에서는 첫 화면이 그려지기까지 3.4초가 걸렸습니다.",
        items: [
          "실제 사용 환경에 맞춰 Lighthouse 모바일 지표를 개선 기준으로 삼음",
          "TanStack Query의 prefetchQuery와 dehydrate로 서버에서 데이터를 미리 채우고, 순서가 필요 없는 요청은 Promise.all로 병렬 처리",
          "Chrome DevTools Coverage로 쓰지 않는 CSS와 리소스를 걷어 내고, 컴포넌트를 나눠 불필요한 리렌더를 막음",
          "결과: FCP 3.4s → 1.6s, TBT 1530ms → 630ms",
        ],
      },
      {
        title: "구버전 코드를 걷어 낸 뒤 드러난 사용처",
        problem:
          "이전 버전(2.0) 코드를 제거한 뒤에도, 아직 그 코드를 쓰던 곳이 배포 후에야 드러났습니다.",
        items: [
          "사용처를 먼저 파악해 프론트 레거시 코드를 제거",
          "배포 후 Sentry 에러로 드러난 사용처를 추적해 Native App, 백엔드와 함께 핫픽스",
        ],
      },
    ],
    timeline: [
      { phase: "2024.07", title: "현황 분석", items: ["배포 실패 원인과 버전업 제약 파악", "개선 과제를 단기, 구조, 최적화로 분리"] },
      {
        phase: "2024.08",
        title: "배포 안정화",
        items: ["Lambda 버전 정리와 이름 규칙 적용", "install 캐시, 배포 자동화 스크립트 적용"],
      },
      {
        phase: "2024.09",
        title: "버전업, Vercel 전환",
        items: ["배포 대안 테스트 및 Vercel 채택", "Node, Next.js 버전업과 빌드 최적화"],
      },
      {
        phase: "~2025.06",
        title: "성능 개선, 안정화",
        items: ["모바일 첫 화면 속도 개선", "레거시 제거, Sentry 기반 이슈 트래킹과 모니터링"],
      },
    ],
    stack: [
      { category: "Frontend", items: ["React", "Next.js(Pages Router)", "TypeScript", "JavaScript(ES6+)"] },
      { category: "UI & Styling", items: ["SCSS", "TailwindCSS", "Ant Design"] },
      { category: "State & Data", items: ["TanStack Query", "Redux"] },
      { category: "Build", items: ["SWC", "Bundle Analyzer"] },
      { category: "Infrastructure", items: ["GitHub Actions", "AWS(CloudFront, Lambda, S3, Route53)", "Vercel"] },
      { category: "Monitoring", items: ["Sentry", "Lighthouse"] },
    ],
  },
  {
    slug: "hybrid-app",
    title: "하이브리드 앱 전환과 결제 흐름",
    company: "세컨신드롬",
    period: "2023.12 ~ 2024.05",
    color: "lilac",
    featured: true,
    summary:
      "O2O 서비스 '미니창고 다락'을 WebView 앱으로 전환하면서, 결제와 인증이 Web과 Native를 오가는 사이에 끊기지 않게 하는 데 집중했습니다. 양쪽 개발자가 하나의 Bridge 명세를 기준으로 일하도록 협업을 이끌었습니다.",
    background: [
      "WebView 기반 앱 전환에서 가장 큰 위험 구간은 결제였습니다. 결제는 '결제 구간 진입 → 인증/결제 → 결제 완료 이후 구간'으로 이어집니다. 이 흐름이 WebView와 Native를 오가는 사이 컨텍스트가 끊기면 사용자가 결제 도중 이탈하거나 완료 상태를 받지 못할 수 있었습니다.",
      "Web과 App은 요구사항과 제약 조건도 서로 달랐습니다. 그래서 기능 개발에 앞서 양쪽이 같은 흐름을 이해하고 하나의 인터페이스 명세를 기준으로 일하게 하는 것을 과제로 삼았습니다.",
    ],
    highlights: [
      "Native(Android, iOS) 개발자와의 협업 주도, 프로젝트 일정 관리",
      "Web과 App의 개발 우선순위 정립, 이슈 관리",
      "Bridge Interface 설계, 개발, 연동과 명세서 관리",
      "iOS, Android, Web 분기를 하나의 함수로 다루는 플랫폼 추상화 레이어 구현",
      "네이버페이 2단계 결제의 단계별 상태 추적과 실패 시 자동 취소로 결제 흐름 안정화",
    ],
    sections: [
      {
        title: "Web과 Native가 서로 다른 방식으로 신호를 주고받는 문제",
        problem:
          "Native에서 웹으로, 웹에서 iOS와 Android로 신호를 보내는 방식이 플랫폼마다 달랐습니다. 로그인이나 로딩처럼 양쪽 상태가 맞아야 하는 순간에 기준이 없으면 화면과 앱이 서로 다른 상태를 보게 됩니다.",
        items: [
          "window 객체를 매개로 방향별 3개 채널(Native → Web, Web → iOS, Web → Android)을 두고, iOS와 Android는 호출 방식만 다르고 제공 기능은 같게 맞춤",
          "웹 렌더링이 끝나면 앱에 신호를 보내 로딩 시점을 맞춤",
          "앱 로그인 시에는 앱이 넘겨준 토큰을 쿠키에 저장해 기존 웹 인증 흐름을 그대로 쓰게 함",
        ],
      },
      {
        title: "화면 코드마다 플랫폼 분기가 퍼지는 문제",
        problem:
          "같은 화면 이동이라도 앱에서는 네이티브를, 웹에서는 Next.js router를 불러야 했습니다. 분기를 화면마다 두면 규칙이 바뀔 때 고칠 곳이 흩어집니다.",
        items: [
          "User-Agent로 iOS, Android, Web을 판별(SSR 포함)하고, 플랫폼별 분기를 하나의 인터페이스 뒤에 두어 호출하는 쪽은 플랫폼을 신경 쓰지 않게 함",
          "앱 링크와 웹 경로를 하나의 상수로 매핑해 이동 경로를 한곳에서 관리",
          "툴바 제어처럼 앱에만 있는 기능은 웹에서 동작하지 않게 두고, 네이티브 팝업은 웹에서 외부 링크로 대체",
        ],
      },
      {
        title: "결제 도중 페이지가 바뀌며 결제 상태를 잃는 문제",
        problem:
          "네이버페이는 빌링키 등록과 실결제를 나눠야 해서 보증금과 정기 이용료를 두 번에 걸쳐 결제해야 했습니다. 그런데 모바일 결제창은 리다이렉트 방식이라 페이지가 완전히 바뀌어 이전 단계 결과를 알 수 없었고, 두 번째 결제가 실패하면 돈은 빠져나갔는데 계약은 안 된 상태가 남을 수 있었습니다.",
        items: [
          "Iamport(PortOne)로 KCP 카드결제와 네이버페이 일반, 정기결제를 연동 (창고 계약, 사전예약, 픽업 서비스)",
          "단계별 결제 상태(request / paid)를 sessionStorage에 남겨 페이지가 바뀌어도 어디까지 진행됐는지 추적",
          "페이지가 바뀌면 사라져도 되는 한 화면 안의 진행 상태는 Zustand에 두어, 남아야 하는 상태와 구분해 관리",
          "2단계 결제나 서버 확인이 실패하거나 10분 안에 결제하지 않으면 보증금까지 자동으로 전체 취소",
          "금액 미리보기, 결제창 호출, 서버 검증, 확정, 취소를 단계별 훅으로 나눠 각 페이지는 맡은 단계만 처리",
          "금액은 프론트에서 계산하지 않고 서버가 발급한 주문번호와 금액을 그대로 쓰며, 검증은 웹훅과 백엔드에서 처리",
        ],
      },
    ],
    stack: [
      { category: "Frontend", items: ["React", "Next.js(Pages Router)", "TypeScript", "JavaScript(ES6+)", "TailwindCSS"] },
      { category: "State & Data", items: ["TanStack Query", "Redux", "Zustand"] },
      { category: "WebView", items: ["Native ↔ Web Bridge (iOS, Android)"] },
      { category: "Payment", items: ["Iamport(PortOne)", "KCP", "네이버페이"] },
      { category: "Infrastructure", items: ["GitHub Actions", "AWS(CloudFront, Lambda, S3)", "Vercel"] },
    ],
  },
  {
    slug: "library-dashboard",
    title: "경기도서관 관리자 대시보드 개발",
    company: "에스아이오티인포텍",
    period: "2025.10 ~ 2026.01",
    color: "mint",
    featured: true,
    summary:
      "여러 차트와 층 지도가 한 화면에 동시에 그려지는 도서관 관리자 대시보드에서, 화면이 늦게 뜨지 않고 PDF 리포트도 화면과 똑같이 나오도록 구조를 잡았습니다.",
    highlights: [
      "React, Next.js App Router, TypeScript 기반 방문자 현황 모니터링 대시보드 개발",
      "FSD(Feature-Sliced Design) 아키텍처를 도입해 도메인 단위로 모듈을 분리하고 유지보수성 확보",
      "층별, 구역별 혼잡도를 시각화하는 SVG 도서관 맵 컴포넌트 개발",
      "ApexCharts, Recharts, Sankey 차트로 방문자 통계 대시보드 개발",
      "월간 리포트 화면과 PDF 다운로드, 외부 공유용 리포트 페이지 개발",
    ],
    background: [
      "도서관 운영자는 지금 어느 층과 구역에 사람이 몰려 있는지 실시간으로 확인하고, 기간별 방문 패턴을 월간 리포트로 정리해 공유해야 했습니다.",
      "어려운 점은 한 화면에 층별 SVG 지도와 방문 동선 Sankey, 시간대, 요일, 구역별 차트가 동시에 그려진다는 것이었습니다. 차트 라이브러리가 SVG DOM을 직접 다루기 때문에 렌더링 타이밍과 비용을 따로 관리해야 했고, 같은 차트를 PDF로 내보낼 때도 화면과 똑같이 나와야 했습니다.",
    ],
    sections: [
      {
        title: "다섯 화면이 같은 데이터를 다르게 보여 주는 구조",
        problem:
          "요약, 통계, 상세, 리포트, 설정 화면이 같은 방문 데이터를 각자 다른 방식으로 보여 줬습니다. 나누는 기준이 없으면 API 호출과 상태가 화면마다 흩어지고, 상태 하나가 바뀔 때 관계없는 화면까지 다시 그려질 수 있었습니다.",
        items: [
          "FSD로 app → widgets → features → entities → shared 의존 방향을 정하고, 도메인 API와 타입은 entities에, 기능별 UI와 상태는 features에 모음",
          "Zustand 스토어에 필드 단위 selector를 두어 컴포넌트가 필요한 상태만 구독하게 해 불필요한 리렌더를 막음",
        ],
      },
      {
        title: "무거운 차트가 한 화면에 동시에 그려지는 문제",
        problem:
          "브라우저 DOM에 의존하는 차트 라이브러리를 서버에서 그릴 수 없었고, 용량이 큰 Sankey 모듈과 데이터 가공이 한꺼번에 몰리면 첫 화면이 무거워질 수 있었습니다. 조회 조건을 빠르게 바꾸면 이전 요청의 응답이 늦게 도착해 화면을 덮어쓸 위험도 있었습니다.",
        items: [
          "차트 라이브러리는 클라이언트에서만 불러오고, Sankey 모듈은 Promise로 캐싱해 한 번만 로드",
          "Sankey 데이터 가공은 브라우저가 쉬는 시간(requestIdleCallback)에 처리하고, 조건이 바뀌면 AbortController로 이전 요청을 취소해 최신 결과만 반영",
          "데이터가 실제로 바뀐 경우에만 다시 그리도록 변환 결과를 메모하고, 빈 데이터 처리는 공통 차트 래퍼 한곳에 모음",
        ],
      },
      {
        title: "PDF가 화면과 다르게 나오는 문제",
        problem:
          "리포트를 PDF로 바꾸면 층 지도 이미지가 빠지거나, 차트가 그려지는 도중의 상태가 캡처될 수 있었습니다. 보조선 길이도 라이브러리가 축 계산을 끝낸 뒤에야 정확히 맞출 수 있었습니다.",
        items: [
          "리포트용 차트는 애니메이션과 이벤트를 끄고, 렌더가 끝난 뒤 라이브러리가 계산한 y축 최대값을 읽어 보조선 길이를 맞춤",
          "변환 전에 층 지도 SVG의 이미지를 inline으로 넣어 4배 해상도로 바꾸고, 한 프레임을 기다린 뒤 차트를 고해상도 이미지로 바꿔 캡처",
          "연, 월만으로 3개월 리포트를 여는 외부 공유용 페이지를 따로 두어 리포트를 밖에서도 볼 수 있게 함",
        ],
      },
      {
        title: "하나의 지도를 대시보드와 리포트에서 다르게 써야 하는 문제",
        problem: "대시보드에서는 구역을 하나씩 눌러 통계를 보고, 리포트에서는 여러 구역을 한 번에 색으로 비교해야 했습니다.",
        items: [
          "B1~5F 구역 도형을 상수로 관리하고 층 이미지 위에 구역과 라벨을 겹쳐 그리는 지도 컴포넌트 하나를 만들고, 모드에 따라 선택형과 비교형으로 나눠 씀",
        ],
      },
      {
        title: "혼잡도 기준이 바뀌면 화면 전체가 따라 바뀌어야 하는 문제",
        problem: "운영자가 혼잡도 등급 기준을 직접 바꿀 수 있어야 했는데, 인접 등급의 경계가 어긋나거나 바꾼 기준이 화면에 늦게 반영되면 안 됐습니다.",
        items: [
          "등급별 최소, 최대값을 서로 연동해 검증하고, 저장하면 등급 캐시를 무효화해 대시보드 전체 색상이 바로 새 기준을 따르게 함",
        ],
      },
    ],
    stack: [
      { category: "Frontend", items: ["React", "Next.js(App Router)", "TypeScript"] },
      { category: "Architecture", items: ["FSD(Feature-Sliced Design)"] },
      { category: "State & Data", items: ["Zustand", "TanStack Query"] },
      { category: "Visualization", items: ["SVG", "ApexCharts", "Recharts", "Sankey"] },
      { category: "UI & Styling", items: ["Ant Design", "SCSS"] },
      { category: "Report", items: ["html2pdf.js"] },
    ],
  },
  {
    slug: "backoffice",
    title: "백오피스 개발",
    company: "세컨신드롬",
    period: "2023.06 ~ 2025.08",
    color: "cream",
    featured: false,
    summary:
      "권한 코드만 50여 개인 어드민에서 권한이 있는데도 들어가지 못하는 일이 생기지 않도록, 권한과 접근 URL, 메뉴가 하나의 기준에서 나오게 정리했습니다.",
    background: [
      "어드민은 지점, 가격, 회원, 계약, IoT, 홈페이지, 운송, 크라우드, 정산, 외부 관리자까지 운영 영역이 넓어, 권한 코드만 50여 개에 달했습니다. 내부 관리자와 외부 파트너 관리자가 같은 시스템을 쓰는 구조이기도 했습니다.",
      "권한 코드, 접근 가능한 URL, 메뉴 노출 여부가 서로 맞물려 있어 하나라도 어긋나면 '권한은 있는데 페이지에 들어가지 못하거나, 들어가도 메뉴에 보이지 않는' 상황이 생길 수 있었습니다. 그래서 세 가지를 하나의 기준에서 파생되도록 정리하고 각 레이어가 맡는 역할을 분리했습니다.",
    ],
    highlights: [
      "지점과 유닛 운영 관리, IoT 디바이스 제어, 권한 기반 접근 제어 등 내부 운영 시스템 개발",
      "Ant Design으로 공통 UI 컴포넌트를 개발하고 운영 화면 구조 표준화",
      "권한 관리 로직을 정리해 접근 제어 정책의 일관성 개선",
    ],
    sections: [
      {
        title: "권한, URL, 메뉴가 서로 어긋나는 문제",
        problem:
          "권한 코드, 접근 URL, 메뉴 노출이 맞물려 있어 하나만 어긋나도 메뉴는 보이는데 들어갈 수 없거나, 들어갈 수는 있는데 메뉴에 보이지 않았습니다.",
        items: [
          "권한 API의 계층형 응답을 펼쳐 권한 코드 배열로 바꾸고, 권한 코드별 접근 URL을 매핑 상수 하나로 관리해 접근 가능한 URL과 LNB 메뉴가 같은 기준에서 나오게 함",
          "로그인 직후 허용된 첫 번째 URL로 바로 들어가 권한에 맞지 않는 화면을 거치지 않게 함",
          "내부 관리자와 외부 파트너 관리자는 로그인 경로만 다르고 같은 권한 흐름을 타게 하고, 외부 전용 권한 코드로 범위를 구분",
        ],
      },
      {
        title: "어느 단계에서 막아야 하는지 기준이 없던 문제",
        problem:
          "페이지 진입, API 호출, 화면 안의 버튼까지 권한을 확인할 지점이 여러 곳이었습니다. 각 단계가 무엇을 막는지 정하지 않으면 같은 검사가 겹치거나 빈틈이 생깁니다.",
        items: [
          "middleware는 매 요청마다 권한을 확인해 쿠키를 갱신하고, 허용되지 않은 URL을 403으로 보내는 라우팅 게이트로 둠",
          "middleware를 통과해도 API가 401/403을 돌려주면 Axios 인터셉터가 로그인, 권한 없음 화면으로 보냄",
          "같은 URL 안의 탭, 버튼 권한은 컴포넌트에서 권한 코드로 조건부 렌더링",
          "권한이 있는데도 클라이언트 라우팅 요청(/_next/data/...json)이 403으로 막히는 문제를 찾아, 요청 경로를 원래 URL로 정규화해 해결",
        ],
      },
      {
        title: "새 화면을 추가할 때마다 연동이 빠지는 문제",
        problem:
          "새 화면 하나를 붙이려면 URL, 권한 코드, 메뉴, 라우트 메타, 백엔드 권한까지 다섯 군데를 맞춰야 했고, 하나라도 빠지면 403이나 메뉴 미노출로 이어졌습니다.",
        items: [
          "URL 상수 → 권한 코드 매핑 → LNB 메뉴 → 라우트 메타(타이틀, Breadcrumb) → 백엔드 권한 코드 순으로 연동 단계를 정리",
          "단계별로 빠졌을 때 나타나는 증상(무조건 403, 메뉴 미노출, Breadcrumb 미표시)까지 함께 정리해 누구나 같은 기준으로 확인할 수 있게 함",
        ],
      },
    ],
    stack: [
      { category: "Frontend", items: ["React", "Next.js(Pages Router)", "TypeScript", "JavaScript(ES6+)"] },
      { category: "Access Control", items: ["Next.js Middleware", "Axios Interceptor", "Cookie 기반 세션"] },
      { category: "UI & Styling", items: ["TailwindCSS", "Ant Design"] },
      { category: "State & Data", items: ["TanStack Query", "Redux"] },
      { category: "Infrastructure", items: ["GitHub Actions", "AWS(CloudFront, Lambda, S3)", "Vercel"] },
    ],
  },
  {
    slug: "cloudgate",
    title: "Cloudgate 운영 개선과 가입 승인 자동화",
    company: "더화이트커뮤니케이션",
    period: "2022.04 ~ 2022.12",
    color: "pink",
    featured: false,
    summary:
      "사용자 화면과 관리자 화면이 한 레포에 섞여 고칠 때마다 영향 범위를 가늠하기 어렵던 B2B 상담 솔루션을 나누고, 관리자가 손으로 하던 가입 승인을 자동화했습니다. 프론트엔드 리딩을 맡아 팀의 협업 규칙도 세웠습니다.",
    background: [
      "Cloudgate는 회사의 다른 서비스와 코드가 섞여 있었고, 사용자 화면과 관리자 화면이 한 레포지토리에 함께 있어 한 곳을 고치면 영향 범위를 가늠하기 어려웠습니다.",
      "회원가입 뒤에는 관리자가 가입을 직접 확인해 승인하거나 반려했고, 그 뒤에 이어지는 상담 채널 흐름도 사람이 챙겨야 했습니다.",
    ],
    highlights: [
      "한 레포지토리에 섞여 있던 사용자 화면과 관리자 화면을 화면 책임 기준으로 분리",
      "화면별 중복 분기 로직과 불필요한 코드를 정리해 서비스별 변경 영향 범위 축소",
      "중복 API 호출과 Vuex, EventBus로 이어지는 상태 관리 흐름을 점검해 화면 간 의존성 완화",
      "운영 이슈에 대응하며 확인한 레거시 코드도 정리해 유지보수성 개선",
    ],
    sections: [
      {
        title: "관리자가 손으로 챙기던 가입 승인",
        problem:
          "가입 승인과 반려, 그 뒤의 상담 채널 연결을 관리자가 하나씩 처리하고 있었습니다.",
        items: [
          "정책상 사람이 확인해야 하는 항목과 자동화할 항목을 하나씩 나눠 확인하며 가입 승인과 반려, 상담 채널 흐름을 자동화",
          "백엔드 개발자와의 소통을 앞에서 맡고, 프론트 작업은 팀원과 나눠 진행한 뒤 합침",
        ],
      },
      {
        title: "고칠 때마다 영향 범위를 알기 어려운 코드",
        problem:
          "다른 서비스와 코드가 섞여 있었고, 같은 API를 여러 번 부르거나 Vuex와 EventBus로 상태가 여기저기 오가면서 화면끼리 서로 묶여 있었습니다.",
        items: [
          "사용자 화면과 관리자 화면을 화면 책임 기준으로 나누고, 다른 서비스와 섞인 코드와 쓰지 않는 코드를 걷어 냄",
          "중복 API 호출을 줄이고 Vuex와 EventBus는 꼭 필요한 곳에만 남겨 화면 사이 의존을 줄임",
          "ES6 문법으로 바꿔 코드 가독성을 높임",
        ],
      },
      {
        title: "팀 공통 기준이 없던 개발 방식",
        problem:
          "브랜치 운영, 코드 스타일, 배포 방식에 팀이 함께 따르는 기준이 없었습니다.",
        items: [
          "GitFlow를 시험 단계를 거쳐 팀에 맞는 방식으로 도입",
          "ESLint, Prettier를 도입하고 Vue.js, Vuex, JavaScript 코딩 컨벤션을 작성해 공유",
          "GitHub Actions로 배포를 자동화",
        ],
      },
    ],
    stack: [
      { category: "Frontend", items: ["Vue.js", "Vuex", "JavaScript(ES6+)"] },
      { category: "Infrastructure", items: ["GitHub Actions", "AWS EC2"] },
    ],
  },
  {
    slug: "k8s-monitoring",
    title: "쿠버네티스 모니터링 리뉴얼",
    company: "스마일게이트스토브",
    period: "2021.08 ~ 2021.10",
    color: "coral",
    featured: false,
    summary:
      "사내 인프라 플랫폼을 운영자 입장에서 직접 써 보며 불편한 점 17건을 정리하고, 관련 팀과 의견을 맞춰 Kubernetes Monitoring 화면과 공통 탐색 패턴으로 개선했습니다.",
    background: [
      "입사 직후, 사내 인프라 자동화 플랫폼을 운영자 입장에서 직접 사용하고 테스트하며 불편한 지점을 기록했습니다. 목록 검색과 정렬, 모니터링 차트, 메뉴와 화면 흐름, 팝업, 버튼, 로딩 같은 공통 컴포넌트까지 살펴 UI/UX 개선 과제 17건을 정리했습니다.",
      "각 항목에는 '왜 불편한가'와 함께 개선 방향을 붙였습니다. 예를 들어 1depth 메뉴가 화면 이동과 접기/펼치기를 동시에 수행하는 문제는 '카테고리는 접기/펼치기만, 화면 이동은 2depth에서'로 액션을 분리하는 식입니다.",
      "정리한 내용은 관련 팀과 공유해 피드백을 받았고 수용한 의견을 반영하며 개발했습니다. 이 과정에서 Kubernetes Monitoring 리뉴얼과 Breadcrumb 공통 탐색 패턴을 만들었습니다.",
    ],
    highlights: [
      "Vue.js, Nuxt.js 기반 Kubernetes Monitoring UI 리뉴얼",
      "KendoGrid를 커스터마이징해 그리드 안에 Highcharts로 메트릭 트렌드 차트 구현",
      "대량의 모니터링 데이터를 빠르게 탐색할 수 있도록 데이터 시각화 방식과 화면 흐름 개선",
      "깊은 메뉴 구조에서도 현재 위치를 쉽게 파악하도록 Breadcrumb UI를 설계하고 개발. Kubernetes Monitoring 메뉴에 1차 적용한 뒤 플랫폼 전반의 공통 탐색 패턴으로 확장",
      "운영자가 상세 화면으로 이동하고 데이터를 비교하는 흐름을 고려해 화면 구조 개선",
    ],
    sections: [
      {
        title: "대량 메트릭 차트가 늦게 그려지는 문제",
        problem:
          "쌓인 모니터링 데이터를 불러와 차트로 그리는 데 시간이 오래 걸렸습니다.",
        items: [
          "Chrome DevTools로 렌더링 시간을 측정해 원인을 찾음",
          "대량 데이터를 반복 탐색하던 프론트 로직의 시간 복잡도를 낮추고, API 개발자와 협의해 응답 구조를 일부 바꿈",
          "KendoGrid를 커스터마이징해 그리드 안에서 메트릭 추세 차트(Highcharts)를 바로 볼 수 있게 함",
        ],
      },
      {
        title: "깊은 메뉴에서 현재 위치를 잃는 문제",
        problem:
          "메뉴 구조가 깊어 운영자가 지금 어디에 있는지, 상세 화면에서 어디로 돌아가야 하는지 파악하기 어려웠습니다.",
        items: [
          "Breadcrumb UI를 설계해 Kubernetes Monitoring 메뉴에 먼저 적용하고, 플랫폼 전반의 공통 탐색 패턴으로 확장",
          "운영자가 상세 화면으로 이동하고 데이터를 비교하는 흐름에 맞춰 화면 구조를 바꿈",
          "다른 팀의 피드백을 받아 플랫폼을 고쳐 나가고 사용자 매뉴얼을 작성해 배포",
        ],
      },
      {
        title: "기능을 확인할 때마다 반복하던 선행 작업",
        problem:
          "특정 기능을 실행하려면 매번 같은 선행 작업을 손으로 거쳐야 했습니다.",
        items: [
          "선행 작업을 Cypress E2E 테스트로 자동화해 개발하려는 기능에 바로 집중할 수 있게 함",
        ],
      },
    ],
    stack: [
      { category: "Frontend", items: ["Vue.js", "Nuxt.js", "Vuex", "Vue-i18n", "JavaScript(ES6+)"] },
      { category: "UI & Visualization", items: ["KendoGrid", "Highcharts"] },
      { category: "Testing & CI/CD", items: ["Cypress", "GitLab"] },
    ],
  },
  {
    slug: "wrong-answer-note",
    title: "오답노트 WebView 개발",
    company: "이감",
    period: "2020.06 ~ 2021.01",
    color: "cream",
    featured: false,
    summary:
      "학생용 학습 앱 '오답노트'의 WebView를 처음부터 맡아, 지문과 문항이 앱 안에서도 읽기 편하게 보이도록 다듬고 배포 환경까지 만들었습니다.",
    highlights: [
      "Vue.js 기반 학생용 앱 '오답노트' WebView 화면 개발",
      "Android, iOS Client Interface 연동과 플랫폼별 동작 차이 대응",
      "프로젝트 초기 셋업부터 Jenkins, Nginx 기반 배포 환경 구축까지 담당",
    ],
    sections: [
      {
        title: "앱 안에서 지문을 읽는 흐름이 어긋나는 문제",
        problem:
          "지문이 늦게 그려지면서 스크롤 위치가 어긋났고, 전체 조회 때는 지문이 아닌 첫 문항 기준으로 스크롤돼 문제를 읽는 순서와 맞지 않았습니다. 옛한글이 들어간 지문은 일반 폰트로 원문 그대로 보여 줄 수 없었습니다.",
        items: [
          "렌더링이 끝난 뒤 스크롤 위치를 맞추고, 전체 조회는 지문 기준으로 스크롤되게 조정",
          "smoothscroll-polyfill로 앱 WebView에서도 스크롤 이동이 자연스럽게 동작하게 함",
          "옛한글 지문은 전용 폰트로 원문 그대로 표시하고, 지문 이미지는 화면 폭에 맞추며 지문, 문항, 선지 여백 기준을 통일",
          "네비게이션 터치 영역을 넓혀 모바일에서 문항 이동을 쉽게 함",
        ],
      },
      {
        title: "앱과 웹의 연동 규격이 없던 문제",
        problem:
          "Android, iOS 앱이 WebView를 여는 방식과 콜백 규격이 정해져 있지 않았고, 실제 기기에서만 생기는 WebView 문제는 PC에서 확인하기 어려웠습니다.",
        items: [
          "WebView 연동 URL과 콜백 함수 규격을 정리해 Android, iOS 개발자에게 전달",
          "쿼리 파라미터로 특정 지문에 바로 이동하는 기능과 EBS 연계 태그, 지문 해설 연동 개발",
          "Android 원격 디버깅 환경을 구성해 실제 기기의 WebView 이슈를 직접 확인",
          "GA를 연동해 학습 화면 사용 데이터 수집",
        ],
      },
      {
        title: "배포 환경이 없던 새 프로젝트",
        problem:
          "새로 시작한 프로젝트라 개발, 운영 서버와 배포 과정을 처음부터 만들어야 했습니다.",
        items: [
          "프론트엔드 모듈을 분리하고 개발, 운영 서버의 Nginx 환경 구성",
          "Jenkins와 GitHub를 연동해 빌드부터 Nginx 재시작까지 자동화",
          "SPA history 모드 라우팅을 Nginx 설정으로 처리해 새로고침이나 직접 접근에도 화면이 정상 표시되게 함",
          "브랜치별 개발, 운영 배포와 배포 전 태그 관리를 포함한 어드민 배포 프로세스 수립",
        ],
      },
    ],
    stack: [
      { category: "Frontend", items: ["Vue.js", "Vuex", "JavaScript(ES6+)"] },
      { category: "Infrastructure", items: ["AWS EC2", "Nginx", "Jenkins"] },
    ],
  },
  {
    slug: "nextgen-dashboard",
    title: "차세대 솔루션 메인 대시보드 개발",
    company: "넷앤드",
    period: "2016.03 ~ 2016.06",
    color: "mint",
    featured: false,
    summary:
      "그리드만 늘어서 있던 보안 솔루션의 메인 화면을, 사용자가 필요한 정보를 바로 보고 판단할 수 있는 위젯 대시보드로 바꿨습니다.",
    highlights: [
      "ExtJS 기반 차세대 솔루션 메인 대시보드 개발",
      "기존 그리드 중심 화면을 사용자 맞춤형 위젯형 대시보드 구조로 전환",
      "Drag & Drop 위젯 배치와 통계, 모니터링 차트형 위젯, 주기적 데이터 갱신 구현",
    ],
    sections: [
      {
        title: "메인 화면에서 바로 판단할 수 없던 문제",
        problem:
          "기존 메인 화면은 그리드 중심이라, 사용자가 필요한 정보를 보려면 메뉴를 하나씩 들어가야 했습니다.",
        items: [
          "핵심 기능을 위젯으로 요약해 메인에서 바로 판단하게 한다는 목표로 기획팀과 요구사항을 정리",
          "사용자 권한에 따라 추가할 수 있는 위젯을 다르게 하고, 위치를 바꾸면 바로 개인화가 반영되며 상세 화면이 있는 위젯은 해당 페이지로 연결되게 설계",
        ],
      },
      {
        title: "위젯이 늘어나도 같은 규칙으로 만들기",
        problem:
          "위젯은 1차 10종, 2차 6종으로 늘어났고, 사용자와 해상도에 따라 다르게 배치돼야 했습니다.",
        items: [
          "1차: 공지사항, 사용자 정보, 결재, 접속 세션 현황, 사용자 접속 현황과 주요 메뉴 바로가기 5종까지 위젯 10종",
          "2차: 자원, 라이선스, 사용자, 장비 현황과 알림, 시스템 리소스 모니터링 위젯 6종",
          "로그인 사용자별 위젯 개인화와 해상도에 따른 배치 재구성, 메뉴 관리 화면에서 위젯 추가",
          "주기적으로 갱신되는 차트가 조각 단위로 자연스럽게 바뀌게 함",
        ],
      },
      {
        title: "오래 켜 두는 메인 화면과 대량 데이터의 성능 문제",
        problem:
          "메인 화면은 켜 둔 채 주기적으로 갱신되는 화면이라 메모리가 계속 늘어날 수 있었고, 대량 데이터를 다루는 그리드는 브라우저마다 속도가 달랐습니다.",
        items: [
          "클립보드 그리드를 열, 행 규모별로 나눠 소요 시간과 메모리를 측정하고, 브라우저별 결과를 문서로 정리해 화면 설계 기준으로 씀",
          "메인 화면의 메모리 변화를 측정해 누수 지점을 찾고 메모리 사용을 최적화",
        ],
      },
      {
        title: "화면마다 따로 만들던 입력 컴포넌트",
        items: [
          "조회 조건과 입력 폼에 함께 쓰는 날짜, 시간 범위 컴포넌트를 새로 만들고, 콤보박스를 공통 코드 기반으로 확장",
        ],
      },
    ],
    stack: [{ category: "Frontend", items: ["ExtJS", "JavaScript", "Chart.js"] }],
  },
  {
    slug: "approval-flow",
    title: "차세대 결재 솔루션 개발",
    company: "넷앤드",
    period: "2016.05 ~ 2018.03",
    color: "lilac",
    featured: false,
    summary:
      "계정 발급과 권한 요청이 모두 결재를 거치는 접근통제 솔루션에서, 예외 상황까지 하나의 결재 흐름으로 처리되도록 결재 모듈을 화면부터 백엔드까지 개발하고 문서와 교육으로 공유했습니다.",
    background: [
      "접근통제 솔루션에서는 계정 발급, 접근 권한, 장비 권한 같은 요청이 모두 결재를 거쳐 반영됩니다. 결재 흐름이 명확해야 사용자는 요청을 쉽게 올리고, 결재자는 빠르게 판단할 수 있습니다.",
    ],
    highlights: [
      "상신, 결재, 정책 반영으로 이어지는 결재 흐름의 화면 UI/UX와 백엔드 개발",
      "결재 규칙을 정리해 잘못된 결재 라인이 상신 단계에서 걸러지도록 설계",
      "결재 단계마다 상신자, 결재자, 참조자에게 알림이 가도록 알림 체계 설계와 개발",
      "결재 시나리오와 개발 교육 문서를 작성하고 사내 개발자 대상 교육 진행",
    ],
    sections: [
      {
        title: "예외 결재가 기본 흐름을 벗어나는 문제",
        problem:
          "비상결재나 권한 위임 같은 예외가 생기면 결재 흐름이 복잡해졌고, 잘못된 결재 라인이 그대로 상신될 수 있었습니다.",
        items: [
          "결재 규칙을 정리해 잘못된 결재 라인은 상신 단계에서 걸러지게 함",
          "비상결재와 권한 위임도 기본 결재 흐름 안에서 처리되게 정리",
          "단계마다 상신자, 결재자, 참조자에게 알림이 가게 하고, 전체 사이클을 반복 테스트해 알림이 실제 처리 순서대로 도착하게 맞춤",
        ],
      },
      {
        title: "화면마다 다른 검사 기준",
        problem:
          "상신과 상세보기 화면마다 유효성 검사 기준이 달라 동작을 분석하고 고치기 어려웠습니다.",
        items: [
          "유효성 검사를 하나의 기준으로 통일",
          "상신 템플릿을 확장해 장비 정보가 바뀌는 요청에도 결재 라인이 연결되게 함",
        ],
      },
      {
        title: "다른 개발자들이 같은 방식으로 쓰게 하기",
        problem:
          "결재 모듈은 사내 다른 개발자들도 이어서 다뤄야 하는 모듈이었습니다.",
        items: [
          "결재 시나리오와 개발 교육 문서를 작성하고, 공통 UI 라이브러리 사용법과 결재 개발 목적, UI 구성을 주제로 사내 교육 진행. 교육에서 나온 요구사항도 반영",
        ],
      },
    ],
    stack: [
      { category: "Frontend", items: ["ExtJS", "JavaScript"] },
      { category: "Backend", items: ["Java", "Spring"] },
      { category: "Database", items: ["Oracle", "MySQL"] },
    ],
  },
];

export const companies: Company[] = [
  {
    name: "에스아이오티인포텍",
    role: "프론트엔드 개발 (프리랜서)",
    period: "2025.10 – 2026.01",
    brief: "경기도서관 운영자가 층별 혼잡도와 방문 통계를 한눈에 보는 관리자 대시보드를 개발했습니다.",
    stack: ["React", "Next.js(App Router)", "TypeScript", "ApexCharts", "Recharts", "Ant Design"],
    duties: [
      "여러 차트와 층 지도가 한 화면에 동시에 그려지는 경기도서관 관리자 대시보드 개발",
      "차트를 클라이언트에서만 불러오고 데이터 가공은 유휴 시간에, 조건이 바뀌면 이전 요청을 취소해 렌더링 부담을 나눔",
      "PDF 리포트가 화면과 다르게 나오지 않도록 렌더 완료 뒤 축을 보정하고 지도와 차트를 고해상도 이미지로 바꿔 캡처",
      "다섯 화면이 같은 데이터를 다르게 쓰는 구조를 FSD로 나눠 API와 상태가 화면마다 흩어지지 않게 함",
    ],
    projectSlugs: ["library-dashboard"],
  },
  {
    name: "세컨신드롬",
    role: "프론트엔드 개발",
    period: "2023.02 – 2025.08",
    brief: "프론트엔드 리딩을 하며 미니창고 다락의 서비스, B2B 파트너 시스템, 백오피스를 개발하고 일정과 업무 분배를 맡았습니다.",
    stack: ["React", "Next.js(Pages Router)", "TypeScript", "TanStack Query", "Vercel", "AWS(CloudFront, Lambda, S3)"],
    duties: [
      "네이버페이 연동 리딩: 백엔드, Android와 iOS 개발자, 네이버페이 담당자 사이의 소통을 맡아 오픈 일정을 맞추고, 아직 WebView로 바뀌지 않은 결제 페이지까지 함께 전환",
      "B2B 홈페이지: 상담 인입 데이터를 Firestore에 쌓고 Google Apps Script 트리거로 스프레드시트 적재와 JIRA 티켓 생성을 자동화. 자주 바뀌는 화면은 S3의 JSON만 바꾸면 갱신되게 템플릿화",
      "사용자 행동 분석: GA와 Clarity로 사용자 행동을 추적해 기획 파트와 함께 UI를 고치고, Sentry로 오류 추적",
      "백오피스: 지점과 유닛 운영 관리, 에어컨과 제습기를 제어하는 IoT 지점 대시보드, 권한 기반 접근 제어. 디자이너 없이 Ant Design을 커스텀해 화면 기준을 만들고, 팀이 같은 기준으로 화면을 개발할 수 있게 함",
      "레거시 개선: AI로 기존 로직과 영향 범위를 먼저 분석하고 수정 계획을 세운 뒤 진행. AI가 만든 변경은 직접 검증한 뒤 반영",
    ],
    projectSlugs: ["frontend-system", "hybrid-app", "branch-map", "backoffice"],
  },
  {
    name: "더화이트커뮤니케이션",
    role: "프론트엔드 개발",
    period: "2022.03 – 2023.01",
    brief: "B2B SaaS 상담 솔루션을 개발하며 가입 승인을 자동화하고, 팀의 컨벤션과 배포 자동화를 도입했습니다.",
    stack: ["Vue.js", "Vuex", "JavaScript(ES6+)", "GitHub Actions", "AWS EC2"],
    duties: [
      "프론트엔드 리딩: 일정 관리와 작업 분배, 프로젝트 진행 관리",
      "서비스 개발: B2B SaaS 상담 솔루션 Cloudgate, Sellergate와 백오피스 개발, 유지보수",
      "협업 기준 정비: GitFlow, ESLint, Prettier와 코딩 컨벤션을 도입하고 개발 가이드를 문서화",
      "배포 자동화: GitHub Actions 기반 CI/CD를 구축하고 배포 스크립트를 표준화",
    ],
    projectSlugs: ["cloudgate"],
  },
  {
    name: "스마일게이트스토브",
    role: "프론트엔드 개발",
    period: "2021.04 – 2022.02",
    brief: "사내 인프라 자동화 플랫폼과 쿠버네티스 모니터링 화면을 개발했습니다.",
    stack: ["Vue.js", "Nuxt.js", "Vue-i18n", "KendoGrid", "Highcharts", "Cypress"],
    duties: [
      "플랫폼 개발: 사내 인프라 자동화 플랫폼 개발과 유지보수",
      "컴포넌트 개선: 공통 컴포넌트를 만들고 jQuery 기반 레거시 컴포넌트를 Bootstrap-Vue로 마이그레이션",
      "다국어와 권한: Vue-i18n으로 국문, 영문 다국어를 지원하고, 권한별 UI와 접근 정책 적용",
      "개발 기준: 프론트엔드 일정 관리와 개발 가이드라인, 코딩 컨벤션 정립",
    ],
    projectSlugs: ["k8s-monitoring"],
  },
  {
    name: "이감",
    role: "프론트엔드 개발",
    period: "2020.04 – 2021.02",
    brief: "학습 앱의 오답노트 WebView를 구축부터 배포까지 맡고 Android, iOS 개발자와 연동했습니다.",
    stack: ["Vue.js", "Vuex", "AWS EC2", "Nginx", "Jenkins"],
    duties: [
      "학습 서비스: 학습 서비스와 백오피스 프론트엔드 개발",
      "프로젝트 셋업: Vue-cli 기반 초기 셋업과 프론트엔드 구조 설계, 프론트엔드 일정과 프로젝트 관리",
      "백오피스 표준화: 공통 UI와 UI 개발 가이드라인을 정의하고, 백오피스 화면 구조를 같은 기준으로 표준화",
    ],
    projectSlugs: ["wrong-answer-note"],
  },
  {
    name: "NHN서비스",
    role: "프론트엔드 개발",
    period: "2019.06 – 2020.04",
    brief: "클라우드 관리 콘솔(TOAST Cloud Admin)을 Vue.js로 리뉴얼하고 권한 관리 기능을 개발했습니다.",
    stack: ["Vue.js", "Vuex", "JavaScript"],
    duties: [
      "관리 콘솔: TOAST Cloud Admin을 Vue.js로 리뉴얼하고 유지보수, RESTful API 개발과 레거시 리팩터링",
      "권한 관리: 내부 직원 권한과 메뉴, 기능별 접근 제어 기능 운영",
      "운영 대응: 본사에 상주하며 월 1회 정기 배포와 운영 부서 요청, 운영 환경 이슈에 대응",
      "서버 운영: 사용자 가이드 서버, 관리자 서버, 공공기관용 클라우드 관리자 서버 세팅과 운영",
    ],
    projectSlugs: [],
  },
  {
    name: "넷앤드",
    role: "솔루션 개발",
    period: "2013.12 – 2018.03",
    brief: "보안 솔루션의 화면과 Java API를 함께 개발하고, 증권사에 상주하며 통합 계정관리 시스템을 구축했습니다.",
    stack: ["Java", "Flex(ActionScript)", "ExtJS", "Oracle", "MySQL", "MariaDB", "MyBatis"],
    duties: [
      "솔루션 개발: 온프레미스 접근통제, 계정관리, 결재 솔루션의 화면과 RESTful API를 함께 개발하고 쿼리 작성과 튜닝까지 담당",
      "기존 솔루션: ActionScript 화면에 섞여 있던 비즈니스 로직을 Java 백엔드로 옮겨 분리하고, 영문과 중문(간체, 번체) 다국어와 고객사 이슈 대응",
      "삼성증권 통합 계정관리 시스템 구축: 고객사에 상주하며 본사 담당자와 고객 요구를 정리하고, 사용자 맞춤형 대시보드와 위젯형 화면, 결재 프로세스 화면 개발. 고객사 요구에 맞춘 솔루션 커스터마이징과 운영 이슈 대응",
      "차세대 솔루션 개발: 화면을 통일하기 위해 컴포넌트와 레이아웃을 모듈화하고, 이 라이브러리를 다른 팀에 교육. IE와 Chrome, Firefox, Safari, Opera 크로스 브라우징 테스트",
      "메인 대시보드: 디자이너 없이 요구사항 정리, UI 설계, 프로토타입 피드백부터 진행. 사용자별 위젯 구성과 Drag & Drop, 주기적으로 갱신되는 차트 위젯을 만들고, 메모리 누수를 Chrome DevTools로 측정하며 단계별로 최적화",
      "라이선스 발급 시스템 리뉴얼: 그리드뿐이던 로그인, 메인 화면을 위젯형으로 UI/UX 설계하고 개발",
    ],
    projectSlugs: ["nextgen-dashboard", "approval-flow"],
  },
];

// 학력. 원본 이력서(학력 항목) 기준
export const education = [
  { name: "순천향대학교", major: "컴퓨터공학과", detail: "대학교(4년제 이상) 학사 졸업", period: "2010.03 – 2014.02" },
  { name: "온양한올고등학교", major: "인문계열", detail: "고등학교 졸업", period: "2007.03 – 2010.02" },
];

export const certifications = [
  { name: "정보처리기사", issuer: "한국산업인력공단", date: "2013.08" },
  { name: "리눅스마스터 1급", issuer: "한국정보통신인력개발센터", date: "2012.11" },
  { name: "정보기기운용기능사", issuer: "한국산업인력공단", date: "2006.11" },
  { name: "정보처리기능사", issuer: "한국산업인력공단", date: "2005.10" },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
