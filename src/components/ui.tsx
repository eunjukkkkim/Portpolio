import Link from "next/link";

// 외부 링크나 다른 페이지로 가는 작은 카드
export function LinkTile({ href, label, note }: { href: string; label: string; note?: string }) {
  const external = href.startsWith("http");
  const cls =
    "group flex items-center justify-between gap-3 rounded-md bg-surface-soft px-4 py-3 transition-colors hover:bg-accent-soft";
  const body = (
    <>
      <span>
        <span className="block text-[15px] font-[600] group-hover:text-accent-strong">{label}</span>
        {note && <span className="block text-[13px] text-ink-soft">{note}</span>}
      </span>
      <span aria-hidden="true" className="text-ink-soft group-hover:text-accent">
        ↗
      </span>
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noreferrer" className={cls}>
      {body}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {body}
    </Link>
  );
}
