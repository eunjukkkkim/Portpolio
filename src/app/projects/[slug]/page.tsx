import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/data/resume";
import { Chip, ColorBlock, Container, Eyebrow } from "@/components/ui";
import { branchMapDiagrams } from "@/components/diagrams/BranchMapDiagrams";
import { frontendSystemDiagrams } from "@/components/diagrams/FrontendSystemDiagrams";
import { hybridAppDiagrams } from "@/components/diagrams/HybridAppDiagrams";
import { backofficeDiagrams } from "@/components/diagrams/BackofficeDiagrams";
import { libraryDashboardDiagrams } from "@/components/diagrams/LibraryDashboardDiagrams";
import { k8sMonitoringDiagrams } from "@/components/diagrams/K8sMonitoringDiagrams";
import { approvalFlowDiagrams } from "@/components/diagrams/ApprovalFlowDiagrams";
import { nextgenDashboardDiagrams } from "@/components/diagrams/NextgenDashboardDiagrams";
import { wrongAnswerNoteDiagrams } from "@/components/diagrams/WrongAnswerNoteDiagrams";

// 프로젝트별 도식: 해당 섹션 아래에 렌더링된다
const projectDiagrams: Record<
  string,
  {
    background?: React.ReactNode;
    problem?: React.ReactNode;
    results?: React.ReactNode;
    // 섹션 제목 → 해당 섹션 아래에 붙는 도식
    sections?: Record<string, React.ReactNode>;
  }
> = {
  "branch-map": branchMapDiagrams,
  "frontend-system": frontendSystemDiagrams,
  "hybrid-app": hybridAppDiagrams,
  backoffice: backofficeDiagrams,
  "library-dashboard": libraryDashboardDiagrams,
  "k8s-monitoring": k8sMonitoringDiagrams,
  "approval-flow": approvalFlowDiagrams,
  "nextgen-dashboard": nextgenDashboardDiagrams,
  "wrong-answer-note": wrongAnswerNoteDiagrams,
};

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const project = getProject((await params).slug);
  return project ? { title: project.title, description: project.summary } : {};
}

function BulletList({ items, inverse = false }: { items: string[]; inverse?: boolean }) {
  return (
    <ul className="space-y-3 text-body-lg">
      {items.map((it) => (
        <li
          key={it}
          className={`relative pl-5 before:absolute before:left-0 before:top-[0.75em] before:size-1.5 before:rounded-full ${
            inverse ? "before:bg-white" : "before:bg-ink"
          }`}
        >
          {it}
        </li>
      ))}
    </ul>
  );
}

export default async function ProjectPage({ params }: Params) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const idx = projects.findIndex((p) => p.slug === project.slug);
  const prev = projects[idx - 1];
  const next = projects[idx + 1];
  const inverse = project.color === "navy";
  const hasMetrics = !!project.metrics?.length;
  const diagrams = projectDiagrams[project.slug] ?? {};

  return (
    <article>
      {/* Header */}
      <Container className="pt-10 pb-14 md:pt-14 md:pb-20">
        <Link href="/#projects" className="no-print inline-flex min-h-10 items-center gap-2 text-[15px] font-[480] hover:underline">
          <span aria-hidden="true">←</span> 전체 프로젝트
        </Link>
        <Eyebrow className="mt-10">
          {project.company}, {project.period}
        </Eyebrow>
        <h1 className="mt-5 max-w-[20ch] text-display-lg">{project.title}</h1>
        <p className="mt-8 max-w-[44rem] text-body-lg">{project.summary}</p>
      </Container>

      {/* Key results 또는 역할 요약 */}
      <ColorBlock color={project.color}>
        <Eyebrow>{hasMetrics ? "Key Results" : "What I Did"}</Eyebrow>
        {hasMetrics ? (
          <dl className="mt-8 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {project.metrics!.map((m) => (
              <div key={m.label} className={`border-t py-6 ${inverse ? "border-white/30" : "border-ink"}`}>
                <dt className="text-body-sm font-[480]">{m.label}</dt>
                <dd className="mt-3 flex flex-wrap items-baseline gap-x-3">
                  {m.before && (
                    <span className="text-[22px] font-[340] line-through decoration-1 opacity-70">{m.before}</span>
                  )}
                  {m.before && <span aria-hidden="true">→</span>}
                  <span className="text-[clamp(36px,4vw,48px)] font-[340] leading-none tracking-tight">{m.after}</span>
                </dd>
              </div>
            ))}
          </dl>
        ) : (
          <div className="mt-8 max-w-4xl">
            <BulletList items={project.highlights} inverse={inverse} />
          </div>
        )}
      </ColorBlock>

      <Container className="py-20 md:py-24">
        <div className="space-y-20">
          {project.background && (
            <section className="space-y-10">
              <div className="grid gap-6 md:grid-cols-[240px_1fr] md:gap-10">
                <h2 className="text-headline">시작 배경</h2>
                <div className="space-y-5 text-body-lg">
                  {project.background.map((p) => (
                    <p key={p.slice(0, 16)}>{p}</p>
                  ))}
                </div>
              </div>
              {diagrams.background}
            </section>
          )}

          {project.goals && (
            <section className="grid gap-6 md:grid-cols-[240px_1fr] md:gap-10">
              <h2 className="text-headline">단기, 장기 목표</h2>
              <div className="grid gap-4 md:grid-cols-2">
                {project.goals.map((g) => (
                  <div key={g.label} className="flex flex-col rounded-lg border border-ink p-6">
                    <p className="text-eyebrow">{g.label}</p>
                    <p className="mt-3 text-headline">{g.goal}</p>
                    <ul className="mt-5 space-y-2 border-t border-hairline pt-5 text-body">
                      {g.approach.map((a) => (
                        <li key={a} className="relative pl-4 before:absolute before:left-0 before:top-[0.8em] before:size-1 before:rounded-full before:bg-ink">
                          {a}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}

          {hasMetrics && (
            <section className="grid gap-6 md:grid-cols-[240px_1fr] md:gap-10">
              <h2 className="text-headline">역할 & 주요 작업</h2>
              <BulletList items={project.highlights} />
            </section>
          )}

          {project.asIs && project.toBe && (
            <section className="space-y-12">
            <div className="grid gap-6 md:grid-cols-[240px_1fr] md:gap-10">
              <h2 className="text-headline">문제 정의 → 해결</h2>
              <div className="grid gap-4 lg:grid-cols-2">
                <div className="rounded-lg bg-surface-soft p-6 md:p-8">
                  <p className="text-eyebrow">AS-IS</p>
                  <ul className="mt-5 space-y-3 text-body">
                    {project.asIs.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-lg border border-ink p-6 md:p-8">
                  <p className="text-eyebrow">TO-BE</p>
                  <ul className="mt-5 space-y-3 text-body">
                    {project.toBe.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            {diagrams.problem}
            </section>
          )}

          {project.sections?.map((s) => (
            <section key={s.title} className="space-y-10">
              <div className="grid gap-6 md:grid-cols-[240px_1fr] md:gap-10">
                <h2 className="text-headline">{s.title}</h2>
                <BulletList items={s.items} />
              </div>
              {diagrams.sections?.[s.title]}
            </section>
          ))}

          {diagrams.results && (
            <section>
              <h2 className="text-headline">개선 결과</h2>
              <div className="mt-8">{diagrams.results}</div>
            </section>
          )}

          {project.timeline && (
            <section>
              <h2 className="text-headline">진행 과정</h2>
              <ol className="mt-8 grid gap-6 border-t-2 border-ink sm:grid-cols-2 lg:grid-cols-4">
                {project.timeline.map((t, i) => (
                  <li key={t.phase} className="relative pt-6">
                    <span
                      aria-hidden="true"
                      className={`absolute -top-[7px] left-0 size-3 rounded-full ${
                        i === project.timeline!.length - 1 ? "bg-block-lime ring-2 ring-ink" : "bg-ink"
                      }`}
                    />
                    <p className="text-caption">{t.phase}</p>
                    <p className="mt-2 text-card-title">{t.title}</p>
                    <ul className="mt-3 space-y-2 text-body-sm">
                      {t.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </section>
          )}

          <section className="grid gap-6 md:grid-cols-[240px_1fr] md:gap-10">
            <h2 className="text-headline">기술 스택</h2>
            <dl className="border-t border-ink">
              {project.stack.map((s) => (
                <div key={s.category} className="grid gap-3 border-b border-hairline py-5 sm:grid-cols-[180px_1fr]">
                  <dt className="text-caption pt-1.5">{s.category}</dt>
                  <dd className="flex flex-wrap gap-2">
                    {s.items.map((t) => (
                      <Chip key={t}>{t}</Chip>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        <nav aria-label="다른 프로젝트" className="no-print mt-24 grid gap-4 border-t border-ink pt-8 sm:grid-cols-2">
          {prev ? (
            <Link href={`/projects/${prev.slug}/`} className="group rounded-lg p-4 hover:bg-surface-soft">
              <p className="text-caption">← 이전 프로젝트</p>
              <p className="mt-2 text-[19px] font-[540]">{prev.title}</p>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link href={`/projects/${next.slug}/`} className="group rounded-lg p-4 text-right hover:bg-surface-soft">
              <p className="text-caption">다음 프로젝트 →</p>
              <p className="mt-2 text-[19px] font-[540]">{next.title}</p>
            </Link>
          )}
        </nav>
      </Container>
    </article>
  );
}
