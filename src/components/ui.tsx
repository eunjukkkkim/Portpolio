import Link from "next/link";
import type { ReactNode } from "react";
import type { BlockColor } from "@/data/resume";

// 상세 페이지의 결과 영역 배경. 다이어그램과 같은 연한 색을 쓴다.
export const blockClass: Record<BlockColor, string> = {
  lime: "bg-block-lime text-ink",
  lilac: "bg-block-lilac text-ink",
  cream: "bg-block-cream text-ink",
  pink: "bg-block-pink text-ink",
  mint: "bg-block-mint text-ink",
  coral: "bg-block-coral text-ink",
  navy: "bg-block-navy text-white",
};

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1120px] px-4 sm:px-6 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`text-eyebrow ${className}`}>{children}</p>;
}

// 본문 안의 글자 링크. 외부 주소는 새 탭으로 연다.
export function TextLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  const cls = `font-[500] text-accent underline decoration-accent/40 hover:decoration-accent ${className}`;
  if (/^(https?:|mailto:|tel:)/.test(href) || href.endsWith(".pdf")) {
    const external = href.startsWith("http");
    return (
      <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

export function ColorBlock({
  color,
  children,
  className = "",
  id,
}: {
  color: BlockColor;
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className="px-4 sm:px-6">
      <div className={`mx-auto max-w-[1120px] rounded-lg px-5 py-10 sm:px-10 md:py-12 ${blockClass[color]} ${className}`}>
        {children}
      </div>
    </section>
  );
}

export function Chip({ children, inverse = false }: { children: ReactNode; inverse?: boolean }) {
  return (
    <span
      className={`inline-flex items-center rounded-sm px-2 py-0.5 text-[14px] ${
        inverse ? "bg-white/15 text-white" : "bg-paper text-ink ring-1 ring-inset ring-hairline"
      }`}
    >
      {children}
    </span>
  );
}
