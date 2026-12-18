import { Figure } from "./Figure";
import { FlowRow } from "./FrontendSystemDiagrams";

/* 하이브리드 앱 전환 프로젝트 전용 도식 */

export function PaymentFlowDiagram() {
  return (
    <div className="space-y-12">
      <Figure caption="결제 플로우와 위험 구간: 구간이 바뀌어도 컨텍스트가 끊기지 않아야 함">
        <FlowRow
          edges={["", ""]}
          nodes={[
            { name: "결제 구간 진입", desc: "주문, 결제 화면 진입" },
            { name: "인증 / 결제", desc: "WebView와 Native를 오가는 구간", pain: "컨텍스트가 끊기면 결제 도중 이탈" },
            { name: "결제 완료 이후", desc: "완료 처리와 후속 화면", pain: "완료 상태를 받지 못할 위험" },
          ]}
        />
        <p className="mt-4 rounded-md bg-block-lime p-4 text-body-sm">
          <span className="font-[600]">Bridge Interface 명세:</span> 구간마다 Web과 App이 주고받는 인터페이스를 하나의 명세로 정의해 두
          플랫폼이 같은 기준으로 개발
        </p>
      </Figure>

      <Figure caption="개발 방향을 정하고 검증한 순서">
        <FlowRow
          edges={["", "", ""]}
          nodes={[
            { name: "사전 정리", desc: "플랫폼별 사전 준비 작업과 잠재 이슈 목록화" },
            { name: "테스트", desc: "이슈별 동작을 테스트해 개발 방향 결정" },
            { name: "설계, 명세화", desc: "Bridge Interface 설계와 명세서 관리" },
            { name: "크로스 체크", desc: "Native 개발자와 리뷰를 반복하며 검증", accent: true },
          ]}
        />
      </Figure>

      <Figure caption="협업 리듬: 단계에 맞춰 커뮤니케이션 방식 조정">
        <FlowRow
          edges={["", ""]}
          nodes={[
            { name: "초기: 데일리 스크럼", desc: "Web/App의 요구사항과 제약 조건 차이를 매일 맞춤" },
            { name: "개발 집중기: 주 2~3회", desc: "미팅 빈도를 줄여 개발 시간 확보, 우선순위 재정의와 대안 제시" },
            { name: "결과: 협업 기준 명세화", desc: "결제, 인증 플로우를 끊김 없이 유지하고 Web/App 협업 기준 문서화", accent: true },
          ]}
        />
      </Figure>
    </div>
  );
}

const channels = [
  { dir: "Native → Web", obj: "앱 → 웹 브릿지 객체", desc: "앱 초기화, 로그인(토큰 전달), 로그아웃, 뒤로가기" },
  { dir: "Web → iOS", obj: "messageHandlers.postMessage", desc: "메시지 전달 방식" },
  { dir: "Web → Android", obj: "앱 인터페이스 객체", desc: "함수 직접 호출 방식" },
];
const sharedApis = ["로딩 완료 신호", "앱 화면 이동", "외부 브라우저 열기", "툴바 제목, 표시", "네이티브 팝업"];

export function BridgeDiagram() {
  return (
    <Figure caption="window 객체를 매개로 한 3채널 양방향 브릿지">
      <div className="grid items-stretch gap-3 @3xl:grid-cols-[1fr_2fr_1fr]">
        <div className="flex flex-col justify-center rounded-md bg-surface-soft p-5">
          <p className="text-caption">Native App</p>
          <p className="mt-2 text-[20px] font-[600]">iOS, Android</p>
        </div>
        <ul className="flex flex-col gap-2">
          {channels.map((c) => (
            <li key={c.dir} className="rounded-md border border-hairline p-3.5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                <span className="text-[15px] font-[600]">{c.dir}</span>
                <span className="text-caption normal-case">{c.obj}</span>
              </div>
              <p className="mt-1 text-body-sm">{c.desc}</p>
            </li>
          ))}
        </ul>
        <div className="flex flex-col justify-center rounded-md bg-surface-soft p-5">
          <p className="text-caption">Web App</p>
          <p className="mt-2 text-[20px] font-[600]">Next.js</p>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2 rounded-md bg-block-lime p-4">
        <span className="mr-1 text-[15px] font-[600]">iOS, Android 공통 인터페이스</span>
        {sharedApis.map((a) => (
          <span key={a} className="rounded-sm bg-white/60 px-2.5 py-1 text-[14px] font-[500]">
            {a}
          </span>
        ))}
      </div>
    </Figure>
  );
}

const branches = [
  { platform: "iOS", how: "messageHandlers로 postMessage" },
  { platform: "Android", how: "앱 인터페이스 함수 직접 호출" },
  { platform: "Web", how: "Next.js router, window.open" },
];
const fallbacks = [
  { fn: "화면 이동", app: "네이티브 화면 이동", web: "Next.js router" },
  { fn: "외부 브라우저", app: "네이티브 브라우저 열기", web: "window.open()" },
  { fn: "툴바 제목, 표시", app: "네이티브 툴바 제어", web: "no-op" },
  { fn: "네이티브 팝업", app: "네이티브 팝업 열기", web: "외부 링크로 fallback" },
];

export function PlatformAbstraction() {
  return (
    <Figure caption="플랫폼 추상화: 호출하는 쪽은 한 함수만 부르고 분기는 레이어 안에서 처리">
      <div className="flex flex-col items-center">
        <div className="rounded-md bg-navy px-5 py-3 text-white">
          <span className="text-[15px] font-[600]">공통 화면 이동 호출</span>
        </div>
        <span aria-hidden="true" className="py-1 text-[18px]">
          ↓
        </span>
        <div className="rounded-md bg-surface-soft px-5 py-3 text-center">
          <p className="text-[15px] font-[600]">플랫폼 판별</p>
          <p className="text-body-sm">User-Agent로 판별, SSR 지원</p>
        </div>
        <span aria-hidden="true" className="py-1 text-[18px]">
          ↓
        </span>
        <ul className="grid w-full gap-3 @lg:grid-cols-3">
          {branches.map((b) => (
            <li
              key={b.platform}
              className={`rounded-md p-4 text-center ${b.platform === "Web" ? "border border-hairline" : "bg-block-lime"}`}
            >
              <p className="text-[17px] font-[600]">{b.platform}</p>
              <p className="mt-1 text-body-sm">{b.how}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-6 overflow-hidden rounded-md border border-hairline">
        <div className="grid grid-cols-[1fr_1fr_1fr] border-b border-hairline bg-surface-soft text-[14px] font-[600]">
          <span className="p-3">기능</span>
          <span className="p-3">앱</span>
          <span className="p-3">웹</span>
        </div>
        {fallbacks.map((f) => (
          <div key={f.fn} className="grid grid-cols-[1fr_1fr_1fr] border-b border-hairline text-body-sm last:border-b-0">
            <span className="p-3 font-[600]">{f.fn}</span>
            <span className="p-3">{f.app}</span>
            <span className="p-3">{f.web}</span>
          </div>
        ))}
      </div>
    </Figure>
  );
}

const recovery = [
  { when: "1단계(보증금) 실패", action: "페이지 유지, 재시도 가능" },
  { when: "2단계(이용료) 실패", action: "보증금 포함 전체 취소 자동 호출" },
  { when: "서버 확인 API 실패", action: "전체 취소 후 실패 페이지로 이동" },
  { when: "10분 내 2단계 미결제", action: "타임아웃으로 전체 취소" },
  { when: "리다이렉트 후 재마운트", action: "플래그로 결제 확인 API 중복 호출 방지" },
];

export function TwoStepPayment() {
  return (
    <div className="space-y-12">
      <Figure caption="네이버페이 2단계 결제: 보증금과 이용료를 다른 결제 체인으로 순차 처리">
        <FlowRow
          edges={["", "", ""]}
          nodes={[
            { name: "계약 신청", desc: "서버가 주문번호, 금액 발급" },
            { name: "1단계 보증금", desc: "1회성 결제 체인", pain: "모바일은 리다이렉트로 페이지 전환" },
            { name: "2단계 이용료", desc: "정기결제 체인 (빌링키 등록)" },
            { name: "최종 계약 확정", desc: "서버 검증 후 확정", accent: true },
          ]}
        />
        <div className="mt-3 flex flex-wrap items-center gap-2 rounded-md bg-block-lime p-4 text-[14px]">
          <span className="mr-1 text-[15px] font-[600]">sessionStorage 단계별 상태</span>
          <span className="rounded-sm bg-white/60 px-2 py-1">1단계 결제 요청</span>
          <span aria-hidden="true">→</span>
          <span className="rounded-sm bg-white/60 px-2 py-1">1단계 결제 완료</span>
          <span aria-hidden="true">→</span>
          <span className="font-[500]">2단계 완료 페이지에서 1단계 결제 여부 검증</span>
        </div>
      </Figure>

      <Figure caption="실패, 취소 복구 규칙: 돈만 빠져나가고 계약은 안 된 상태를 남기지 않기">
        <div className="overflow-hidden rounded-md border border-hairline">
          {recovery.map((r) => (
            <div key={r.when} className="grid border-b border-hairline last:border-b-0 @lg:grid-cols-[220px_1fr]">
              <span className="px-4 pt-3 text-[15px] font-[600] @lg:py-3">{r.when}</span>
              <span className="px-4 pt-1 pb-3 text-body-sm @lg:py-3">{r.action}</span>
            </div>
          ))}
        </div>
      </Figure>

      <Figure caption="결제 흐름을 단계별 훅으로 분리: 각 페이지는 담당 단계만 처리">
        <FlowRow
          edges={["", "", ""]}
          nodes={[
            { name: "금액 미리보기", desc: "실제 결제 없이 금액 조회" },
            { name: "결제창 호출", desc: "결제창 호출과 보증금 처리" },
            { name: "서버 검증", desc: "결제 완료 후 서버 확인, 실패 시 취소 훅 자동 호출" },
            { name: "최종 확정", desc: "성공 / 실패 페이지 분기", accent: true },
          ]}
        />
      </Figure>
    </div>
  );
}

export const hybridAppDiagrams = {
  background: <PaymentFlowDiagram />,
  sections: {
    "Web과 Native가 서로 다른 방식으로 신호를 주고받는 문제": <BridgeDiagram />,
    "화면 코드마다 플랫폼 분기가 퍼지는 문제": <PlatformAbstraction />,
    "결제 도중 페이지가 바뀌며 결제 상태를 잃는 문제": <TwoStepPayment />,
  },
};
