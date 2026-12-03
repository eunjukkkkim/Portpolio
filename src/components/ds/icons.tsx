// 아이콘 칩에 쓰는 선 아이콘. 24 격자, 1.8 선 두께
const base = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const Icon = {
  phone: () => (
    <svg {...base} aria-hidden="true">
      <rect x="7" y="3" width="10" height="18" rx="2.5" />
      <path d="M11 17.5h2" />
    </svg>
  ),
  bolt: () => (
    <svg {...base} aria-hidden="true">
      <path d="M13 3 5 13.5h6L10 21l8-10.5h-6z" />
    </svg>
  ),
  bridge: () => (
    <svg {...base} aria-hidden="true">
      <rect x="3" y="6" width="7" height="12" rx="1.8" />
      <rect x="14" y="6" width="7" height="12" rx="1.8" />
      <path d="M10 10h4M10 14h4" />
    </svg>
  ),
  map: () => (
    <svg {...base} aria-hidden="true">
      <path d="M4 6.5 9 4l6 2.5L20 4v13.5L15 20l-6-2.5L4 20z" />
      <path d="M9 4v13.5M15 6.5V20" />
    </svg>
  ),
  shield: () => (
    <svg {...base} aria-hidden="true">
      <path d="M12 3 5 6v5.5c0 4.2 3 7.6 7 9.5 4-1.9 7-5.3 7-9.5V6z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  ),
  arrow: () => (
    <svg {...base} width={18} height={18} aria-hidden="true">
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  ),
};

export type IconName = keyof typeof Icon;
