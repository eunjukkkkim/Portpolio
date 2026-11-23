"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, type IconName } from "./icons";
import { profile } from "@/data/resume";

const items: { href: string; label: string; icon: IconName }[] = [
  { href: "/", label: "홈", icon: "home" },
  { href: "/#projects", label: "프로젝트", icon: "layers" },
  { href: "/projects/chagok/", label: "개인 프로젝트", icon: "phone" },
  { href: "/#experience", label: "경력", icon: "timeline" },
  { href: "/#contact", label: "연락처", icon: "file" },
];

// 데스크톱은 왼쪽 남색 세로 내비, 모바일은 상단 바
export function SideNav() {
  const path = usePathname();
  return (
    <>
      <nav aria-label="주요 메뉴" className="no-print fixed inset-y-0 left-0 z-40 hidden w-[96px] flex-col items-center bg-navy py-8 lg:flex">
        <Link href="/" className="font-display text-[22px] font-[700] text-white" aria-label={`${profile.name} 홈`}>
          EK
        </Link>
        <ul className="mt-16 flex flex-col items-center gap-4">
          {items.map((it) => {
            const active = it.href === "/" ? path === "/" : path.startsWith(it.href.replace(/#.*$/, "")) && it.href.startsWith("/projects");
            const I = Icon[it.icon];
            return (
              <li key={it.href}>
                <Link
                  href={it.href}
                  title={it.label}
                  aria-label={it.label}
                  aria-current={active ? "page" : undefined}
                  className={`grid size-14 place-items-center rounded-lg transition-colors ${
                    active ? "bg-white text-navy" : "text-white/55 hover:bg-navy-soft hover:text-white"
                  }`}
                >
                  <I />
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="mt-auto grid size-14 place-items-center rounded-lg bg-accent font-[700] text-white" aria-hidden="true">
          {profile.name.slice(1)}
        </div>
      </nav>

      <nav aria-label="주요 메뉴" className="no-print sticky top-0 z-40 flex h-14 items-center justify-between bg-navy px-4 lg:hidden">
        <Link href="/" className="font-display text-[18px] font-[700] text-white">
          {profile.name}
        </Link>
        <ul className="flex items-center gap-1">
          {items.slice(1).map((it) => {
            const I = Icon[it.icon];
            return (
              <li key={it.href}>
                <Link href={it.href} aria-label={it.label} className="grid size-10 place-items-center rounded-md text-white/70 hover:bg-navy-soft hover:text-white">
                  <I />
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
