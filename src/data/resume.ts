// 이력서 원본(PDF 3종)을 구조화한 단일 데이터 소스.
// 사이트의 모든 문구는 이 파일에서 수정한다.

export type BlockColor = "lime" | "lilac" | "cream" | "pink" | "mint" | "coral" | "navy";

export interface StackGroup {
  category: string;
  items: string[];
}

export interface Metric {
  label: string;
  before?: string;
  after: string;
}

export interface DetailSection {
  title: string;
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
  period: string;
  duration: string;
  type: string;
  duties: string[];
  stack?: StackGroup[];
  projectSlugs: string[];
}

export const profile = {
  name: "김은주",
  nameEn: "Eunju Kim",
  role: "Frontend Engineer",
  totalCareer: "10년 11개월",
  email: "kimeunju14@naver.com",
  phone: "+82 10 4107 4416",
  // npm run pdf로 생성되는 문서형 포트폴리오
  pdf: { href: "/kimeunju-portfolio.pdf", fileName: "김은주_프론트엔드_포트폴리오.pdf" },
  headline: "화면을 만드는 일과 그 화면이 만들어지는 구조를 함께 다루는 프론트엔드 개발자입니다.",
  subline: "빌드와 배포, 컨벤션과 업무 프로세스처럼 팀 전체의 생산성에 닿는 기반까지 개선해 왔습니다.",
  lead:
    "Next.js 기반 B2B/B2C 서비스, 백오피스, Hybrid App WebView, 관리자 대시보드를 개발, 운영하며 빌드/배포 구조, 개발 컨벤션, 업무 프로세스처럼 팀 전체의 생산성에 영향을 주는 기반도 개선해 왔습니다.",
};

// 세 버전의 자기소개를 통합한 본문
export const introduction: string[] = [
  "ExtJS와 jQuery로 보안 솔루션을 개발하며 커리어를 시작해 Vue.js로 교육, 인프라, B2B SaaS 서비스를 거쳐, 최근에는 React와 Next.js로 O2O 서비스와 WebView 기반 하이브리드 앱을 개발했습니다. 그 과정에서 빌드/배포 구조 개선, 개발 컨벤션 수립, 업무 프로세스 표준화처럼 팀 전체의 생산성과 유지보수성에 영향을 주는 기반 작업을 꾸준히 이어 왔습니다.",
  "여러 도메인에서 주로 맡은 역할은 실무 중심의 리딩과 문제 해결이었습니다. 서비스의 목표와 우선순위를 기준으로 요구사항과 기술적 제약을 먼저 정리하고 기획, 디자인, 개발 사이의 간극을 줄여 같은 방향을 보도록 조율해 왔습니다. 일정 압박이나 요구사항 변경이 있을 때에도 우선순위를 재조정하고 대안을 제시해 팀과 함께 안정적으로 결과를 만듭니다.",
  "문제를 해결할 때에는 먼저 원인과 영향 범위를 정리하고 개선 가능한 단위로 나누어 접근합니다. 단기적으로 해결 가능한 과제와 시간을 두고 구조적으로 개선해야 할 과제를 구분하여 운영 안정성을 해치지 않는 범위에서 점진적으로 개선하는 방식을 지향합니다.",
  "프론트엔드는 서비스의 의사결정을 사용자에게 가장 가깝게 전달하는 자리라고 생각합니다. 그래서 기술 자체보다 기능, 정책, 사용자 경험을 함께 보고 새로움보다 그 선택이 제품과 팀에 남기는 결과를 기준으로 기술을 고릅니다. 성능과 유지보수, 사용성과 안정성 사이의 균형을 고민하며 운영 중인 서비스의 기술 부채를 점진적으로 개선해 온 것도 같은 맥락입니다.",
  "최근에는 개발 방식을 AI 에이전트 기반으로 확장하고 있습니다. 역할을 나눈 에이전트 팀과 검증 흐름을 만들고 에이전트가 참조할 코딩 컨벤션과 가이드 문서를 미리 정리해 결과물의 일관성을 높이고 있습니다. AI는 생산성을 높이는 도구인 만큼, 서비스 안정성을 해치지 않는 기준 안에서 활용되어야 한다고 생각합니다.",
  "앞으로는 기술뿐 아니라 서비스의 본질과 개발 방향을 고민하고 팀이 같은 기준으로 일할 수 있는 가이드와 검증 흐름을 만드는 시니어 개발자가 되고자 합니다.",
];

export const strengths: { title: string; text: string; slugs: string[] }[] = [
  {
    title: "서비스 성격에 맞춘 Next.js 렌더링 활용",
    text: "App Router 기반 관리자 대시보드와 Page Router 기반 O2O 서비스를 모두 개발하며 화면의 성격에 맞게 렌더링 방식과 데이터 prefetch 전략을 선택해 왔습니다.",
    slugs: ["library-dashboard", "frontend-system"],
  },
  {
    title: "측정하고 나누고 단계적으로 개선하는 실행력",
    text: "Lighthouse 지표, 번들 크기, 빌드 시간을 먼저 측정하고 운영에 영향이 없도록 작은 단위로 나눠 성능과 기술 부채를 개선합니다. 효과가 확실한 작업과 보류할 작업을 구분해 우선순위를 정합니다.",
    slugs: ["frontend-system"],
  },
  {
    title: "빌드, 배포 흐름 전체를 다뤄 온 경험",
    text: "여러 서비스에서 GitHub Actions 기반 CI/CD를 개선하고 AWS 배포 환경의 문제 해결과 수동 작업 자동화, Vercel 단일 구조 전환으로 배포 시간을 13분대에서 3분 이내로 줄였습니다.",
    slugs: ["frontend-system"],
  },
];

export const coreExperiences: { title: string; items: string[] }[] = [
  {
    title: "Next.js 기반 서비스 개발/운영",
    items: ["App Router, Page Router 기반 서비스, 백오피스, 관리자 대시보드 개발", "React 기반 상태 관리, 렌더링 최적화"],
  },
  {
    title: "Hybrid App & Bridge Interface 개발",
    items: ["WebView 환경에서 Native 레이어와의 Bridge Interface 설계/명세화", "결제/인증 등 주요 사용자 플로우의 연속성 확보 및 사용성 개선"],
  },
  {
    title: "DX 개선 및 성능 최적화",
    items: ["빌드/배포 환경 개선, 번들 크기 및 Lighthouse 지표 개선, 레거시 코드 개선", "CI/CD 파이프라인 개선, 컨벤션 수립, 업무 프로세스 표준화"],
  },
  {
    title: "데이터 시각화",
    items: ["Highcharts, Recharts, ApexCharts, SVG 기반 인터랙티브 맵 시각화 컴포넌트 개발", "차트 렌더링 최적화 및 운영 데이터 기반 UI 개선"],
  },
  {
    title: "프론트엔드 리딩 및 협업",
    items: ["일정 관리, 타직군 협업, 업무 우선순위 및 기술 의사결정, 온보딩"],
  },
];

export const aiExperience: string[] = [
  "에이전트를 analyst, frontend, code-reviewer, qa 역할로 나누고 각 역할이 참조할 skill과 rule을 수립",
  "코딩 컨벤션과 가이드 문서를 미리 정리해 코드베이스 분석, 문서화, 구현 결과물의 일관성 확보",
  "반복적인 코드 리뷰는 code-reviewer 에이전트와 CodeRabbit이 1차로 수행하고 사람은 핵심 판단에 집중하도록 구성",
  "한 도구에만 의존하지 않도록 Claude Code와 Codex로 서로의 사각지대를 교차 점검",
];

export const highlightMetrics: { value: string; label: string; context: string; slug: string }[] = [
  { value: "75%", label: "지점맵 작업시간 감소", context: "약 2시간 → 30분", slug: "branch-map" },
  { value: "64→27s", label: "빌드 시간 단축", context: "Babel → SWC, 코드 스플리팅", slug: "frontend-system" },
  { value: "13→3m", label: "배포 시간 단축", context: "Vercel 단일 배포 구조 전환", slug: "frontend-system" },
  { value: "3.4→1.6s", label: "FCP 개선 (모바일)", context: "Lighthouse 34 → 50점", slug: "frontend-system" },
  { value: "99%", label: "AWS 저장소 용량 확보", context: "Lambda 버전 누적 문제 해결", slug: "frontend-system" },
  { value: "100+", label: "지점에 순차 반영", context: "SVG 지점맵 시스템", slug: "branch-map" },
];

export const skills: StackGroup[] = [
  { category: "Frontend", items: ["React.js", "Next.js", "TypeScript", "JavaScript(ES6+)", "Vue.js", "Nuxt.js"] },
  { category: "State & Data", items: ["TanStack Query", "Redux", "Zustand", "Vuex"] },
  { category: "UI & Styling", items: ["TailwindCSS", "Ant Design", "Bootstrap-Vue", "HTML5", "CSS3", "SCSS"] },
  { category: "Visualization", items: ["Recharts", "ApexCharts", "Highcharts", "KendoGrid", "SVG"] },
  { category: "Infrastructure", items: ["AWS (CloudFront, Lambda, S3, EC2)", "GitHub Actions", "Vercel", "Jenkins", "Nginx"] },
  { category: "Testing & Tools", items: ["Cypress", "GitLab", "Claude Code", "Codex", "CodeRabbit"] },
];

export const projects: Project[] = [
  {
    slug: "branch-map",
    title: "지점맵 시스템 구축 및 업무 프로세스 표준화",
    company: "세컨신드롬",
    period: "2023.03 ~ 2024.03",
    color: "lime",
    featured: true,
    summary:
      "부서별로 분산 관리되던 지점맵 리소스와 작업 방식을 백오피스 기반 시스템으로 통합하여 지점 개설 업무를 전사 표준 프로세스로 전환했습니다.",
    highlights: [
      "React, Next.js, TypeScript 기반 SVG 지점맵 관리 시스템 구축",
      "어드민 UI/UX 설계 및 지점맵 조회, 수정, 리소스 업로드, 생성 규칙 검증 기능 개발",
      "앱 내 WebView 연동으로 지점 출입 이후 사용 위치 확인 및 유닛 제어까지 유저 플로우가 끊기지 않도록 설계",
    ],
    metrics: [
      { label: "지점맵 평균 작업시간", before: "약 2시간", after: "30분" },
      { label: "작업시간 감소율", after: "75%" },
      { label: "순차 반영 지점 수", after: "약 100개" },
    ],
    background: [
      "회사의 서비스를 직접 이용해 보며 개선점을 찾기 위해 시작한 프로젝트입니다. 실제로 서비스를 계약하고 내 유닛을 찾는 과정을 사용자 입장에서 따라가며 불편한 지점을 확인했습니다.",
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
      "지점맵이 운영, 인테리어, 디자인, 개발 등 여러 부서에서 개별 관리되어 동일 리소스가 중복 존재",
      "부서별 편의 Tool 사용으로 리소스 구조가 통일되지 않아 관리 혼선과 반복 확인 작업 발생",
      "사용자 화면에서는 지점맵이 단순 이미지로 제공되어 유닛 위치와 관련 정보를 직관적으로 표현하기 어려움",
      "신규 지점 오픈 시 지점맵 제작, 검수, 사용자 화면 반영 과정이 표준화되지 않아 휴먼에러 발생 가능성 존재",
    ],
    toBe: [
      "부서별 업무 흐름과 요구사항을 정리해 지점맵 관리 기준 및 기능 범위 정의",
      "디자인 리소스가 동일한 SVG 구조로 생성될 수 있도록 export 규칙과 작성 기준 수립",
      "유닛 단위 데이터 매핑 구조를 설계해 지점맵 리소스와 운영 데이터를 연결",
      "지점맵 제작, 검수, 배포, 사용자 화면 반영까지 이어지는 운영 프로세스 표준화",
      "Web/App 환경에서 동일한 지점맵 리소스를 활용할 수 있도록 관리 구조 통합",
    ],
    sections: [
      {
        title: "협업 방식",
        items: [
          "기능 정의 → 프로토타입 제작 → 부서별 리뷰 → 개선 및 반영 → 순차 배포 순으로 진행",
          "협업 부서: 인테리어, 고객운영, 지점운영, 개발(디자인, 백엔드, App)",
          "디자이너와 SVG 생성 규칙을 맞추고 백엔드/App 개발자와 데이터 연동 및 WebView 사용 흐름 크로스 체크",
          "테스트 지점에 신규 맵 적용 후 약 100개 지점에 순차 반영, 예외사항 보완 및 안정화 진행",
        ],
      },
    ],
    stack: [
      { category: "Frontend", items: ["React.js", "Next.js", "TypeScript", "JavaScript(ES6+)"] },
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
    color: "navy",
    featured: true,
    summary:
      "배포 실패와 버전업 불가 상태에 놓여 있던 프론트 배포 구조를 정비하고 Next.js 버전업, Vercel 전환, 빌드 최적화로 배포 시간과 초기 로딩을 줄였습니다.",
    highlights: [
      "프로젝트 개발과 병행하기 위해 개선 업무를 작은 단위로 나누어 단계별 검증 및 테스트 진행",
      "프론트엔드 파트 업무 분배와 개선 플랜 수립, 팀 내 효율적 업무 주도",
      "개선 이후 발생하는 이슈 트래킹 및 지속적 성능 모니터링 수행",
    ],
    metrics: [
      { label: "배포 시간", before: "13분대", after: "3분 이내" },
      { label: "로컬 빌드 시간", before: "64.3초", after: "26.9초" },
      { label: "공통 번들 (First Load JS)", before: "489kb", after: "339kb" },
      { label: "Lambda 저장소 확보", after: "99%" },
      { label: "Lighthouse Performance (모바일)", before: "34점", after: "50점" },
      { label: "FCP", before: "3.4s", after: "1.6s" },
    ],
    background: [
      "서비스 프론트는 Next.js v12와 서버리스 배포 라이브러리(S3 + CloudFront + Lambda) 조합으로 배포되고 있었습니다. 배포할 때마다 Lambda 버전이 새로 쌓이면서 저장소 용량이 초과되어 배포가 실패하는 일이 생겼고 평균 10분, 길게는 13분까지 걸리는 배포 시간도 부담이었습니다.",
      "더 근본적으로는 배포 라이브러리가 2023년 3월 이후 업데이트가 중단되어 Next.js v13 이상을 지원하지 않았습니다. 배포 구조를 바꾸지 않으면 버전업도, 상위 버전의 최적화 기능도 쓸 수 없는 상태였습니다.",
      "그래서 당장의 배포 실패를 먼저 막고(단기), 버전업이 가능한 배포 구조로 전환한 뒤(구조), 빌드, 번들, 런타임 성능을 순서대로 개선하는(최적화) 3단계로 나누어 진행했습니다.",
    ],
    asIs: [
      "배포마다 Lambda 버전이 새로 생성되어 약 7천 개가 누적, 저장소 용량 초과로 배포 실패",
      "배포 라이브러리가 Next.js v13 이상을 지원하지 않아 버전업 불가 (Next.js v12, Node v16)",
      "배포 설정 파일에 환경변수가 하드코딩되어 있고 캐시 무효화, Git 태깅은 수동 처리",
      "사용하지 않는 개발/스테이징 서버와 CloudFront 리소스가 정리되지 않은 채 남아 있음",
    ],
    toBe: [
      "배포 객체 이름 규칙을 지정해 Lambda가 새로 쌓이지 않는 구조로 전환하고 누적분은 스크립트로 일괄 정리",
      "Vercel 기반 배포로 전환해 배포 라이브러리 제약을 없애고 Node v20, Next.js v14, TypeScript v5로 버전업",
      "환경별 환경변수 분리, 캐시 무효화, 태깅 자동화, 배포 워크플로 형식 통일",
      "미사용 서버, CloudFront 비활성화 및 연결된 S3, Route53 점검",
    ],
    sections: [
      {
        title: "1. Lambda 용량 이슈 해결",
        items: [
          "오래된 버전 일괄 삭제를 검토하는 과정에서 다른 리소스와 연결된 함수가 삭제를 막는 원인임을 찾아, 연결 함수를 분리해 정리하는 방식으로 접근 전환",
          "삭제 전용 스크립트를 작성해 테스트 후, 2024년 이전, 구버전 런타임 함수를 먼저 정리해 저장소 용량 81% 확보",
          "연결 관계가 있는 함수는 예외 목록으로 관리하고 나머지를 일괄 정리해 99% 확보",
          "환경, 프로젝트 단위의 고정 이름 규칙을 배포 객체에 적용해 새 버전이 누적되지 않는 구조로 전환 (레포 7개, production 9개, staging 8개 함수)",
        ],
      },
      {
        title: "2. 배포 파이프라인 정리",
        items: [
          "패키지 매니저를 yarn으로 통일하고 install 캐시를 적용해 변경 사항이 없으면 install 결과를 재사용하도록 개선 (캐시 상태 배포 10분대 → 7분 후반)",
          "수동으로 처리하던 CloudFront 캐시 무효화 스크립트와 Git 자동 태깅(staging에서 검증 후 production에만 적용) 추가",
          "배포 워크플로 형식을 통일하고 메인 서비스에서 먼저 검증한 뒤, 배포 빈도와 효과가 큰 레포부터 순차 적용",
          "사용하지 않는 개발 서버 4개와 스테이징 CloudFront를 비활성화하고 연결된 S3, Route53 레코드 확인",
        ],
      },
      {
        title: "3. 버전업 및 배포 구조 전환",
        items: [
          "Node v16 → v20, Next.js v12 → v14.2, TypeScript 4.4 → 5, TailwindCSS 3.0 → 3.4로 버전업",
          "SST, Docker + ECR + ECS, Self-hosted Runner를 직접 테스트, 검토한 뒤 Vercel을 채택했고 도구의 기능보다 현재 팀 규모와 운영 리소스로 유지보수를 감당할 수 있는지를 결정 기준으로 봄",
          "서비스별로 순차 전환해 운영 중인 서비스에 영향 없이 배포 구조를 교체",
        ],
      },
      {
        title: "4. 빌드, 번들 최적화",
        items: [
          "Babel이 500kb를 넘는 파일은 최적화 없이 변환만 수행해 빌드가 느려지는 점을 확인하고 대부분의 페이지가 500kb를 넘는 상황이라 트랜스파일러를 SWC로 전환",
          "스타일에 쓰던 twin.macro가 SWC에서 지원되지 않는 babel-plugin-macros에 의존해 해당 부분만 Babel로 처리하고 나머지는 SWC로 컴파일하는 Hybrid 구성을 설계해 스타일 빌드 안정성과 SWC의 빌드 속도 이점을 모두 확보",
          "modal, footer 등 로딩 우선순위가 낮은 컴포넌트에 Dynamic Import 적용",
          "Bundle Analyzer로 분석해 lottie → lottie-light, moment/moment-timezone → dayjs로 교체하고 미사용 패키지 제거",
          "_app 청크 395kb → 243kb, 대부분 페이지의 First Load JS 470~500kb → 320~380kb로 감소",
        ],
      },
      {
        title: "5. 서비스 성능 최적화",
        items: [
          "GA 분석 결과 모바일 사용자 비중이 높아, 실제 사용 환경에 맞춰 Lighthouse 모바일 지표를 성능 개선의 기준점으로 설정",
          "React Query의 prefetchQuery, dehydrate 적용",
          "불필요한 async/await 제거 및 Promise.all 전환으로 blocking time 단축",
          "Chrome DevTools Coverage 측정 후 불필요한 CSS, 리소스 제거",
          "useMemo, useCallback 활용 및 컴포넌트 분리로 불필요한 리렌더 차단",
          "Total Blocking Time 1530ms → 630ms로 단축",
        ],
      },
      {
        title: "6. 레거시 정리 및 안정화",
        items: [
          "이전 버전(2.0) 사용처를 파악해 프론트 레거시 코드 제거",
          "배포 후 Sentry 에러로 추가 확인된 사용처를 트래킹해 Native App, 백엔드와 함께 핫픽스 처리",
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
        items: ["Lighthouse 지표 개선", "레거시 제거, Sentry 기반 이슈 트래킹과 모니터링"],
      },
    ],
    stack: [
      { category: "Frontend", items: ["React.js", "Next.js", "TypeScript", "JavaScript(ES6+)"] },
      { category: "UI & Styling", items: ["SCSS", "TailwindCSS", "Ant Design"] },
      { category: "State & Data", items: ["TanStack Query", "Redux"] },
      { category: "Build", items: ["SWC", "Bundle Analyzer"] },
      { category: "Infrastructure", items: ["GitHub Actions", "AWS(CloudFront, Lambda, S3, Route53)", "Vercel"] },
      { category: "Monitoring", items: ["Sentry", "Lighthouse"] },
    ],
  },
  {
    slug: "hybrid-app",
    title: "하이브리드 앱 전환 & WebView 개발",
    company: "세컨신드롬",
    period: "2023.12 ~ 2024.05",
    color: "lilac",
    featured: true,
    summary:
      "O2O 서비스 '미니창고 다락'의 WebView 기반 앱 전환에서 Native 개발자와의 협업을 주도하고 양방향 Bridge Interface와 플랫폼 추상화 레이어, 결제 흐름의 상태 관리, 실패 복구를 설계했습니다.",
    background: [
      "WebView 기반 앱 전환에서 가장 큰 위험 구간은 결제였습니다. 결제는 '결제 구간 진입 → 인증/결제 → 결제 완료 이후 구간'으로 이어지는데 이 흐름이 WebView와 Native를 오가는 사이 컨텍스트가 끊기면 사용자가 결제 도중 이탈하거나 완료 상태를 받지 못하는 문제가 생길 수 있었습니다.",
      "Web과 App은 요구사항과 제약 조건도 서로 달랐습니다. 그래서 기능 개발에 앞서 양쪽이 같은 흐름을 이해하고 하나의 인터페이스 명세를 기준으로 일할 수 있게 만드는 것을 과제로 두었습니다.",
    ],
    highlights: [
      "Native(Android, iOS) 개발자와의 협업 주도, 프로젝트 일정 관리",
      "Web/App 개발 우선순위 정립, 이슈 관리",
      "Bridge Interface 설계/개발/연동 & 명세서 관리",
      "iOS, Android, Web 분기를 하나의 함수로 다루는 플랫폼 추상화 레이어 구현",
      "네이버페이 2단계 결제의 단계별 상태 추적과 실패 시 자동 취소로 결제 흐름 안정화",
    ],
    sections: [
      {
        title: "양방향 브릿지 설계",
        items: [
          "window 객체를 매개로 방향별 3개 채널 구성: Native → Web(앱 초기화, 로그인, 로그아웃, 뒤로가기), Web → iOS(messageHandlers postMessage), Web → Android(인터페이스 객체 직접 호출)",
          "iOS와 Android는 호출 방식만 다르고 기능은 같도록 맞춰 화면 이동, 외부 브라우저 열기, 툴바 제목, 표시 제어, 네이티브 팝업 인터페이스를 동일하게 제공",
          "웹 렌더링 완료 신호를 앱에 전달해 로딩 시점을 동기화",
          "앱 로그인 시에는 앱이 토큰을 직접 전달하고 웹은 이를 쿠키에 저장한 뒤 기존 웹 인증 흐름과 동일하게 처리",
        ],
      },
      {
        title: "플랫폼 추상화 레이어",
        items: [
          "User-Agent로 iOS, Android, Web을 판별(SSR 지원)하고 호출하는 쪽이 플랫폼을 신경 쓰지 않도록 플랫폼별 분기를 하나의 인터페이스로 통합",
          "화면 이동은 앱이면 네이티브 호출, 웹이면 Next.js router로 처리하고 앱 링크와 웹 경로를 하나의 상수로 매핑해 이동 경로를 일원화",
          "툴바 제어처럼 앱에만 있는 기능은 웹에서 no-op, 네이티브 팝업은 웹에서 외부 링크로 fallback",
        ],
      },
      {
        title: "결제 연동과 2단계 결제",
        items: [
          "Iamport(PortOne)로 KCP 카드결제와 네이버페이 일반, 정기결제를 연동 (창고 계약, 사전예약, 픽업 서비스)",
          "네이버페이는 빌링키 등록과 실결제를 분리해야 해 1회성 보증금과 정기 이용료를 서로 다른 결제 체인으로 순차 처리",
          "모바일 결제창은 리다이렉트 방식이라 페이지가 완전히 전환되어 이전 단계 결과를 알 수 없음 → sessionStorage에 단계별 결제 상태(request / paid)를 기록해 추적",
          "2단계 결제나 서버 확인 API가 실패하거나 10분 내 미결제 시 보증금까지 전체 취소를 자동 호출해 '돈은 빠져나갔는데 계약은 안 된' 상태를 방지",
          "금액 미리보기 → 결제창 호출 → 서버 검증 → 최종 확정 → 취소를 단계별 훅으로 분리해 각 페이지가 담당 단계만 처리하도록 책임 분리",
          "프론트는 금액을 계산하지 않고 서버가 발급한 주문번호, 금액을 그대로 사용하며 금액 검증은 웹훅과 백엔드에서 수행",
        ],
      },
    ],
    stack: [
      { category: "Frontend", items: ["React.js", "Next.js", "TypeScript", "JavaScript(ES6+)", "TailwindCSS"] },
      { category: "State & Data", items: ["TanStack Query", "Redux", "Zustand"] },
      { category: "WebView", items: ["Native ↔ Web Bridge (iOS, Android)"] },
      { category: "Payment", items: ["Iamport(PortOne)", "KCP", "네이버페이"] },
      { category: "Infrastructure", items: ["GitHub Actions", "AWS(CloudFront, Lambda, S3)", "Vercel"] },
    ],
  },
  {
    slug: "library-dashboard",
    title: "경기도서관 관리자 대시보드 개발",
    company: "프리랜서",
    period: "2025.10 ~ 2026.01",
    color: "mint",
    featured: true,
    summary:
      "도서관 방문자와 혼잡도를 실시간, 통계, 월간 리포트로 확인하는 관리자 대시보드를 Next.js App Router와 FSD 아키텍처로 개발하고 무거운 차트와 SVG 지도의 렌더링, PDF 출력 안정성까지 다뤘습니다.",
    highlights: [
      "React, Next.js App Router, TypeScript 기반 방문자 현황 모니터링 대시보드 개발",
      "FSD (Feature-Sliced Design) 아키텍처 도입으로 도메인 단위 모듈 분리 및 유지보수성 확보",
      "층별/구역별 혼잡도 시각화를 위한 SVG 기반 도서관 맵 컴포넌트 개발",
      "ApexCharts, Recharts, Sankey 차트를 활용한 방문자 통계 대시보드 개발",
      "월간 리포트 화면과 PDF 다운로드, 외부 공유용 리포트 페이지 개발",
    ],
    background: [
      "도서관 운영자는 지금 어느 층, 구역에 사람이 몰려 있는지를 실시간으로 보고 기간별 방문 패턴을 분석하고 그 결과를 월간 리포트로 공유해야 했습니다. 그래서 요약, 통계, 상세, 리포트, 설정 다섯 화면으로 역할을 나눠 구성했습니다.",
      "화면마다 층별 SVG 지도, 방문 동선 Sankey, 시간대, 요일, 구역별 차트가 여러 개씩 동시에 그려지는 구조였습니다. 차트 라이브러리가 내부에서 SVG DOM을 직접 만들고 고치기 때문에 렌더링 타이밍과 비용을 따로 다뤄야 했고 같은 차트를 PDF로 내보낼 때도 화면과 똑같이 나오도록 만드는 것이 과제였습니다.",
    ],
    sections: [
      {
        title: "FSD 아키텍처",
        items: [
          "app → widgets → features → entities → shared 의존 방향으로 구성하고 entities에 도메인별 API와 타입을, features에 기능별 UI와 상태를 모음",
          "기능별 Zustand 스토어에 필드 단위 selector를 두어 컴포넌트가 필요한 상태만 구독하도록 해 불필요한 리렌더를 방지",
        ],
      },
      {
        title: "SVG 층 지도",
        items: [
          "B1~5F 6개 층의 구역 도형을 상수로 관리하고 층 이미지 위에 구역 영역과 라벨을 오버레이로 그리는 지도 컴포넌트 구현",
          "대시보드에서는 hover, click으로 단일 구역을 선택해 구역 통계를 보고 리포트에서는 인터랙션 없이 여러 구역을 구역별 색상으로 동시에 표시하도록 하나의 컴포넌트에서 모드 분기",
        ],
      },
      {
        title: "차트 렌더링 최적화",
        items: [
          "브라우저 DOM에 의존하는 차트 라이브러리는 dynamic import(ssr: false)로 클라이언트에서만 로드하고 용량이 큰 Sankey 모듈은 모듈 레벨 Promise로 캐싱해 한 번만 로드",
          "Sankey 데이터 가공은 requestIdleCallback으로 브라우저 유휴 시간에 처리하고 조회 조건이 바뀌면 AbortController로 이전 요청을 취소해 항상 최신 조회 결과만 반영",
          "API 응답을 series, categories로 바꾸는 계산은 useMemo로, 반복 행과 차트 컴포넌트는 memo로 감싸고 공통 차트 래퍼에서 빈 데이터 방어와 noData 표시를 한곳에서 처리",
        ],
      },
      {
        title: "월간 리포트와 PDF 출력",
        items: [
          "월간 요약, 3개월 추이, Top 5 랭킹, 층, 구역, 일별 방문자 섹션으로 리포트 화면을 구성하고 PDF 다운로드 제공",
          "리포트용 차트는 애니메이션과 hover, click 이벤트를 끄고 렌더 완료 후 라이브러리가 계산한 y축 최대값을 읽어 보조선 길이를 보정",
          "PDF 변환 전 층 지도 SVG의 이미지를 inline 처리한 뒤 4배 해상도로 rasterize하고 한 프레임을 기다린 다음 차트 canvas, SVG를 고해상도 이미지로 바꿔 캡처 누락과 중간 상태 캡처를 방지",
          "연, 월 파라미터만으로 3개월 리포트를 조회하는 외부 공유용 리포트 페이지를 별도로 구성",
        ],
      },
      {
        title: "혼잡도 등급 설정",
        items: [
          "운영자가 혼잡도 등급별 기준값(최소, 최대)을 직접 조정할 수 있는 설정 화면 개발, 인접 등급 간 경계값이 어긋나지 않도록 연동 검증",
          "저장 후 등급 캐시를 무효화해 대시보드 전체의 혼잡도 색상이 바로 새 기준으로 반영되도록 처리",
        ],
      },
    ],
    stack: [
      { category: "Frontend", items: ["React.js", "Next.js (App Router)", "TypeScript"] },
      { category: "Architecture", items: ["FSD (Feature-Sliced Design)"] },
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
      "지점, 유닛 운영, IoT 디바이스 제어 등 내부 어드민 시스템을 개발하고 흩어져 있던 권한 코드, 접근 URL, 메뉴 노출 기준을 하나의 체계로 정리해 접근 제어 정책의 일관성을 높였습니다.",
    background: [
      "어드민은 지점, 가격, 회원, 계약, IoT, 홈페이지, 운송, 크라우드, 정산, 외부 관리자까지 운영 영역이 넓어, 권한 코드만 50여 개에 달했습니다. 내부 관리자와 외부 파트너 관리자가 같은 시스템을 쓰는 구조이기도 했습니다.",
      "권한 코드, 접근 가능한 URL, 메뉴 노출 여부가 서로 맞물려 있어 하나라도 어긋나면 '권한은 있는데 페이지에 들어가지 못하거나, 들어가도 메뉴에 보이지 않는' 상황이 생길 수 있었습니다. 그래서 세 가지를 하나의 기준에서 파생되도록 정리하고 각 레이어가 맡는 역할을 분리했습니다.",
    ],
    highlights: [
      "지점 및 유닛 운영 관리, IoT 디바이스 제어, 권한 기반 접근 제어 등 내부 운영 시스템 개발",
      "Ant Design 기반 공통 UI 컴포넌트 개발 및 운영 화면 구조 표준화",
      "권한 관리 로직을 정리해 접근 제어 정책의 일관성 개선",
    ],
    sections: [
      {
        title: "권한 코드 → URL → 메뉴 매핑 정리",
        items: [
          "권한 API의 계층형 응답을 재귀적으로 펼쳐 권한 코드 배열로 변환하고 쿠키에 저장",
          "권한 코드별 접근 URL을 하나의 매핑 상수로 관리해 같은 기준에서 접근 가능한 URL 목록과 LNB 메뉴가 함께 파생되도록 구성",
          "로그인 직후에는 허용된 첫 번째 URL로 자동 진입해 권한에 맞지 않는 화면을 거치지 않도록 처리",
          "내부 관리자와 외부 관리자는 로그인 경로만 다르고 같은 권한 설정 흐름으로 합류하며 외부 관리자 전용 권한 코드로 접근 범위를 구분",
        ],
      },
      {
        title: "접근 제어 레이어 역할 분리",
        items: [
          "middleware: 매 요청마다 서버에서 권한을 확인하고 쿠키를 갱신하는 세션 동기화 레이어이자, 허용되지 않은 URL을 403으로 보내는 라우팅 게이트",
          "Axios 인터셉터: middleware를 통과했더라도 API가 401/403을 반환하면 로그인, 권한 없음 화면으로 보내는 데이터 게이트",
          "같은 URL 안의 탭, 버튼 단위 권한은 컴포넌트 레벨에서 권한 코드로 조건부 렌더링",
          "getServerSideProps 페이지의 클라이언트 라우팅 요청(/_next/data/...json)을 원래 URL로 정규화해 권한이 있는데도 403으로 막히는 문제를 방지",
        ],
      },
      {
        title: "신규 페이지 연동 체크리스트",
        items: [
          "URL 상수 → 권한 코드 매핑 → LNB 메뉴 → 라우트 메타(타이틀, Breadcrumb) → 백엔드 권한 코드 순으로 연동 단계를 정리",
          "단계별 누락 시 증상(무조건 403, 메뉴 미노출, Breadcrumb 미표시 등)도 정리해 새 화면을 추가할 때 같은 기준으로 확인",
        ],
      },
    ],
    stack: [
      { category: "Frontend", items: ["React.js", "Next.js", "TypeScript", "JavaScript(ES6+)"] },
      { category: "Access Control", items: ["Next.js Middleware", "Axios Interceptor", "Cookie 기반 세션"] },
      { category: "UI & Styling", items: ["TailwindCSS", "Ant Design"] },
      { category: "State & Data", items: ["TanStack Query", "Redux"] },
      { category: "Infrastructure", items: ["GitHub Actions", "AWS(CloudFront, Lambda, S3)", "Vercel"] },
    ],
  },
  {
    slug: "cloudgate",
    title: "Cloudgate 프론트엔드 운영 개선",
    company: "더화이트커뮤니케이션",
    period: "2022.04 ~ 2022.12",
    color: "pink",
    featured: false,
    summary: "Vue.js, Vuex 기반 B2B SaaS 상담 솔루션 Cloudgate의 사용자/관리자 화면 구조를 개선했습니다.",
    highlights: [
      "단일 레파지토리에 혼재되어 있던 사용자/관리자 화면을 화면 책임 기준으로 분리",
      "화면별 중복 분기 로직과 불필요한 코드를 정리해 서비스별 변경 영향 범위 축소",
      "중복 API 호출과 Vuex/EventBus 기반 상태 관리 흐름을 점검해 화면 간 의존성 완화",
      "운영 이슈 대응 과정에서 확인된 레거시 코드도 정리해 유지보수성 개선",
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
      "운영 플랫폼을 사용자 입장에서 직접 점검해 UI/UX 문제를 정리하고 관련 팀의 피드백을 반영해 Kubernetes Monitoring UI 리뉴얼과 플랫폼 공통 탐색 패턴으로 이어갔습니다.",
    background: [
      "입사 직후, 인프라 자동화 플랫폼 SIP를 운영자 입장에서 직접 사용하고 테스트하며 불편한 지점을 기록했습니다. 목록 검색과 정렬, 모니터링 차트, 메뉴와 화면 흐름, 팝업, 버튼, 로딩 같은 공통 컴포넌트까지 살펴 UI/UX 개선 과제 17건을 정리했습니다.",
      "각 항목에는 '왜 불편한가'와 함께 개선 방향을 붙였습니다. 예를 들어 1depth 메뉴가 화면 이동과 접기/펼치기를 동시에 수행하는 문제는 '카테고리는 접기/펼치기만, 화면 이동은 2depth에서'로 액션을 분리하는 식입니다.",
      "정리한 내용은 관련 팀과 공유해 피드백을 받고 수용한 의견을 반영하며 개발을 진행했습니다. 이 과정에서 Kubernetes Monitoring 리뉴얼과 Breadcrumb 기반 공통 탐색 패턴을 만들었습니다.",
    ],
    highlights: [
      "Vue.js, Nuxt.js 기반 Kubernetes Monitoring UI 리뉴얼",
      "KendoGrid를 커스터마이징해 그리드 안에 Highcharts 기반 메트릭 트렌드 차트 구현",
      "대량의 모니터링 데이터를 빠르게 탐색할 수 있도록 데이터 시각화 방식과 화면 흐름 개선",
      "깊은 메뉴 구조에서도 현재 위치를 쉽게 파악할 수 있도록 Breadcrumb UI를 설계, 개발하고 Kubernetes Monitoring 메뉴에 1차 적용 후 플랫폼 전반의 공통 탐색 패턴으로 확장",
      "운영자의 상세 화면 이동 및 데이터 비교 흐름을 고려해 화면 구조 개선",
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
    summary: "학생용 학습 앱 '오답노트'의 WebView 화면을 프로젝트 초기 셋업부터 배포 환경 구축까지 담당했습니다.",
    highlights: [
      "Vue.js 기반 학생용 앱 '오답노트' WebView 화면 개발",
      "Android, iOS Client Interface 연동 및 플랫폼별 동작 차이 대응",
      "프로젝트 초기 셋업부터 Jenkins, Nginx 기반 배포 환경 구축까지 담당",
    ],
    sections: [
      {
        title: "학습 화면 표시 품질 개선",
        items: [
          "지문이 늦게 그려져 스크롤 위치가 어긋나는 문제를 확인하고, 렌더링 이후 위치를 맞추도록 개선",
          "전체 조회 시 첫 문항이 아닌 지문 기준으로 스크롤되도록 조정해 문제를 읽는 흐름에 맞춤",
          "smoothscroll-polyfill을 적용해 앱 WebView에서도 스크롤 이동이 자연스럽게 동작하도록 개선",
          "고어(옛한글)가 포함된 지문은 전용 폰트를 적용해 원문 그대로 표시",
          "지문 이미지를 화면 폭에 맞춰 리사이징하고 지문, 문항, 선지의 여백 기준을 통일",
          "네비게이션 터치 영역을 넓혀 모바일에서 문항 이동이 쉽도록 사용성 개선",
        ],
      },
      {
        title: "앱 연동과 개발 환경",
        items: [
          "WebView 연동 URL과 콜백 함수 규격을 정리해 Android, iOS 개발자에게 전달",
          "쿼리 파라미터로 특정 지문에 바로 이동하는 기능과 EBS 연계 태그, 지문 해설 연동 개발",
          "Android 원격 디버깅 환경을 구성해 실제 기기의 WebView 이슈를 직접 확인",
          "GA를 연동해 학습 화면 사용 데이터 수집",
        ],
      },
      {
        title: "배포 환경 구축",
        items: [
          "프론트엔드 모듈을 분리하고 개발, 운영 서버의 Nginx 환경 구성",
          "Jenkins와 GitHub를 연동해 빌드부터 Nginx 재시작까지 배포 과정 자동화",
          "SPA history 모드 라우팅을 Nginx 설정으로 처리해 새로고침, 직접 접근 시에도 화면이 정상 표시되도록 구성",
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
    summary: "Grid 중심이던 보안 솔루션의 메인 화면을 사용자 맞춤형 위젯 대시보드로 전환했습니다.",
    highlights: [
      "ExtJS 기반 차세대 솔루션 메인 대시보드 개발",
      "기존 Grid 중심 화면을 사용자 맞춤형 위젯형 대시보드 구조로 전환",
      "Drag & Drop 기반 위젯 배치와 통계, 모니터링 차트형 위젯, 주기적 데이터 갱신 구현",
    ],
    sections: [
      {
        title: "위젯 요구사항 정의",
        items: [
          "핵심 기능을 위젯으로 요약해 사용자가 메인 화면에서 바로 판단할 수 있도록 하는 것을 목표로 기획팀과 요구사항 정리",
          "사용자 권한에 따라 추가할 수 있는 위젯이 달라지도록 권한 기반 위젯 구성 규칙 정의",
          "위젯 위치를 편집하면 즉시 개인화가 반영되고, 상세 화면이 있는 위젯은 해당 페이지로 연결되도록 설계",
        ],
      },
      {
        title: "단계별 위젯 개발",
        items: [
          "1차: 공지사항, 사용자 정보, 결재, 접속 세션 현황, 사용자 접속 현황과 주요 메뉴 바로가기 5종까지 위젯 10종 개발",
          "2차: 자원, 라이선스, 사용자, 장비 현황과 알림, 시스템 리소스 모니터링 위젯 6종 추가",
          "로그인 사용자별 네비게이션과 위젯 개인화, 브라우저 해상도에 따른 위젯 배치 재구성",
          "메뉴 관리 화면에서 위젯을 추가할 수 있도록 연결하고, 주기적 갱신 시 차트가 조각 단위로 자연스럽게 전환되도록 개선",
        ],
      },
      {
        title: "성능 검증",
        items: [
          "대량 데이터를 다루는 클립보드 그리드를 열과 행 규모별로 나눠 소요 시간과 메모리 사용량을 측정",
          "브라우저별 결과를 비교해 성능 테스트 문서로 정리하고 화면 설계 기준으로 활용",
          "메인 화면의 메모리 변화를 측정해 누수 지점을 찾고 메모리 사용을 최적화",
        ],
      },
      {
        title: "공통 UI 컴포넌트",
        items: [
          "조회 조건과 입력 폼에 함께 쓰는 날짜, 시간 범위 컴포넌트 신규 개발",
          "콤보박스를 공통 코드 기반으로 확장하고 날짜, 입력 필드 컴포넌트 보완",
        ],
      },
    ],
    stack: [{ category: "Frontend", items: ["ExtJS", "JavaScript", "Chart.js"] }],
  },
  {
    slug: "approval-flow",
    title: "결재 솔루션 흐름 개발",
    company: "넷앤드",
    period: "2016.05 ~ 2018.03",
    color: "lilac",
    featured: false,
    summary:
      "접근통제 솔루션의 결재 모듈에서 상신부터 결재, 정책 반영까지 이어지는 흐름을 화면과 백엔드 로직으로 함께 만들었습니다.",
    background: [
      "접근통제 솔루션에서는 계정 발급, 접근 권한, 장비 권한 같은 요청이 모두 결재를 거쳐 반영됩니다. 결재 흐름이 명확해야 사용자는 요청을 쉽게 올리고, 결재자는 빠르게 판단할 수 있습니다.",
      "상신 화면과 결재 라인, 결재 처리 흐름의 UI/UX와 백엔드 로직을 함께 작성하며 결재 솔루션이 하나의 일관된 흐름으로 동작하도록 만들었습니다.",
    ],
    highlights: [
      "상신 작성, 상세보기, 상신 페이지 관리, 결재 라인 편집 등 결재 솔루션 화면 UI/UX 개발",
      "결재 라인 규칙을 정리하고 상신 단계에서 잘못된 결재 라인이 만들어지지 않도록 검증 로직 구현",
      "상신 템플릿 옵션을 확장하고 템플릿별로 결재 라인을 매핑하는 조회 로직 추가",
      "결재 진행 단계에 맞춰 상신자, 결재자, 참조자에게 전달되는 결재 알림 설계, 개발",
      "결재 시나리오와 결재 개발 교육 문서를 작성하고 사내 개발자 대상 교육 진행",
    ],
    sections: [
      {
        title: "결재 흐름과 결재 라인 규칙",
        items: [
          "결재자마다 결재나 합의 중 하나를 반드시 지정하고, 후결로만 구성된 결재 라인은 상신할 수 없도록 규칙 정리",
          "같은 단계에 동일한 결재자가 중복되지 않도록 하고, 상신자가 결재자를 직접 추가할 때 이미 지정된 결재자는 제외",
          "비상결재, 결재 권한 위임과 회수까지 결재 처리 흐름에 포함해 단계별 결재와 일괄 결재를 검증",
        ],
      },
      {
        title: "상신 화면과 템플릿",
        items: [
          "상신 템플릿에서 설정할 수 있는 입력 타입을 확장하고, 장비 정보가 바뀌는 템플릿에도 결재 라인이 매핑되도록 조회 로직 추가",
          "화면마다 달랐던 상신, 상세보기 유효성 검사를 하나의 기준으로 통일해 분석과 유지보수 부담 완화",
          "재상신, 보관 후 상신 시 계정 ID 중복 확인처럼 실제 운영 흐름에서 나오는 예외 케이스 대응",
        ],
      },
      {
        title: "결재 진행 알림",
        items: [
          "결재 프로세스의 모든 단계를 따라 알림 대상을 정리하고 상신, 결재, 정책, 위임 4개 분류로 정의",
          "전결, 합의, 반려, 비상결재 등 처리 방식에 따라 달라지는 알림 발생 주체와 수신 대상 규칙 설계",
          "상신부터 정책 반영까지 전체 사이클을 반복 테스트해 알림이 실제 처리 순서대로 도착하도록 조정",
        ],
      },
      {
        title: "교육과 문서화",
        items: [
          "결재 시나리오와 결재 개발 교육 문서를 작성해 솔루션 개발자가 결재 모듈을 같은 기준으로 사용하도록 정리",
          "공통 UI 라이브러리 사용법과 결재 개발 목적, UI 구성을 주제로 사내 교육을 진행하고 교육에서 나온 요구사항을 반영",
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
    name: "프리랜서",
    period: "2025.10 ~ 2026.01",
    duration: "4개월",
    type: "프리랜서",
    duties: ["경기도서관 관리자 대시보드 개발"],
    projectSlugs: ["library-dashboard"],
  },
  {
    name: "주식회사 세컨신드롬",
    period: "2023.02 ~ 2025.08",
    duration: "2년 7개월",
    type: "정규직",
    duties: [
      "프론트엔드 업무 리딩 (일정, 업무 우선순위 관리 및 분배)",
      "Next.js Page Router 기반 O2O 서비스 '미니창고 다락' 개발",
      "B2B, 파트너 관리 시스템 및 백오피스 개발",
      "Hybrid App 전환 및 Bridge Interface 설계/개발",
      "GitHub Actions 기반 CI/CD 파이프라인 개선",
      "네이버페이 결제 연동, 결제 프로세스 개선",
      "지점맵 시스템 구축 및 업무 프로세스 표준화",
    ],
    stack: [
      { category: "Frontend", items: ["React.js", "Next.js", "TypeScript", "JavaScript(ES6+)"] },
      { category: "UI & Styling", items: ["HTML5", "CSS3", "SCSS", "Ant Design", "TailwindCSS"] },
      { category: "Visualization", items: ["Recharts"] },
      { category: "State & Data", items: ["TanStack Query", "Redux", "Zustand"] },
      { category: "Infrastructure", items: ["GitHub Actions", "AWS(CloudFront, Lambda, S3)", "Vercel"] },
    ],
    projectSlugs: ["frontend-system", "hybrid-app", "branch-map", "backoffice"],
  },
  {
    name: "더화이트커뮤니케이션(주)",
    period: "2022.03 ~ 2023.01",
    duration: "11개월",
    type: "정규직",
    duties: [
      "Vue.js 기반 B2B SaaS 서비스 Cloudgate, Sellergate 및 백오피스 개발/유지보수",
      "프론트엔드 PL 역할로 일정 관리, 작업 분배, 프로젝트 진행 관리 수행",
      "GitFlow, ESLint, Prettier, 코딩 컨벤션 도입을 통한 협업 프로세스 정비",
      "Vue.js, Vuex, JavaScript 관련 코딩 컨벤션 작성 및 개발 가이드 문서화",
      "GitHub Actions 기반 CI/CD 자동화 환경 구축 및 배포 스크립트 표준화",
      "중복 API 호출, Vuex/EventBus 기반 데이터 흐름, 레거시 코드 구조 개선",
      "사용자/관리자 화면 구조 분리 및 운영 이슈 대응",
    ],
    stack: [
      { category: "Frontend", items: ["Vue.js", "Vuex", "JavaScript(ES6+)"] },
      { category: "Infrastructure", items: ["GitHub Actions", "AWS EC2"] },
    ],
    projectSlugs: ["cloudgate"],
  },
  {
    name: "(주)스마일게이트스토브",
    period: "2021.04 ~ 2022.02",
    duration: "11개월",
    type: "정규직",
    duties: [
      "Vue.js, Nuxt.js 기반 인프라 자동화 플랫폼 SIP 개발 및 유지보수",
      "플랫폼을 직접 사용, 테스트해 UI/UX 개선 과제 17건을 도출하고 관련 팀 피드백을 반영해 개선",
      "Kubernetes Monitoring, Metric Monitoring 등 운영 플랫폼 UI/UX 개선",
      "Highcharts, KendoGrid 기반 데이터 시각화 및 차트 렌더링 성능 최적화",
      "공통 컴포넌트 개발 및 화면별 컴포넌트 구조 개선",
      "jQuery 기반 레거시 컴포넌트를 Bootstrap-Vue 기반으로 마이그레이션",
      "Vue-i18n 기반 국문/영문 다국어 지원 기능 개발",
      "Cypress 기반 E2E 테스트 환경 점진적 도입",
      "사용자 권한 관리 기능 운영 및 권한별 UI/접근 정책 적용",
      "프론트엔드 일정 관리, 개발 가이드라인 및 코딩 컨벤션 정립",
    ],
    stack: [
      { category: "Frontend", items: ["Vue.js", "Nuxt.js", "Vuex", "Vue-i18n", "JavaScript(ES6+)"] },
      { category: "UI & Visualization", items: ["KendoGrid", "Highcharts"] },
      { category: "Testing & CI/CD", items: ["Cypress", "GitLab"] },
    ],
    projectSlugs: ["k8s-monitoring"],
  },
  {
    name: "(주)이감",
    period: "2020.04 ~ 2021.02",
    duration: "11개월",
    type: "정규직",
    duties: [
      "Vue.js 기반 학습 서비스 및 백오피스 프론트엔드 개발",
      "Vue-cli 기반 프로젝트 초기 셋업 및 프론트엔드 구조 설계",
      "AWS EC2, Jenkins, Nginx 기반 배포 환경 구축",
      "학습 앱 '오답노트' WebView 화면 개발 및 Client Interface 연동",
      "백오피스 UI 개발, API 연동, 화면 구조 표준화 수행",
      "공통 UI 및 개발 가이드라인 정의, 백엔드 개발자 대상 UI 개발 가이드 제공",
      "신규 입사자 대상 Vue.js 교육과 Git 사용법 교육 진행, 백엔드 코드 PR 리뷰 규칙 합의",
      "백엔드, Android, iOS 개발자와 협업하며 Web/App 연동 기능 개발",
      "프론트엔드 일정 관리 및 프로젝트 관리",
    ],
    stack: [
      { category: "Frontend", items: ["Vue.js", "Vuex", "JavaScript(ES6+)"] },
      { category: "Infrastructure", items: ["AWS EC2", "Nginx", "Jenkins"] },
    ],
    projectSlugs: ["wrong-answer-note"],
  },
  {
    name: "엔에이치엔서비스주식회사",
    period: "2019.06 ~ 2020.04",
    duration: "11개월",
    type: "정규직",
    duties: [
      "Vue.js 기반 TOAST Cloud Admin 프론트엔드 개발 및 유지보수",
      "사용자 권한 및 접근 제어 기능 운영 지원",
      "클라우드 서비스 관리자 화면 유지보수 및 운영 부서 요청사항 대응",
      "정기 배포 대응 및 운영 환경에서 발생하는 이슈 개선",
      "공공기관용 클라우드 관리자 서버 및 관련 운영 화면 관리 지원",
    ],
    stack: [
      { category: "Frontend", items: ["Vue.js", "Vuex", "JavaScript"] },
      { category: "Tools", items: ["Dooray"] },
    ],
    projectSlugs: [],
  },
  {
    name: "주식회사 넷앤드",
    period: "2013.12 ~ 2018.04",
    duration: "4년 5개월",
    type: "정규직",
    duties: [
      "On-Premises 기반 접근통제, 계정관리, 결재 솔루션 개발 및 유지보수",
      "입사 후 2년간 Java, Spring, Oracle, MySQL 기반 API와 ExtJS, Flex(ActionScript) 화면을 함께 개발하는 풀스택 역할 수행",
      "이후 2년간 프론트엔드에 집중해 차세대 솔루션 화면 구조 설계 및 공통 UI 컴포넌트 개발",
      "공통 UI 라이브러리 및 개발 가이드라인 정의",
      "다국어(국문, 영문, 중문) 지원 및 크로스 브라우징 대응",
      "삼성증권 통합 계정관리 시스템 구축 및 고객사 상주 개발 수행",
      "사용자 맞춤형 대시보드, 위젯형 화면 개발",
      "결재 솔루션의 상신, 결재 라인, 결재 처리 흐름 개발 및 사내 결재 개발 교육 진행",
      "고객사 요구사항 기반 솔루션 커스터마이징 및 운영 이슈 대응",
    ],
    stack: [
      { category: "Frontend", items: ["ExtJS", "Flex(ActionScript)", "JavaScript"] },
      { category: "Backend", items: ["Java", "Spring"] },
      { category: "Database", items: ["Oracle", "MySQL"] },
    ],
    projectSlugs: ["nextgen-dashboard", "approval-flow"],
  },
];

export const education = [
  { name: "순천향대학교", detail: "컴퓨터공학과, 졸업", period: "2010.03 ~ 2014.02" },
  { name: "온양한올고등학교", detail: "인문계열, 졸업", period: "2007.03 ~ 2010.02" },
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
