"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { profile } from "@/data/resume";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#projects", label: "Projects" },
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Skills" },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
    <nav className="sticky top-0 z-50 border-b border-hairline-soft bg-canvas/95 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-[1280px] items-center justify-between px-4 sm:px-6 lg:px-12">
        <Link href="/" className="text-[18px] font-[700] tracking-tight" onClick={() => setOpen(false)}>
          {profile.name}
          <span className="ml-2 hidden text-caption sm:inline">{profile.role}</span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-full px-3 py-2 text-[15px] font-[480] hover:bg-surface-soft"
            >
              {l.label}
            </Link>
          ))}
          <a
            href={`mailto:${profile.email}`}
            className="ml-2 inline-flex min-h-10 items-center rounded-pill bg-ink px-4 text-[15px] font-[480] text-white hover:bg-ink/85"
          >
            연락하기
          </a>
        </div>

        <button
          type="button"
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex size-11 items-center justify-center rounded-full bg-surface-soft md:hidden"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            {open ? (
              <path d="M3 3l12 12M15 3L3 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            ) : (
              <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>
    </nav>

      {/* backdrop-filter가 있는 nav 안에 두면 fixed 기준이 nav로 바뀌므로 바깥에 렌더링 */}
      {open && (
        <div className="fixed inset-x-0 top-14 bottom-0 z-40 overflow-y-auto bg-canvas px-4 pt-6 md:hidden">
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href} className="border-b border-hairline-soft">
                <Link href={l.href} onClick={() => setOpen(false)} className="block py-4 text-[28px] font-[340]">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={`mailto:${profile.email}`}
            className="mt-8 flex min-h-12 items-center justify-center rounded-pill bg-ink text-[17px] font-[480] text-white"
          >
            연락하기
          </a>
        </div>
      )}
    </>
  );
}
