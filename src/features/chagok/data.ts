// 차곡차곡 소개 페이지의 문구와 수치.
// 근거: 차곡차곡 저장소 origin/main (v1.2.0, 2026-11-20) 기준 분석. 사용자 수와 매출은 쓰지 않는다.

export const chagok = {
  name: "차곡차곡",
  tagline: "칸을 하나씩 채워 습관을 쌓는 iOS 앱",
  intro:
    "목표를 정하고 한 번 할 때마다 판에 스티커를 붙이는 습관 기록 앱입니다. 기획, 디자인, 개발, 서버 운영, 출시를 혼자 맡았고, Claude Code와 함께 만들면서 결과를 검증하는 규칙을 먼저 세웠습니다.",
  links: {
    appStore: "https://apps.apple.com/kr/app/id6824725721",
    landing: "https://chagok.novum-lab.com",
    // 배포 후 채운다. 비어 있으면 표시하지 않는다.
    storybook: "",
    portfolio: "/",
  },
};

// LCD 패널에 보여 줄 숫자
export const stats = [
  { value: "1", unit: "개월", label: "기획부터 App Store 배포까지" },
  { value: "5", unit: "번", label: "1.0부터 1.2.0까지 낸 버전" },
  { value: "7", unit: "개국", label: "출시 국가, 한국어와 영어, 일본어" },
  { value: "1,453", unit: "개", label: "자동 테스트 케이스 (JS/TS)" },
];

export const releases = [
  { date: "10.30", title: "v1.0.0", note: "출시 후보 태그" },
  { date: "11.03", title: "App Store 공개", note: "한국" },
  { date: "11.06", title: "v1.1.0", note: "친구와 함께 채우는 목표" },
  { date: "11.12", title: "v1.1.1", note: "" },
  { date: "11.15", title: "v1.1.2", note: "" },
  { date: "11.20", title: "v1.2.0", note: "일본어 지원" },
];

export const features = [
  "칸 수를 정해 채우는 적립판과 날짜에 붙이는 달력판",
  "홈 화면 위젯 3종과 Apple Watch 앱에서 바로 기록",
  "친구와 최대 6명이 같은 목표를 함께 채우기",
  "로그인 없이 기기에 먼저 저장하고, Apple, Google, 카카오 로그인 시 백업",
];

// 설계에서 내린 결정. 문제와 결정, 근거를 짝으로 둔다.
export const decisions = [
  {
    title: "기기가 먼저, 서버는 백업",
    problem: "오프라인이거나 로그인하지 않아도 기록이 끊기면 안 됐습니다.",
    decision: [
      "모든 기록의 원본을 기기 SQLite에 두고, 쓰기와 백업 대기열(outbox) 등록을 같은 트랜잭션으로 묶어 저장은 됐는데 백업에서 빠지는 틈을 없앴습니다.",
      "전송기는 변경을 잠깐 모았다가 행의 현재 상태를 올리고, 실패하면 간격을 늘려 다시 시도합니다.",
      "서버는 더 최근 수정이 이기는 규칙, 삭제 표시, 전역 순번 커서로 받아 오기를 씁니다. 새 기기 복원에서 충돌이 나면 사용자가 고릅니다.",
    ],
  },
  {
    title: "위젯과 워치는 요청만 남긴다",
    problem: "앱, 위젯, 워치가 같은 판을 동시에 건드리면 칸 번호와 완성 판단이 어긋날 수 있었습니다.",
    decision: [
      "위젯과 워치는 화면을 그리고 누른 요청만 남기고, 칸 번호와 날짜, 완성 판단은 폰 앱의 같은 코드가 순서대로 반영합니다.",
      "처리한 요청 id를 최근 200개까지 기억해 같은 요청을 두 번 처리하지 않습니다.",
    ],
  },
  {
    title: "읽기는 RLS, 쓰기는 함수로만",
    problem: "앱이 서버 표에 직접 쓰면 권한 검사가 흩어지고 실수 하나가 데이터 손상으로 이어집니다.",
    decision: [
      "10개 표 모두 RLS를 켜고 읽기만 열었습니다. 쓰기는 권한을 검사하는 서버 함수(security definer RPC)로만 받습니다.",
      "초대 코드는 12자리로 늘리고 IP별 실패 횟수를 제한해 무차별 대입을 막았습니다.",
      "계정 삭제, Apple 토큰 폐기, 카카오 연결 해제 웹훅 등은 Edge Functions 5개로 처리합니다.",
    ],
  },
];

// 문제, 시도, 결과
export const problems = [
  {
    title: "위젯 동기화와 판 저장이 겹치면 database is locked",
    problem: "실기기에서 위젯 동기화 읽기와 판 저장이 겹치면 즉시 실패해 판이 저장 중 상태로 멈췄습니다.",
    tried: "배타 트랜잭션이 별도 연결을 여는 구조와 저널 모드, 대기 시간을 분석했습니다.",
    result: "WAL 모드와 5초 대기 시간으로 바꾸고, 트랜잭션 연결도 첫 쿼리 전에 대기 시간을 걸어 겹쳐도 기다렸다 처리하게 했습니다.",
  },
  {
    title: "기기가 바쁠 때 화면이 크기 0으로 남는 문제",
    problem: "빌드 직후 첫 실행처럼 기기가 바쁠 때 첫 layout 이벤트가 오지 않아 판과 테두리가 그려지지 않았습니다.",
    tried: "CPU 부하를 걸고 콜드 스타트를 반복해 재현했습니다.",
    result: "첫 크기를 직접 읽는 훅으로 바꾸고, layout 이벤트 없이 렌더링하는 테스트를 먼저 만들어 고치기 전에는 실패하도록 고정했습니다.",
  },
  {
    title: "공개된 1.0을 깨지 않고 서버 구조 다시 만들기",
    problem: "함께 채우는 목표를 넣으려면 서버 표를 새로 짜야 했는데, 이미 공개된 1.0 앱은 옛 함수를 부르고 있었습니다.",
    tried: "표는 새로 짜되 1.0이 부르는 함수는 이름과 입출력을 그대로 두고 안쪽만 새 표로 옮겼습니다.",
    result: "기존 계약 테스트를 고치지 않고 통과하는 것을 조건으로 걸어, 1.0과 1.1.0이 같은 서버를 쓰게 했습니다.",
  },
];

// 테스트 영역별 케이스 수
export const tests = [
  { area: "도메인, 저장소, 동기화, 인증, 결제, 위젯, 워치 단위 테스트", count: 918 },
  { area: "디자인 시스템 컴포넌트 테스트", count: 289 },
  { area: "관리자 대시보드", count: 82 },
  { area: "개발 서버에 붙는 통합, 계약 테스트", count: 68 },
  { area: "분석 이벤트의 개인정보 지우기와 동의", count: 43 },
  { area: "화면 테스트", count: 38 },
  { area: "기타", count: 15 },
];

export const operations = [
  { title: "백업", text: "DB와 사진을 매일 암호화해 외부 저장소에 올리고, 복구 연습을 해 결과와 남은 한계를 문서로 남겼습니다." },
  { title: "감시", text: "5분마다 API, 컨테이너, 디스크, 메모리를 점검해 알림을 받고, 서비스 로그는 3개월 보관합니다." },
  { title: "오류와 분석", text: "Sentry는 개인 값을 지운 뒤 보내고, PostHog 이벤트 속성은 타입으로 자유 문자열을 막아 개인정보가 섞이지 않게 했습니다." },
  { title: "관리자 대시보드", text: "비밀번호와 TOTP, 패스키로 로그인하고, DB와 결제, 광고, 스토어 지표를 읽기 전용으로 모아 봅니다." },
];

export const aiWorkflow = {
  rules: [
    "테스트 통과는 확인으로 치지 않고, 직접 써 본 뒤에 커밋한다",
    "확인하지 못한 것은 확인하지 못했다고 그대로 보고한다",
    "애매하면 선택지 3개와 추천을 먼저 낸다",
    "중복 코드를 막기 위해 먼저 찾아볼 곳을 표로 정해 둔다",
  ],
  flow: ["설계 문서", "구현 계획", "구현", "QA 에이전트와 보안 에이전트 병렬 검토", "직접 확인", "출시 스킬"],
  facts: [
    { value: "18", label: "설계 문서" },
    { value: "22", label: "구현 계획" },
    { value: "4", label: "반복 작업 스킬 (시안, 서버, 시뮬레이터 QA, 출시)" },
    { value: "98.6%", label: "AI가 함께 작성한 커밋 비율 (커밋 권한은 사람)" },
  ],
  note: "구현과 분리된 QA 에이전트는 코드를 고치지 못하고, 보안 에이전트는 읽기만 할 수 있게 권한을 나눴습니다. 실수는 PITFALLS 문서에 쌓아 다음 작업에서 먼저 읽게 했습니다.",
};

export const global = [
  "한국, 미국, 호주, 뉴질랜드, 싱가포르, 필리핀, 홍콩 7개국 출시",
  "한국어, 영어, 일본어 번역 키 각 571개. 언어를 더하면 빠진 번역이 타입 검사에 걸리게 구성",
  "미국 텍사스 나이 확인법에 맞춘 광고 제한, 일본 스토어 계정에 맞춘 결제 창과 특정상거래법 고지",
  "현지 대리인이 필요한 나라는 판매국에서 빼는 등 국가별 요건을 출시 결정 문서로 관리",
];

export const designSystem = [
  "W3C 디자인 토큰 형식의 JSON 하나를 색, 글자, 간격 값의 유일한 출처로 사용",
  "Storybook 스토리 파일 25개와 앱 전체 화면 흐름도",
  "디자인 시스템이 앱 데이터 층을 가져오면 린트가 막아, 데이터 없이도 컴포넌트를 그릴 수 있게 유지",
];

export const stack = [
  { category: "앱", items: ["React Native (Expo SDK 57)", "TypeScript", "expo-router", "expo-sqlite", "Reanimated"] },
  { category: "위젯과 워치", items: ["expo-widgets (iOS WidgetKit)", "SwiftUI (Apple Watch)", "WatchConnectivity 네이티브 모듈"] },
  { category: "서버", items: ["Supabase 자체 호스팅 (PostgreSQL, Docker)", "Edge Functions", "RLS"] },
  { category: "결제와 관측", items: ["RevenueCat", "AdMob", "Sentry", "PostHog"] },
  { category: "품질과 배포", items: ["Jest", "Vitest", "Testing Library", "Storybook", "EAS", "GitHub Actions"] },
];

// 출시 흐름. 근거: .github/workflows(start-release, release-tag, storybook), eas.json,
// docs/RELEASE-VERSIONING.md, .claude/skills/ship, 태그와 PR 기록(v1.1.2, v1.2.0은 Actions가 붙임)
export const releaseFlow = [
  {
    step: "다음 버전 브랜치",
    text: "GitHub Actions 수동 실행으로 main 끝에서 release/<버전> 브랜치를 땁니다. 버전 형식, 같은 브랜치나 태그가 이미 있는지, 최근 태그보다 큰지 검사합니다.",
  },
  {
    step: "작업과 확인",
    text: "작업마다 worktree를 나누고, 출시 스킬로 커밋합니다. 직접 써 본 확인이 먼저이고, 그다음 단위 테스트, 컴포넌트 테스트, 타입 검사, 린트, 번들 내보내기를 모두 통과해야 합니다.",
  },
  {
    step: "빌드와 심사",
    text: "EAS Build로 스토어 빌드를 만듭니다. 버전은 사람이 올리고 빌드 번호는 원격에서 자동으로 올라가며, 커밋되지 않은 변경은 빌드하지 않습니다. 심사 메모와 인앱 상품 메모는 문서로 관리합니다.",
  },
  {
    step: "병합과 태그",
    text: "release 브랜치 PR을 main에 합치면 Actions가 병합 커밋에 v<버전> 태그를 붙입니다. v1.1.2와 v1.2.0이 이렇게 붙었습니다.",
  },
  {
    step: "급한 수정",
    text: "심사 반려나 출시한 판의 급한 수정은 main에서 hotfix/<버전>을 따서 고칩니다. 합치면 태그가 다시 낸 빌드의 커밋으로 옮겨집니다.",
  },
];

export const releaseExtras = [
  "랜딩 페이지 저장소는 main에 합치면 서비스별 검사를 돌린 뒤 바뀐 서비스만 서버에 반영",
  "Storybook은 main에 push할 때마다 빌드가 깨지지 않는지 검사",
];
