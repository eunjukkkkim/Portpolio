import Link from "next/link";
import { profile } from "@/data/resume";

const links = [
  { href: "/#projects", label: "프로젝트" },
  { href: "/#personal", label: "개인 프로젝트" },
  { href: "/#experience", label: "경력" },
];

// 메뉴가 셋뿐이라 모바일에서도 펼친 채로 둔다
export function Nav() {
  return (
    <nav className="sticky top-0 z-50 border-b border-hairline bg-canvas/95 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-[1120px] items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="text-[17px] font-[600]">
          {profile.name}
        </Link>
        <ul className="flex items-center gap-1 text-[14px] sm:gap-2 sm:text-[15px]">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="rounded-sm px-2 py-2 text-ink-soft hover:text-ink sm:px-3">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
