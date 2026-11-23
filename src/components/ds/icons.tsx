// 내비와 아이콘 칩에 쓰는 선 아이콘. 24 격자, 1.8 선 두께
const base = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const Icon = {
  home: () => (
    <svg {...base} aria-hidden="true">
      <path d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z" />
    </svg>
  ),
  layers: () => (
    <svg {...base} aria-hidden="true">
      <path d="m12 4 8 4-8 4-8-4z" />
      <path d="m4 12 8 4 8-4" />
      <path d="m4 16 8 4 8-4" />
    </svg>
  ),
  phone: () => (
    <svg {...base} aria-hidden="true">
      <rect x="7" y="3" width="10" height="18" rx="2.5" />
      <path d="M11 17.5h2" />
    </svg>
  ),
  timeline: () => (
    <svg {...base} aria-hidden="true">
      <path d="M4 6h9M4 12h14M4 18h6" />
      <circle cx="17" cy="6" r="1.6" />
      <circle cx="13" cy="18" r="1.6" />
    </svg>
  ),
  file: () => (
    <svg {...base} aria-hidden="true">
      <path d="M14 3H7a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7z" />
      <path d="M14 3v4h4M9.5 13h5M9.5 16.5h5" />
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
  check: () => (
    <svg {...base} width={16} height={16} strokeWidth={2.4} aria-hidden="true">
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  ),
};

export type IconName = keyof typeof Icon;
