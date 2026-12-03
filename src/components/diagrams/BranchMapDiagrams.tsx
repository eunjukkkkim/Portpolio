import type { ReactNode } from "react";
import { Figure } from "./Figure";

/* 지점맵 프로젝트 전용 도식. 실제 지점 도면이 아닌 일반화한 형태로 그린다. */

const journey = [
  { title: "계약 완료", desc: "마이페이지 이용 내역 진입" },
  { title: "유닛 번호 확인", desc: "번호가 텍스트로만 제공", pain: "위치 정보 없음" },
  { title: "지점맵 팝업 열기", desc: "지점 전체를 담은 이미지", pain: "번호와 맵을 직접 대조" },
  { title: "확대해서 찾기", desc: "모바일의 작은 팝업", pain: "확대하면 이미지가 깨짐" },
];

export function JourneyDiagram() {
  return (
    <Figure caption="계약 후 내 유닛을 찾기까지의 사용자 여정 (AS-IS)">
      <ol className="grid gap-3 @lg:grid-cols-2 @4xl:grid-cols-4">
        {journey.map((s, i) => (
          <li key={s.title} className="relative flex flex-col">
            <div className="rounded-md bg-surface-soft p-4">
              <p className="text-caption">Step 0{i + 1}</p>
              <p className="mt-2 text-[17px] font-[600]">{s.title}</p>
              <p className="mt-1 text-body-sm">{s.desc}</p>
            </div>
            {s.pain && (
              <p
                className={`mt-2 self-start rounded-sm bg-block-coral px-2.5 py-1.5 text-[14px] font-[500] ${
                  i % 2 ? "rotate-[1.2deg]" : "-rotate-[1.2deg]"
                }`}
              >
                {s.pain}
              </p>
            )}
            {i < journey.length - 1 && (
              <span aria-hidden="true" className="absolute top-8 -right-3 z-10 hidden text-[15px] @4xl:block">
                →
              </span>
            )}
          </li>
        ))}
      </ol>
    </Figure>
  );
}

// 일반화한 지점 평면: 3개 열 × 2줄 × 6행 유닛
const COLS = [40, 120, 200];
const ROWS = 6;
const UW = 24;
const UH = 20;
const TARGET = { col: 2, sub: 0, row: 2 };

function Units({ highlight }: { highlight: boolean }) {
  const cells: ReactNode[] = [];
  COLS.forEach((x0, c) => {
    [0, 1].forEach((sub) => {
      for (let r = 0; r < ROWS; r++) {
        const x = x0 + sub * UW;
        const y = 44 + r * UH;
        const isTarget = highlight && c === TARGET.col && sub === TARGET.sub && r === TARGET.row;
        cells.push(
          <rect
            key={`${c}-${sub}-${r}`}
            x={x}
            y={y}
            width={UW}
            height={UH}
            fill={isTarget ? "#2f6fd0" : highlight ? "#fff" : "#e5e7eb"}
            stroke={highlight ? "#2f6fd0" : "#c3c8d0"}
            strokeWidth={highlight ? 0.8 : 0.6}
          />,
        );
      }
    });
  });
  return <>{cells}</>;
}

export function MapBeforeAfter() {
  const tx = COLS[TARGET.col] + TARGET.sub * UW;
  const ty = 44 + TARGET.row * UH;
  return (
    <div className="grid gap-6 @2xl:grid-cols-2">
      <Figure caption="이미지 지점맵: 번호와 위치가 분리됨">
        <div className="rounded-md border border-hairline p-4">
          <p className="mb-3 inline-flex rounded-sm bg-surface-soft px-2.5 py-1 text-[14px] font-[500]">
            내 유닛 번호: <span className="ml-1 font-[700]">S07</span>
          </p>
          <svg viewBox="0 0 300 230" className="w-full" role="img" aria-label="유닛이 표시되지 않은 흐릿한 이미지 지점맵">
            <g style={{ filter: "blur(0.7px)" }}>
              <rect x="20" y="24" width="260" height="180" fill="#f5f6f8" stroke="#c3c8d0" strokeWidth="1.2" />
              <Units highlight={false} />
            </g>
            <text x="150" y="222" textAnchor="middle" fontSize="10" fill="#6b7280">
              S07은 어디에 있지?
            </text>
          </svg>
        </div>
      </Figure>

      <Figure caption="데이터화된 SVG 지점맵: 유닛 데이터를 매핑해 내 유닛 위치를 직접 표현">
        <div className="rounded-md border border-accent p-4">
          <p className="mb-3 inline-flex rounded-sm bg-block-lime px-2.5 py-1 text-[14px] font-[500]">
            유닛 데이터 매핑, 위치 하이라이트
          </p>
          <svg viewBox="0 0 300 230" className="w-full" role="img" aria-label="내 유닛 위치가 하이라이트된 SVG 지점맵">
            <rect x="20" y="24" width="260" height="180" fill="#fff" stroke="#2f6fd0" strokeWidth="1.4" />
            <Units highlight />
            <text x={tx + UW / 2} y={ty + 13.5} textAnchor="middle" fontSize="8" fontWeight="700" fill="#fff">
              S07
            </text>
            <g transform={`translate(${tx + UW + 4}, ${ty - 18})`}>
              <rect width="50" height="16" rx="8" fill="#2f6fd0" />
              <text x="25" y="11" textAnchor="middle" fontSize="8" fill="#fff">
                내 유닛
              </text>
            </g>
          </svg>
        </div>
      </Figure>
    </div>
  );
}

const sources = [
  { name: "Google Drive", desc: "CAD 도면, 1~24호점 이미지. 문자 발송용, 맵 전용 이미지가 따로 존재" },
  { name: "Figma", desc: "도입 초기로, 필요할 때마다 작업한 일부 지점만 존재" },
  { name: "Sketch", desc: "33~56호점 지점맵 파일" },
  { name: "어드민 에디터", desc: "프론트 어드민 프로젝트 내부에 저장되어 어드민 밖에서 활용하기 어려움" },
];

const flow = [
  { name: "디자인 리소스", desc: "SVG export 규칙, 작성 기준에 맞춰 제작", tone: "bg-surface-soft" },
  { name: "어드민 지점맵 에디터", desc: "조회, 수정, 업로드, 생성 규칙 검증", tone: "bg-surface-soft" },
  { name: "AWS S3", desc: "SVG 지점맵 단일 저장소 + 유닛 데이터 매핑", tone: "bg-block-lime" },
  { name: "서비스 Web, App WebView", desc: "내 유닛 위치 확인, 유닛 제어", tone: "bg-surface-soft" },
];
const flowEdges = ["export", "업로드", "요청 / 응답"];

export function ResourceFlowDiagram() {
  return (
    <div className="space-y-12">
      <Figure caption="AS-IS: 부서, 도구별로 흩어진 지점맵 리소스">
        <div className="grid gap-3 @lg:grid-cols-2 @4xl:grid-cols-4">
          {sources.map((s) => (
            <div key={s.name} className="rounded-md border border-dashed border-ink-soft/50 p-4">
              <p className="text-eyebrow">{s.name}</p>
              <p className="mt-2 text-body-sm">{s.desc}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 inline-flex rounded-sm bg-block-coral px-2.5 py-1.5 text-[14px] font-[500]">
          지점별로 찾아 들어가야 하고 리소스 구조가 달라 중복, 반복 확인 발생
        </p>
      </Figure>

      <Figure caption="TO-BE: 하나의 원천에서 관리하고 어디서든 가져다 쓰는 구조">
        <ol className="flex flex-col items-stretch gap-0 @3xl:flex-row @3xl:items-center">
          {flow.map((n, i) => (
            <li key={n.name} className="flex flex-col items-stretch @3xl:flex-1 @3xl:flex-row @3xl:items-center">
              <div className={`rounded-md p-4 @3xl:min-h-32 @3xl:flex-1 ${n.tone}`}>
                <p className="text-[17px] font-[600]">{n.name}</p>
                <p className="mt-1 text-body-sm">{n.desc}</p>
              </div>
              {i < flow.length - 1 && (
                <div className="flex items-center justify-center gap-2 py-2 @3xl:w-20 @3xl:flex-col @3xl:gap-1 @3xl:py-0">
                  <span aria-hidden="true" className="text-[18px] @3xl:hidden">
                    ↓
                  </span>
                  <span aria-hidden="true" className="hidden text-[18px] @3xl:block">
                    →
                  </span>
                  <span className="text-caption">{flowEdges[i]}</span>
                </div>
              )}
            </li>
          ))}
        </ol>
      </Figure>
    </div>
  );
}

export const branchMapDiagrams = {
  background: (
    <div className="space-y-12">
      <JourneyDiagram />
      <MapBeforeAfter />
    </div>
  ),
  problem: <ResourceFlowDiagram />,
};
