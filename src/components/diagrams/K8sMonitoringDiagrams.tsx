import { Figure } from "./Figure";
import { FlowRow } from "./FrontendSystemDiagrams";

/* 쿠버네티스 모니터링 리뉴얼(스마일게이트) 전용 도식 */

const categories = [
  {
    name: "목록, 검색",
    count: 4,
    examples: ["검색 조건의 필드명이 없어 기준이 불명확", "정렬 가능한 컬럼을 알 수 없음", "상태값이 텍스트라 한눈에 파악 어려움 → 뱃지"],
  },
  {
    name: "차트, 모니터링",
    count: 2,
    examples: ["범례와 조회 조건 UI가 직관적이지 않음", "실시간 차트의 데이터와 애니메이션 싱크 불일치", "핵심 데이터(차트)보다 부가 정보의 비중이 큼"],
  },
  {
    name: "내비게이션, 화면 흐름",
    count: 5,
    examples: ["1depth 메뉴가 화면 이동과 접기를 동시에 수행 → 액션 분리", "메뉴 접기 아이콘의 의미 혼동", "로그인 후 진입 흐름이 매끄럽지 않음"],
  },
  {
    name: "컴포넌트, 피드백 일관성",
    count: 6,
    examples: ["버튼처럼 보이지 않는 버튼", "팝업 위치, 여백, 시스템 Alert 사용", "로딩 표시와 등록/수정 팝업 동작의 불일치"],
  },
];

export function AuditCategories() {
  const total = categories.reduce((n, c) => n + c.count, 0);
  return (
    <Figure caption={`직접 사용, 테스트하며 정리한 UI/UX 개선 과제 ${total}건: 영역별 분류와 대표 사례`}>
      <ol className="grid gap-3 @lg:grid-cols-2 @4xl:grid-cols-4">
        {categories.map((c) => (
          <li key={c.name} className="flex flex-col rounded-md bg-surface-soft p-5">
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-[17px] font-[600]">{c.name}</p>
              <p className="text-[28px] leading-none font-[400] tracking-tight">
                {c.count}
                <span className="ml-0.5 text-[14px]">건</span>
              </p>
            </div>
            <ul className="mt-4 space-y-2 border-t border-hairline pt-4 text-body-sm">
              {c.examples.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Figure>
  );
}

export function ImprovementProcess() {
  return (
    <Figure caption="점검 결과를 개선으로 연결한 과정">
      <FlowRow
        edges={["", "", "", ""]}
        nodes={[
          { name: "직접 사용, 테스트", desc: "운영자 입장에서 문제 상황을 재현하고 화면별로 기록" },
          { name: "문제 정리, 개선안", desc: "원인과 개선 방향을 함께 제안" },
          { name: "관련 팀 공유, 피드백", desc: "타 팀 관점의 의견을 듣고 개선 방향 조율" },
          { name: "수용, 반영", desc: "공통 컴포넌트와 화면 구조 개선" },
          { name: "공통 패턴 확장", desc: "Kubernetes Monitoring 메뉴에 먼저 적용 후 플랫폼 전반으로", accent: true },
        ]}
      />
    </Figure>
  );
}

export const k8sMonitoringDiagrams = {
  background: (
    <div className="space-y-12">
      <AuditCategories />
      <ImprovementProcess />
    </div>
  ),
};
