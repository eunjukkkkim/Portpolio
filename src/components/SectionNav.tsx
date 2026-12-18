"use client";

import { useEffect, useState } from "react";

// 홈 카드 아래 섹션 바로가기. 세로 막대 위에 지금 보고 있는 섹션을 초록으로 표시한다
export function SectionNav({ items }: { items: [id: string, label: string][] }) {
  const [active, setActive] = useState(items[0][0]);

  useEffect(() => {
    // 화면 위쪽 1/3 안에 들어온 섹션 제목을 현재 섹션으로 표시한다
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: "0px 0px -66% 0px" },
    );
    items.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label="섹션 바로가기" className="px-1">
      <ul className="border-l-2 border-hairline">
        {items.map(([id, label]) => {
          const on = id === active;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={on ? "location" : undefined}
                className={`-ml-[2px] block border-l-2 py-1.5 pl-4 text-[14px] transition-colors ${
                  on ? "border-accent font-[600] text-accent-ink" : "border-transparent text-ink-soft hover:border-accent-soft hover:text-ink"
                }`}
              >
                {label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
