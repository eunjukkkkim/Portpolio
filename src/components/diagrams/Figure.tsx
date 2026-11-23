import type { ReactNode } from "react";

export function Figure({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <figure className="min-w-0">
      <figcaption className="mb-3 text-[15px] font-[540] leading-snug">{caption}</figcaption>
      {children}
    </figure>
  );
}

// 도식 안의 문제점 메모(스티커)
export function PainNote({ children, tilt = -1 }: { children: ReactNode; tilt?: number }) {
  return (
    <p
      className="self-start rounded-sm bg-block-coral px-2.5 py-1.5 text-[14px] font-[480]"
      style={{ transform: `rotate(${tilt}deg)` }}
    >
      {children}
    </p>
  );
}
