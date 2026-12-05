import Link from "next/link";
import type { Project } from "@/data/resume";

// 프로젝트 상세로 가는 카드. 카드 전체가 링크다.
// core: 핵심 프로젝트(수치 강조), grid: 다른 프로젝트 목록, mini: 경력 안의 작은 카드
type Variant = "core" | "grid" | "mini";

const base =
  "group block rounded-lg bg-paper shadow-[var(--shadow-panel)] transition-shadow duration-150 hover:shadow-[0_0_0_2px_var(--color-accent)]";

function MetricRow({ project, limit }: { project: Project; limit: number }) {
  const metrics = (project.metrics ?? []).slice(0, limit);
  if (!metrics.length) return null;
  return (
    <dl className="grid grid-cols-[repeat(auto-fit,minmax(140px,1fr))] gap-3">
      {metrics.map((m) => (
        <div key={m.label} className="rounded-md bg-surface-soft px-4 py-3">
          <dt className="text-caption">{m.label}</dt>
          <dd className="mt-1 flex flex-wrap items-baseline gap-x-2">
            {m.before && <span className="text-[14px] text-ink-soft line-through decoration-1">{m.before}</span>}
            <span className="text-number text-[20px] text-accent-strong">{m.after}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Tags({ project, limit }: { project: Project; limit: number }) {
  const tags = project.stack.flatMap((s) => s.items).slice(0, limit);
  return (
    <ul className="flex flex-wrap gap-1.5">
      {tags.map((t) => (
        <li key={t} className="rounded-pill bg-surface-soft px-2.5 py-0.5 text-[12px] text-ink-soft">
          {t}
        </li>
      ))}
    </ul>
  );
}

export function ProjectCard({
  project,
  variant = "grid",
  index,
  fallback,
}: {
  project: Project;
  variant?: Variant;
  index?: number;
  // 수치가 없는 핵심 프로젝트에서 대신 보여 줄 결과 문장
  fallback?: string;
}) {
  const href = `/projects/${project.slug}/`;

  if (variant === "mini") {
    return (
      <Link href={href} className={`${base} flex min-h-16 items-center justify-between gap-3 px-4 py-3`}>
        <span className="text-[15px] font-[600] leading-snug">{project.title}</span>
        <span aria-hidden="true" className="text-ink-soft transition-colors group-hover:text-accent-strong">
          ↗
        </span>
      </Link>
    );
  }

  if (variant === "core") {
    return (
      <Link href={href} className={`${base} grid gap-5 p-6 md:grid-cols-[48px_1fr] md:gap-6 md:p-8`}>
        <span className="text-number text-[30px] leading-none text-accent">{index}</span>
        <div className="min-w-0 space-y-4">
          <div>
            <p className="text-caption">{project.company}</p>
            <h3 className="mt-1 text-headline group-hover:text-accent-strong">{project.title}</h3>
            <p className="mt-2 line-clamp-2 max-w-[48em] text-body-sm">{project.summary}</p>
          </div>
          {project.metrics?.length ? (
            <MetricRow project={project} limit={3} />
          ) : (
            fallback && <p className="rounded-md bg-surface-soft px-4 py-3 text-[15px]">{fallback}</p>
          )}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Tags project={project} limit={5} />
            <span className="text-[15px] font-[600] text-accent-strong">자세히 보기</span>
          </div>
        </div>
      </Link>
    );
  }

  const first = project.metrics?.[0];
  return (
    <Link href={href} className={`${base} flex h-full flex-col gap-3 p-5`}>
      <div className="flex items-start justify-between gap-3">
        <p className="text-caption">{project.company}</p>
        <span aria-hidden="true" className="text-ink-soft transition-colors group-hover:text-accent-strong">
          ↗
        </span>
      </div>
      <h4 className="text-[17px] font-[600] leading-snug group-hover:text-accent-strong">{project.title}</h4>
      <p className="line-clamp-3 text-[14px] leading-relaxed text-ink-soft">{project.summary}</p>
      {first && (
        <p className="text-[14px]">
          <span className="text-ink-soft">{first.label} </span>
          <span className="font-[700] text-accent-strong">
            {first.before ? `${first.before} → ` : ""}
            {first.after}
          </span>
        </p>
      )}
      <div className="mt-auto pt-1">
        <Tags project={project} limit={3} />
      </div>
    </Link>
  );
}
