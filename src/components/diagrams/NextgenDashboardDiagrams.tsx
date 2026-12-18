import { Figure } from "./Figure";
import { FlowRow } from "./FrontendSystemDiagrams";

/* 차세대 솔루션 메인 대시보드(넷앤드) 전용 도식 */

const phases = [
  {
    label: "1차",
    count: 10,
    groups: [
      { name: "기본 위젯", items: ["공지사항", "사용자 정보", "결재", "접속 세션 현황", "사용자 접속 현황"] },
      { name: "바로가기 위젯", items: ["사용자 관리", "장비 관리", "환경 설정", "접근 권한 설정", "시스템 접근 이력"] },
    ],
  },
  {
    label: "2차",
    count: 6,
    groups: [
      { name: "현황, 모니터링 위젯", items: ["자원 현황", "라이선스 현황", "사용자 현황", "장비 현황", "알림", "시스템 리소스 모니터링"] },
    ],
  },
];

export function WidgetPhases() {
  return (
    <Figure caption="단계별로 개발한 위젯 구성">
      <div className="grid gap-3 @3xl:grid-cols-[1.6fr_1fr]">
        {phases.map((p) => (
          <div key={p.label} className="rounded-md bg-surface-soft p-5">
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-[17px] font-[600]">{p.label} 개발</p>
              <p className="text-[28px] leading-none font-[400] tracking-tight">
                {p.count}
                <span className="ml-0.5 text-[14px]">종</span>
              </p>
            </div>
            <div className="mt-4 grid gap-4 border-t border-hairline pt-4 @lg:grid-cols-2">
              {p.groups.map((g) => (
                <div key={g.name} className={p.groups.length === 1 ? "@lg:col-span-2" : ""}>
                  <p className="text-caption">{g.name}</p>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {g.items.map((it) => (
                      <li key={it} className="rounded-pill bg-white px-2.5 py-1 text-[13px] font-[500] ring-1 ring-hairline">
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Figure>
  );
}

export function WidgetRules() {
  return (
    <Figure caption="위젯 개인화 규칙">
      <FlowRow
        edges={["", "", ""]}
        nodes={[
          { name: "권한 확인", desc: "사용자 권한에 맞는 위젯만 추가 가능" },
          { name: "위치 편집", desc: "편집 즉시 사용자별로 개인화 저장" },
          { name: "해상도 대응", desc: "브라우저 해상도에 따라 위젯 재배치" },
          { name: "상세 이동", desc: "관련 화면이 있는 위젯은 해당 페이지로 연결", accent: true },
        ]}
      />
    </Figure>
  );
}

export const nextgenDashboardDiagrams = {
  sections: {
    "메인 화면에서 바로 판단할 수 없던 문제": <WidgetRules />,
    "위젯이 늘어나도 같은 규칙으로 만들기": <WidgetPhases />,
  },
};
