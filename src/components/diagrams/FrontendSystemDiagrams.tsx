import { Figure, PainNote } from "./Figure";

/* 프론트 시스템 개선 프로젝트 전용 도식 */

type Node = { name: string; desc: string; pain?: string; accent?: boolean };

// requestAnimationFrame 같은 긴 API 이름은 대문자 앞에서 줄을 바꿀 수 있게 한다
function camelBreaks(text: string) {
  return text.split(/(?<=[a-z])(?=[A-Z])/).flatMap((part, i) => (i ? [<wbr key={i} />, part] : [part]));
}

export function FlowRow({ nodes, edges }: { nodes: Node[]; edges: string[] }) {
  // 단계가 5개 이상이면 가로로 놓았을 때 칸이 좁아 글이 잘게 끊긴다. 이때는 세로 단계로 두고, 넓은 화면에서는 이름과 설명을 한 줄에 놓는다
  if (nodes.length >= 5) return <FlowSteps nodes={nodes} edges={edges} />;
  // 화살표는 칸 사이 간격에 두어 모든 칸이 같은 너비를 갖게 한다. 화살표 설명이 없으면 간격을 좁힌다
  const labeled = edges.some(Boolean);
  return (
    <ol className={`flex flex-col items-stretch @3xl:flex-row ${labeled ? "@3xl:gap-20" : "@3xl:gap-8"}`}>
      {nodes.map((n, i) => (
        <li key={n.name} className="relative flex flex-col items-stretch @3xl:min-w-0 @3xl:flex-1">
          {/* 가로 배치에서 칸 높이를 같은 줄의 가장 긴 칸에 맞춘다 */}
          <div className="flex flex-col gap-2 @3xl:flex-1">
            <div
              className={`rounded-md p-4 break-keep [overflow-wrap:anywhere] @3xl:min-h-28 @3xl:flex-1 ${n.accent ? "bg-block-lime" : "bg-surface-soft"}`}
            >
              <p className="text-[17px] font-[600]">{n.name}</p>
              <p className="mt-1 text-body-sm">{camelBreaks(n.desc)}</p>
            </div>
            {n.pain && <PainNote tilt={i % 2 ? 1.2 : -1.2}>{n.pain}</PainNote>}
          </div>
          {i < nodes.length - 1 && (
            <div
              className={`flex items-center justify-center gap-2 py-2 @3xl:absolute @3xl:top-0 @3xl:left-full @3xl:flex-col @3xl:gap-1 @3xl:pt-10 @3xl:pb-0 ${
                labeled ? "@3xl:w-20" : "@3xl:w-8"
              }`}
            >
              <span aria-hidden="true" className="text-[18px] @3xl:hidden">
                ↓
              </span>
              <span aria-hidden="true" className="hidden text-[18px] @3xl:block">
                →
              </span>
              <span className="text-caption">{edges[i]}</span>
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}

function FlowSteps({ nodes, edges }: { nodes: Node[]; edges: string[] }) {
  return (
    <ol className="flex flex-col">
      {nodes.map((n, i) => (
        <li key={n.name} className="flex flex-col">
          <div
            className={`grid gap-1 rounded-md px-5 py-4 break-keep @3xl:grid-cols-[2rem_11rem_minmax(0,1fr)] @3xl:items-baseline @3xl:gap-4 ${
              n.accent ? "bg-block-lime" : "bg-surface-soft"
            }`}
          >
            <span className="text-number hidden text-[15px] font-[600] text-accent-strong @3xl:block">{String(i + 1).padStart(2, "0")}</span>
            <p className="text-[17px] font-[600]">{n.name}</p>
            <p className="text-body-sm">{n.desc}</p>
            {n.pain && (
              <div className="@3xl:col-start-3">
                <PainNote tilt={i % 2 ? 1.2 : -1.2}>{n.pain}</PainNote>
              </div>
            )}
          </div>
          {i < nodes.length - 1 && (
            <div className="flex items-center justify-center gap-2 py-1.5 text-ink-soft">
              <span aria-hidden="true" className="text-[16px]">
                ↓
              </span>
              {edges[i] && <span className="text-caption">{edges[i]}</span>}
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}

export function DeployArchitecture() {
  return (
    <div className="space-y-12">
      <Figure caption="AS-IS: 서버리스 배포 라이브러리 기반 배포 흐름">
        <FlowRow
          edges={["build", "deploy"]}
          nodes={[
            { name: "GitHub Actions", desc: "배포마다 패키지 전체 설치 (install 약 2분)", pain: "평균 10분, 길면 13분" },
            {
              name: "서버리스 배포 라이브러리",
              desc: "Next.js v12 전용, 2023.03 이후 업데이트 중단",
              pain: "Next.js v13+ 미지원 → 버전업 불가",
            },
            {
              name: "AWS S3 + CloudFront + Lambda",
              desc: "배포할 때마다 Lambda 함수 버전 생성",
              pain: "약 7천 개 누적 → 용량 초과로 배포 실패",
            },
          ]}
        />
      </Figure>
      <Figure caption="TO-BE: Vercel 단일 배포 구조">
        <FlowRow
          edges={["push", "CNAME"]}
          nodes={[
            { name: "GitHub", desc: "Node v20, Next.js v14, SWC, 환경별 env 분리" },
            { name: "Vercel", desc: "빌드, 배포, 환경변수 관리, 배포 1분 후반~3분 이내", accent: true },
            { name: "Route53 → 서비스 도메인", desc: "TXT 레코드 인증 후 CNAME 전환, 서비스별 순차 마이그레이션" },
          ]}
        />
      </Figure>
    </div>
  );
}

const alternatives = [
  {
    name: "SST",
    verdict: "미채택",
    reason: "CloudFormation이 자원을 자동 관리하는 구조라, 프론트 서버 하나에 AWS 거의 모든 자원의 CRUD 권한이 필요",
  },
  {
    name: "Docker + ECR + ECS",
    verdict: "미채택",
    reason: "env 분리, 캐시까지 적용해 테스트했지만 빌드, 배포가 30분 아래로 줄지 않았고 yarn berry 전환 시 모듈 호환도 불안정",
  },
  {
    name: "Self-hosted Runner",
    verdict: "미채택",
    reason: "기존 서버가 예약 인스턴스(RI) 기반이라 서비스마다 새 서버 비용이 발생해 비용 효율이 낮음",
  },
  {
    name: "Vercel",
    verdict: "채택",
    reason: "인프라 비용, 개발 생산성, 유지보수를 종합했을 때 가장 가볍게 운영 가능. 버전업 제약도 해소",
  },
];

export function AlternativesDecision() {
  return (
    <Figure caption="배포 구조 대안 검토: 테스트 후 비용, 권한 범위, 배포 시간, 유지보수 기준으로 판단">
      <ol className="grid gap-3 @lg:grid-cols-2 @4xl:grid-cols-4">
        {alternatives.map((a, i) => {
          const chosen = a.verdict === "채택";
          return (
            <li
              key={a.name}
              className={`flex flex-col rounded-md p-5 ${chosen ? "bg-block-lime ring-1 ring-inset ring-accent" : "border border-dashed border-ink-soft/50"}`}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-caption">Option 0{i + 1}</p>
                <span
                  className={`rounded-pill px-2.5 py-0.5 text-[13px] font-[600] ${
                    chosen ? "bg-accent-strong text-white" : "bg-surface-soft text-ink-soft"
                  }`}
                >
                  {a.verdict}
                </span>
              </div>
              <p className="mt-3 text-[18px] font-[600]">{a.name}</p>
              <p className="mt-2 text-body-sm">{a.reason}</p>
            </li>
          );
        })}
      </ol>
    </Figure>
  );
}

const tradeoffs = [
  {
    axis: "인프라 비용",
    docker: "규모가 커질수록 비용을 직접 통제할 여지가 있음",
    vercel: "트래픽, 규모가 커지면 비용이 오를 수 있음",
  },
  {
    axis: "개발 생산성",
    docker: "구성과 배포가 복잡하고 느림 (테스트 시 30분 이상)",
    vercel: "Next.js에 맞춰져 있어 빠르고 간단 (3분 이내)",
  },
  { axis: "유지보수", docker: "인프라를 팀이 직접 운영, 관리해야 함", vercel: "운영 부담이 적음" },
];

export function TradeoffTable() {
  return (
    <Figure caption="Docker(ECR, ECS) vs Vercel: 세 가지 축의 트레이드오프">
      <div className="overflow-hidden rounded-md border border-hairline">
        <div className="hidden grid-cols-[160px_1fr_1fr] border-b border-hairline bg-surface-soft text-[15px] font-[600] @2xl:grid">
          <span className="p-4">기준</span>
          <span className="p-4">Docker + ECR + ECS</span>
          <span className="bg-block-lime p-4">Vercel (채택)</span>
        </div>
        {tradeoffs.map((t) => (
          <div key={t.axis} className="grid border-b border-hairline @2xl:grid-cols-[160px_1fr_1fr]">
            <span className="px-4 pt-4 text-[15px] font-[600] @2xl:p-4">{t.axis}</span>
            <span className="px-4 pt-2 text-body-sm @2xl:p-4">
              <span className="font-[600] @2xl:hidden">Docker, </span>
              {t.docker}
            </span>
            <span className="px-4 pt-1 pb-4 text-body-sm @2xl:bg-block-lime/30 @2xl:p-4">
              <span className="font-[600] @2xl:hidden">Vercel, </span>
              {t.vercel}
            </span>
          </div>
        ))}
        <div className="grid gap-3 p-4 @2xl:grid-cols-2 @2xl:gap-6 @2xl:p-5">
          <p className="text-body-sm">
            <span className="mr-2 inline-flex rounded-sm px-2 py-0.5 text-[13px] font-[600] bg-surface-soft text-ink-soft">
              후순위로 둔 것
            </span>
            인프라 직접 제어, 규모가 커졌을 때의 잠재적인 비용 절감
          </p>
          <p className="text-body-sm">
            <span className="mr-2 inline-flex rounded-sm bg-accent-strong px-2 py-0.5 text-[13px] font-[600] text-white">
              우선한 것
            </span>
            당시 팀 규모와 운영 리소스에 맞는 개발 생산성, 낮은 운영 부담
          </p>
        </div>
      </div>
    </Figure>
  );
}

// 배포 시간 비교 (단일 계열, 분 단위)
const deployTimes = [
  { label: "기존 AWS 서버리스 배포", value: 10, text: "평균 10분 (최대 13분)" },
  { label: "AWS + install 캐시, 스크립트 개선", value: 7.8, text: "7분 후반" },
  { label: "Docker + ECS 테스트", value: 30, text: "30분 이상" },
  { label: "Vercel (빌드 최적화 전)", value: 13.8, text: "13분 후반" },
  { label: "Vercel + 빌드 최적화", value: 3, text: "1분 후반 ~ 3분 이내", final: true },
];
const DEPLOY_MAX = 30;

export function DeployTimeChart() {
  return (
    <Figure caption="단계별 배포 시간 (분, 캐시 무효화, 태그 생성 시간 제외)">
      <div className="rounded-md border border-hairline p-5 @2xl:p-6">
        <ul className="space-y-4" aria-hidden="true">
          {deployTimes.map((d) => (
            <li key={d.label} className="grid gap-1.5 @2xl:grid-cols-[220px_1fr] @2xl:items-center @2xl:gap-4">
              <span className={`text-body-sm ${d.final ? "font-[700]" : ""}`}>{d.label}</span>
              <div className="flex items-center gap-3" title={`${d.label}: ${d.text}`}>
                <div
                  className={`h-4 rounded-r-[4px] ${d.final ? "bg-accent-strong" : "bg-accent/30"}`}
                  style={{ width: `${(d.value / DEPLOY_MAX) * 100}%`, minWidth: 8 }}
                />
                <span className={`shrink-0 text-[14px] ${d.final ? "font-[700]" : "font-[500]"}`}>{d.text}</span>
              </div>
            </li>
          ))}
        </ul>
        <div className="sr-only"><table>
          <caption>단계별 배포 시간</caption>
          <tbody>
            {deployTimes.map((d) => (
              <tr key={d.label}>
                <th scope="row">{d.label}</th>
                <td>{d.text}</td>
              </tr>
            ))}
          </tbody>
        </table></div>
      </div>
    </Figure>
  );
}

// 번들 크기 전후 비교 (kB): before는 외곽선, after는 채움으로 구분
const bundles = [
  { label: "공통 번들 (First Load JS shared)", before: 489, after: 339 },
  { label: "_app 청크", before: 395, after: 243 },
  { label: "메인 페이지 First Load JS", before: 473, after: 323 },
];
const BUNDLE_MAX = 500;

export function BundleChart() {
  return (
    <Figure caption="빌드 결과 번들 크기 전후 비교 (kB, yarn build 출력 기준)">
      <div className="rounded-md border border-hairline p-5 @2xl:p-6">
        <div className="flex justify-end">
          <ul className="flex gap-4 text-[14px]" aria-label="범례">
            <li className="flex items-center gap-2">
              <span className="inline-block h-3 w-5 rounded-r-[3px] bg-hairline" /> Before
            </li>
            <li className="flex items-center gap-2">
              <span className="inline-block h-3 w-5 rounded-r-[3px] bg-accent-strong" /> After
            </li>
          </ul>
        </div>
        <ul className="mt-5 space-y-5" aria-hidden="true">
          {bundles.map((b) => (
            <li key={b.label} className="grid gap-2 @2xl:grid-cols-[220px_1fr] @2xl:items-center @2xl:gap-4">
              <span className="text-body-sm">{b.label}</span>
              <div className="space-y-[2px]">
                <div className="flex items-center gap-3" title={`${b.label} Before: ${b.before}kB`}>
                  <div
                    className="h-3.5 rounded-r-[4px] bg-hairline"
                    style={{ width: `${(b.before / BUNDLE_MAX) * 85}%` }}
                  />
                  <span className="text-[14px] font-[500]">{b.before}</span>
                </div>
                <div className="flex items-center gap-3" title={`${b.label} After: ${b.after}kB`}>
                  <div className="h-3.5 rounded-r-[4px] bg-accent-strong" style={{ width: `${(b.after / BUNDLE_MAX) * 85}%` }} />
                  <span className="text-[14px] font-[700]">
                    {b.after} <span className="font-[500]">(−{Math.round((1 - b.after / b.before) * 100)}%)</span>
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <div className="sr-only"><table>
          <caption>번들 크기 전후 비교 (kB)</caption>
          <thead>
            <tr>
              <th scope="col">항목</th>
              <th scope="col">Before</th>
              <th scope="col">After</th>
            </tr>
          </thead>
          <tbody>
            {bundles.map((b) => (
              <tr key={b.label}>
                <th scope="row">{b.label}</th>
                <td>{b.before}</td>
                <td>{b.after}</td>
              </tr>
            ))}
          </tbody>
        </table></div>
      </div>
    </Figure>
  );
}

export const frontendSystemDiagrams = {
  background: <DeployArchitecture />,
  problem: (
    <div className="space-y-12">
      <AlternativesDecision />
      <TradeoffTable />
    </div>
  ),
  results: (
    <div className="grid gap-8 @5xl:grid-cols-2">
      <DeployTimeChart />
      <BundleChart />
    </div>
  ),
};
