import { Figure } from "./Figure";
import { FlowRow } from "./FrontendSystemDiagrams";

/* 경기도서관 관리자 대시보드 전용 도식 */

const screens = [
  { name: "요약", desc: "실시간 방문자, 층별 분포, 방문 추이, 날씨, 캘린더" },
  { name: "통계", desc: "기간 필터, 층, 구역별 방문자, 시간대 혼잡도, 요일별 체류시간, 재방문율, 방문 동선 Sankey" },
  { name: "상세", desc: "층 지도에서 구역을 선택해 구역별 통계 확인" },
  { name: "리포트", desc: "월간 요약, 3개월 추이, Top 5 랭킹, PDF 다운로드와 외부 공유" },
  { name: "설정", desc: "혼잡도 등급 기준값, 비밀번호" },
];

export function ScreenMap() {
  return (
    <Figure caption="화면 구성: 실시간 확인부터 분석, 공유, 기준 설정까지">
      <ol className="grid gap-3 @lg:grid-cols-2 @4xl:grid-cols-5">
        {screens.map((s, i) => (
          <li key={s.name} className={`rounded-md p-4 ${i === 3 ? "bg-block-lime" : "bg-surface-soft"}`}>
            <p className="text-caption">0{i + 1}</p>
            <p className="mt-2 text-[18px] font-[600]">{s.name}</p>
            <p className="mt-1 text-body-sm">{s.desc}</p>
          </li>
        ))}
      </ol>
    </Figure>
  );
}

const layers = [
  { name: "app", desc: "라우트 구성" },
  { name: "widgets", desc: "페이지 단위로 features를 조합" },
  { name: "features", desc: "summary, statistics, details, report, settings의 UI와 Zustand 스토어" },
  { name: "entities", desc: "도메인별 API 함수와 타입" },
  { name: "shared", desc: "axios 인스턴스, 차트 래퍼, 공통 UI, 훅, 상수" },
];

export function FsdLayers() {
  return (
    <Figure caption="FSD 레이어: 위에서 아래로만 의존">
      <ol className="flex flex-col gap-1.5">
        {layers.map((l, i) => (
          <li
            key={l.name}
            className="grid items-center gap-2 rounded-md bg-surface-soft p-3.5 @lg:grid-cols-[140px_1fr]"
            style={{ marginLeft: `${i * 2}%`, marginRight: `${i * 2}%` }}
          >
            <code className="text-[16px] font-[600]">{l.name}</code>
            <span className="text-body-sm">{l.desc}</span>
          </li>
        ))}
      </ol>
    </Figure>
  );
}

export function ChartPipeline() {
  return (
    <Figure caption="Sankey 차트가 그려지기까지: 단계마다 비용과 타이밍을 분리">
      <FlowRow
        edges={["", "", "", ""]}
        nodes={[
          { name: "API 응답", desc: "조건이 바뀌면 AbortController로 이전 요청을 취소해 최신 결과만 반영" },
          { name: "데이터 가공", desc: "requestIdleCallback으로 유휴 시간에 노드, 엣지 변환" },
          { name: "변경 감지", desc: "useMemo 변환 + 경량 해시로 데이터가 바뀐 경우에만 렌더링" },
          { name: "라이브러리 로드", desc: "dynamic import, 모듈 Promise 캐싱으로 1회만" },
          { name: "SVG 후처리", desc: "이중 requestAnimationFrame으로 렌더 이후 크기, 스타일 보정", accent: true },
        ]}
      />
    </Figure>
  );
}

export function PdfPipeline() {
  return (
    <Figure caption="PDF 출력: 화면과 같은 결과를 캡처하기 위한 순서">
      <FlowRow
        edges={["", "", "", ""]}
        nodes={[
          { name: "리포트 렌더", desc: "애니메이션, 이벤트 off, 렌더 후 y축 값 보정" },
          { name: "층 지도 rasterize", desc: "SVG 내 이미지 inline 후 4배 해상도 이미지로" },
          { name: "한 프레임 대기", desc: "requestAnimationFrame으로 DOM 반영 확인" },
          { name: "차트 이미지화", desc: "canvas 2배 해상도 PNG, SVG는 data URL 이미지로 교체" },
          { name: "PDF 생성", desc: "html2pdf로 변환, 파일명 지정 다운로드", accent: true },
        ]}
      />
    </Figure>
  );
}

export const libraryDashboardDiagrams = {
  background: <ScreenMap />,
  sections: {
    "다섯 화면이 같은 데이터를 다르게 보여 주는 구조": <FsdLayers />,
    "무거운 차트가 한 화면에 동시에 그려지는 문제": <ChartPipeline />,
    "PDF가 화면과 다르게 나오는 문제": <PdfPipeline />,
  },
};
