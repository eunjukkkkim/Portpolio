"use client";

import { useState, type ReactNode } from "react";
import { Icon, type IconName } from "./icons";

export interface TabItem {
  key: string;
  label: string;
  icon: IconName;
  content: ReactNode;
}

// 시안의 아이콘 붙은 알약형 탭. 고른 탭만 하늘색으로 채운다
export function ProjectTabs({ tabs }: { tabs: TabItem[] }) {
  const [active, setActive] = useState(tabs[0].key);
  const current = tabs.find((t) => t.key === active) ?? tabs[0];
  return (
    <div>
      <div role="tablist" aria-label="프로젝트 분류" className="flex gap-3 overflow-x-auto pb-1">
        {tabs.map((t) => {
          const on = t.key === active;
          const I = Icon[t.icon];
          return (
            <button
              key={t.key}
              role="tab"
              type="button"
              aria-selected={on}
              aria-controls={`tab-${t.key}`}
              onClick={() => setActive(t.key)}
              className={`flex shrink-0 cursor-pointer items-center gap-3 rounded-lg py-1.5 pl-1.5 pr-5 text-[15px] font-[600] transition-colors ${
                on ? "bg-accent text-white" : "bg-surface-soft text-ink hover:bg-hairline-soft"
              }`}
            >
              <span className={`grid size-10 place-items-center rounded-md ${on ? "bg-white/20" : "bg-paper"}`}>
                <I />
              </span>
              {t.label}
            </button>
          );
        })}
      </div>
      <div id={`tab-${current.key}`} role="tabpanel" className="mt-6">
        {current.content}
      </div>
    </div>
  );
}
