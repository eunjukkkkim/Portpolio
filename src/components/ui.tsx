import Link from "next/link";
import type { ReactNode } from "react";
import type { BlockColor } from "@/data/resume";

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
  return <div className={`mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-12 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`text-eyebrow ${className}`}>{children}</p>;
}

type PillVariant = "primary" | "secondary" | "inverse";

const pillClass: Record<PillVariant, string> = {
  primary: "bg-ink text-white hover:bg-ink/85",
  secondary: "bg-canvas text-ink ring-1 ring-inset ring-ink hover:bg-surface-soft",
  inverse: "bg-white text-ink hover:bg-white/85",
};

export function PillLink({
  href,
  children,
  variant = "primary",
  className = "",
  download,
}: {
  href: string;
  children: ReactNode;
  variant?: PillVariant;
  className?: string;
  // 파일 다운로드 링크일 때 저장될 파일명
  download?: string;
}) {
  const cls = `inline-flex min-h-11 items-center justify-center gap-2 rounded-pill px-5 py-2.5 text-[17px] font-[480] transition-[background-color,transform] duration-150 active:scale-[0.97] ${pillClass[variant]} ${className}`;
  const external = download !== undefined || /^(https?:|mailto:|tel:)/.test(href);
  return external ? (
    <a href={href} className={cls} download={download}>
      {children}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

// 시그니처 컬러 블록 섹션: 768px 미만에서는 모서리 없이 풀블리드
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
    <section id={id} className="md:px-6 lg:px-12">
      <div
        className={`mx-auto max-w-[1280px] px-4 py-14 sm:px-8 md:rounded-lg md:px-12 md:py-16 lg:py-20 ${blockClass[color]} ${className}`}
      >
        {children}
      </div>
    </section>
  );
}

export function Chip({ children, inverse = false }: { children: ReactNode; inverse?: boolean }) {
  return (
    <span
      className={`inline-flex items-center rounded-sm px-2.5 py-1 text-[14px] font-[450] ${
        inverse ? "bg-white/15 text-white" : "bg-canvas ring-1 ring-inset ring-hairline"
      }`}
    >
      {children}
    </span>
  );
}
