import type { Company } from "@/data/resume";

// "2013.12 – 2018.04" → [2013.92, 2018.33]
function span(period: string): [number, number] {
  const [a, b] = period.split("–").map((s) => s.trim());
  const toN = (s: string) => {
    const [y, m] = s.split(".").map(Number);
    return y + (m - 1) / 12;
  };
  return [toN(a), toN(b) + 1 / 12];
}

const START = 2013;
const END = 2027;
const years = Array.from({ length: END - START }, (_, i) => START + i);
const pct = (v: number) => ((v - START) / (END - START)) * 100;

// 시안의 주 단위 간트를 연 단위 경력 타임라인으로. 좁은 화면에서는 가로로 스크롤한다
export function CareerTimeline({ companies, now }: { companies: Company[]; now: number }) {
  const rows = [...companies].reverse();
  return (
    <div className="overflow-x-auto pb-2">
      <div className="relative min-w-[760px]">
        <div className="ml-[150px] grid border-b border-hairline-soft pb-2" style={{ gridTemplateColumns: `repeat(${years.length}, 1fr)` }}>
          {years.map((y) => (
            <span key={y} className="text-number text-center text-[12px] text-ink-soft">
              {String(y).slice(2)}
            </span>
          ))}
        </div>
        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-[150px] right-0" aria-hidden="true">
            {years.map((y) => (
              <span key={y} className="absolute inset-y-0 w-px bg-hairline-soft" style={{ left: `${pct(y)}%` }} />
            ))}
            <span className="absolute inset-y-0 w-0.5 bg-accent" style={{ left: `${pct(now)}%` }} />
          </div>
          <ol>
            {rows.map((c) => {
              const [s, e] = span(c.period);
              return (
                <li key={c.name} className="relative flex h-14 items-center">
                  <span className="w-[150px] shrink-0 pr-3 text-[14px] font-[600] leading-tight">{c.name.replace(/ \(.*\)$/, "")}</span>
                  <span className="relative h-full flex-1">
                    {(() => {
                      const w = pct(e) - pct(s);
                      // 막대가 좁으면 직책을 막대 오른쪽에 붙인다
                      const inside = w > 14;
                      return (
                        <>
                          <span
                            className="absolute top-1/2 flex h-9 -translate-y-1/2 items-center overflow-hidden rounded-pill bg-accent-soft px-3 text-[12px] font-[600] text-accent-strong"
                            style={{ left: `${pct(s)}%`, width: `${w}%` }}
                            title={`${c.name}, ${c.role}, ${c.period}`}
                          >
                            {inside && <span className="truncate">{c.role}</span>}
                          </span>
                          {!inside && (
                            <span
                              className="absolute top-1/2 -translate-y-1/2 whitespace-nowrap pl-2 text-[12px] font-[500] text-ink-soft"
                              style={pct(e) > 80 ? { right: `${100 - pct(s)}%`, paddingRight: 8 } : { left: `${pct(e)}%` }}
                            >
                              {c.role}
                            </span>
                          )}
                        </>
                      );
                    })()}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}
