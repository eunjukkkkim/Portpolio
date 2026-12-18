import { Figure } from "./Figure";
import { FlowRow } from "./FrontendSystemDiagrams";

/* 백오피스 권한 체계 전용 도식 */

const areas = ["지점", "가격", "회원", "계약", "IoT", "대시보드", "홈페이지", "운송", "크라우드", "어드민", "정산", "외부 관리자"];

export function PermissionMapping() {
  return (
    <div className="space-y-12">
      <Figure caption="운영 영역 12개, 권한 코드 50여 개">
        <ul className="flex flex-wrap gap-2">
          {areas.map((a) => (
            <li key={a} className="rounded-sm bg-surface-soft px-3 py-1.5 text-[15px] font-[500]">
              {a}
            </li>
          ))}
        </ul>
      </Figure>

      <Figure caption="권한 코드 → URL → 메뉴: 하나의 기준에서 접근 판단과 메뉴 노출이 함께 파생">
        <FlowRow
          edges={["flatten", "매핑"]}
          nodes={[
            { name: "권한 API 응답", desc: "영역별 계층형 권한 객체" },
            { name: "권한 코드 배열", desc: "재귀적으로 펼쳐 쿠키에 저장 (예: 지점, 유닛, 계약 권한)" },
            { name: "권한 코드 ↔ URL 매핑", desc: "코드별 접근 가능 URL을 하나의 상수로 관리", accent: true },
          ]}
        />
        <div className="mt-3 grid gap-3 @2xl:grid-cols-2">
          <div className="rounded-md border border-hairline p-4">
            <p className="text-caption">파생 1</p>
            <p className="mt-2 text-[17px] font-[600]">middleware: URL 접근 판단</p>
            <p className="mt-1 text-body-sm">허용 URL 목록에 없으면 403, 로그인 직후에는 허용된 첫 URL로 진입</p>
          </div>
          <div className="rounded-md border border-hairline p-4">
            <p className="text-caption">파생 2</p>
            <p className="mt-2 text-[17px] font-[600]">LNB: 메뉴 필터링</p>
            <p className="mt-1 text-body-sm">같은 권한 코드가 있는 메뉴만 렌더링, 클릭 시 해당 코드의 대표 URL로 이동</p>
          </div>
        </div>
      </Figure>
    </div>
  );
}

export function AccessLayers() {
  return (
    <Figure caption="요청이 지나가는 접근 제어 레이어: 라우팅 게이트와 데이터 게이트 분리">
      <FlowRow
        edges={["", "", ""]}
        nodes={[
          { name: "페이지 요청", desc: "/_next/data 요청도 원래 URL로 정규화해 동일 기준으로 판단" },
          {
            name: "middleware (라우팅 게이트)",
            desc: "매 요청 서버에서 권한 확인 후 쿠키 갱신, 허용되지 않은 URL은 403",
            accent: true,
          },
          { name: "페이지, 컴포넌트", desc: "LNB 메뉴 필터링, 탭, 버튼 단위 권한은 조건부 렌더링" },
          {
            name: "Axios 인터셉터 (데이터 게이트)",
            desc: "API가 401이면 로그인, 403이면 권한 없음 화면으로",
            accent: true,
          },
        ]}
      />
    </Figure>
  );
}

export function PageChecklist() {
  return (
    <Figure caption="신규 페이지 권한 연동 체크리스트: 단계별 누락 시 증상">
      <FlowRow
        edges={["", "", "", ""]}
        nodes={[
          { name: "1. URL 상수", desc: "경로 상수 추가", pain: "참조할 URL 없음" },
          { name: "2. 권한 매핑", desc: "권한 코드 ↔ URL", pain: "권한이 있어도 403" },
          { name: "3. LNB 메뉴", desc: "메뉴 항목 등록", pain: "메뉴에 보이지 않음" },
          { name: "4. 라우트 메타", desc: "타이틀, Breadcrumb", pain: "Breadcrumb 미표시" },
          { name: "5. 백엔드", desc: "권한 API에 코드 포함", pain: "권한 응답에 코드 없음" },
        ]}
      />
    </Figure>
  );
}

export const backofficeDiagrams = {
  background: <PermissionMapping />,
  sections: {
    "어느 단계에서 막아야 하는지 기준이 없던 문제": <AccessLayers />,
    "새 화면을 추가할 때마다 연동이 빠지는 문제": <PageChecklist />,
  },
};
