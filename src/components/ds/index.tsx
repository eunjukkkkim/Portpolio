import type { ReactNode } from "react";
import { Icon, type IconName } from "./icons";

// 흰 패널. 시안의 큰 모서리와 옅은 그림자
export function Panel({ children, className = "", as: Tag = "section", id }: { children: ReactNode; className?: string; as?: "section" | "div" | "article"; id?: string }) {
  return (
    <Tag id={id} className={`rounded-xl bg-paper shadow-[var(--shadow-panel)] ${className}`}>
      {children}
    </Tag>
  );
}

export function SectionHead({ title, id, action }: { title: string; id?: string; action?: ReactNode }) {
  return (
    <div className="mb-5 flex items-center justify-between gap-4">
      <h2 id={id} className="scroll-mt-8 text-[22px] font-[700] tracking-[-0.01em]">
        {title}
      </h2>
      {action}
    </div>
  );
}

// 큰 숫자 + 작은 라벨 타일
export function StatTile({ value, label, note }: { value: string; label: string; note?: string }) {
  return (
    <div className="rounded-lg bg-paper p-5 shadow-[var(--shadow-panel)]">
      <p className="text-number text-[30px] leading-none">{value}</p>
      <p className="mt-3 text-[15px] font-[500]">{label}</p>
      {note && <p className="mt-0.5 text-[13px] text-ink-soft">{note}</p>}
    </div>
  );
}

// 하늘색 둥근 사각형 안의 아이콘
export function IconChip({ name, tone = "accent" }: { name: IconName; tone?: "accent" | "dark" | "soft" }) {
  const I = Icon[name];
  const cls = { accent: "bg-accent text-white", dark: "bg-navy text-white", soft: "bg-surface-soft text-ink" }[tone];
  return (
    <span className={`grid size-11 shrink-0 place-items-center rounded-md ${cls}`}>
      <I />
    </span>
  );
}

export function Tag({ children, tone = "blue" }: { children: ReactNode; tone?: "blue" | "green" | "gray" }) {
  const cls = { blue: "bg-accent-soft text-accent-ink", green: "bg-success-soft text-[#15803d]", gray: "bg-surface-soft text-ink-soft" }[tone];
  return <span className={`inline-flex items-center rounded-pill px-3 py-1 text-[13px] font-[500] ${cls}`}>{children}</span>;
}

// 진행률 도넛. value는 0~100
export function Donut({ value, size = 64 }: { value: number; size?: number }) {
  const r = 26;
  const c = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label={`${value}%`}>
      <circle cx="32" cy="32" r={r} fill="none" stroke="rgb(255 255 255 / 0.14)" strokeWidth="6" />
      <circle
        cx="32"
        cy="32"
        r={r}
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray={`${(c * value) / 100} ${c}`}
        transform="rotate(-90 32 32)"
      />
      <text x="32" y="37" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="600" fontFamily="var(--font-display)">
        {value}%
      </text>
    </svg>
  );
}
