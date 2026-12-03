import { Figure } from "./Figure";

/* 차세대 결재 솔루션 개발(넷앤드) 전용 도식 */

const stages = [
  {
    name: "상신 작성",
    desc: "상신 템플릿 입력, 결재 라인 지정",
    alerts: ["미결함 도착", "참조함 도착", "비상결재 도착"],
  },
  {
    name: "결재 라인 검증",
    desc: "잘못된 결재 라인을 상신 단계에서 차단",
    alerts: [],
  },
  {
    name: "결재 처리",
    desc: "결재, 합의, 반려와 비상결재 처리",
    alerts: ["결재 승인", "결재 반려", "결재 완결"],
  },
  {
    name: "정책 반영",
    desc: "결재 완료된 계정, 권한 요청을 솔루션에 반영",
    alerts: ["정책 미리 알림", "정책 반영", "정책 실패"],
  },
];

export function ApprovalFlow() {
  return (
    <Figure caption="상신부터 정책 반영까지의 결재 흐름과 단계별 알림">
      <ol className="grid gap-3 @lg:grid-cols-2 @4xl:grid-cols-4">
        {stages.map((s, i) => (
          <li key={s.name} className="flex flex-col gap-3">
            <div className={`rounded-md p-4 @3xl:min-h-32 ${i === stages.length - 1 ? "bg-block-lime" : "bg-surface-soft"}`}>
              <p className="text-caption">STEP {i + 1}</p>
              <p className="mt-1 text-[17px] font-[600]">{s.name}</p>
              <p className="mt-1 text-body-sm">{s.desc}</p>
            </div>
            {s.alerts.length > 0 && (
              <ul className="flex flex-wrap gap-1.5">
                {s.alerts.map((a) => (
                  <li key={a} className="rounded-pill bg-accent-soft px-2.5 py-1 text-[13px] font-[500] text-accent-strong">
                    {a}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
      <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-body-sm">
        <span className="rounded-pill bg-accent-soft px-2.5 py-1 text-[13px] font-[500] text-accent-strong">알림</span>
        결재 권한 위임, 회수 알림은 결재 위임 관리에서 별도로 발생
      </p>
    </Figure>
  );
}

export const approvalFlowDiagrams = {
  background: <ApprovalFlow />,
};
