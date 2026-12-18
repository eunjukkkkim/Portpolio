import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/data/resume";
import { Panel, SectionHead, StatTile, Tag } from "@/components/ds";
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

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5 text-[16px] leading-[1.8]">
      {items.map((it) => (
        <li key={it} className="relative pl-4 before:absolute before:left-0 before:top-[0.75em] before:size-1.5 before:rounded-full before:bg-accent">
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
  const diagrams = projectDiagrams[project.slug] ?? {};

  return (
    <div className="mx-auto grid max-w-[1440px] gap-6 p-4 sm:p-6 lg:grid-cols-[340px_minmax(0,1fr)] lg:p-8 xl:grid-cols-[360px_minmax(0,1fr)]">
      <aside className="contents lg:sticky lg:top-8 lg:block lg:space-y-6 lg:self-start">
        <Link
          href="/#projects"
          className="no-print order-1 inline-flex min-h-10 justify-self-start lg:order-none items-center gap-2 rounded-pill bg-paper px-4 text-[15px] font-[500] shadow-[var(--shadow-panel)] hover:text-accent-strong"
        >
          <span aria-hidden="true">←</span> 전체 프로젝트
        </Link>

        {project.metrics && project.metrics.length > 0 && (
          <div className="order-2 grid grid-cols-2 gap-3 lg:order-none print:order-4 print:grid-cols-3">
            {project.metrics.map((m) => (
              <StatTile key={m.label} value={m.after} label={m.label} note={[m.before && `${m.before}에서`, m.source].filter(Boolean).join(", ") || undefined} />
            ))}
          </div>
        )}

        <Panel className="order-4 p-5 lg:order-none print:order-5" as="div">
          <SectionHead title="기술 스택" />
          <dl className="space-y-4">
            {project.stack.map((s) => (
              <div key={s.category}>
                <dt className="text-[13px] font-[600] text-ink-soft">{s.category}</dt>
                <dd className="mt-2 flex flex-wrap gap-1.5">
                  {s.items.map((t) => (
                    <span key={t} className="rounded-pill bg-surface-soft px-3 py-1 text-[13px]">
                      {t}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Panel>

        {(prev || next) && (
          <nav aria-label="다른 프로젝트" className="no-print order-5 lg:order-none">
            <Panel className="space-y-2 p-5" as="div">
              {prev && (
                <Link href={`/projects/${prev.slug}/`} className="block rounded-md bg-surface-soft px-4 py-3 hover:bg-block-lime">
                  <span className="block text-[13px] text-ink-soft">← 이전 프로젝트</span>
                  <span className="mt-0.5 block text-[15px] font-[600]">{prev.title}</span>
                </Link>
              )}
              {next && (
                <Link href={`/projects/${next.slug}/`} className="block rounded-md bg-surface-soft px-4 py-3 hover:bg-block-lime">
                  <span className="block text-[13px] text-ink-soft">다음 프로젝트 →</span>
                  <span className="mt-0.5 block text-[15px] font-[600]">{next.title}</span>
                </Link>
              )}
            </Panel>
          </nav>
        )}
      </aside>

      <Panel as="article" className="@container order-3 min-w-0 lg:order-none p-5 sm:p-8 xl:p-10 print:order-1 print:p-0">
        <header>
          <Tag>{project.company}</Tag>
          <h1 className="mt-4 max-w-[22em] text-[clamp(28px,3vw,40px)] font-[700] leading-[1.3] tracking-[-0.02em]">{project.title}</h1>
          <p className="mt-4 max-w-[42em] text-[17px] leading-[1.8] text-ink-soft">{project.summary}</p>
        </header>

        <div className="mt-12 space-y-14">
          {project.background && (
            <section className="space-y-8">
              <div>
                <SectionHead title="문제" />
                <div className="max-w-[46em] space-y-4 text-[16px] leading-[1.8]">
                  {project.background.map((p) => (
                    <p key={p.slice(0, 16)}>{p}</p>
                  ))}
                </div>
              </div>
              {diagrams.background}
            </section>
          )}

          {project.goals && (
            <section>
              <SectionHead title="단기, 장기 목표" />
              <div className="grid gap-4 md:grid-cols-2">
                {project.goals.map((g) => (
                  <div key={g.label} className="flex flex-col rounded-lg bg-surface-soft p-6">
                    <Tag tone="gray">{g.label}</Tag>
                    <p className="mt-3 text-headline">{g.goal}</p>
                    <ul className="mt-5 space-y-2 border-t border-hairline pt-5 text-[15px] leading-relaxed">
                      {g.approach.map((a) => (
                        <li key={a} className="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:size-1.5 before:rounded-full before:bg-accent">
                          {a}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}

          {project.asIs && project.toBe && (
            <section className="space-y-8">
              <div>
                <SectionHead title="문제 정의 → 해결" />
                <div className="grid gap-4 lg:grid-cols-2">
                  <div className="rounded-lg bg-surface-soft p-6">
                    <Tag tone="gray">AS-IS</Tag>
                    <ul className="mt-4 space-y-3 text-[15px] leading-relaxed">
                      {project.asIs.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-lg bg-block-lime p-6">
                    <Tag>TO-BE</Tag>
                    <ul className="mt-4 space-y-3 text-[15px] leading-relaxed">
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
            <section key={s.title} className="space-y-8">
              <div>
                <SectionHead title={s.title} />
                {s.problem && <p className="mb-4 max-w-[46em] text-[16px] leading-[1.8]">{s.problem}</p>}
                <BulletList items={s.items} />
              </div>
              {diagrams.sections?.[s.title]}
            </section>
          ))}

          {diagrams.results && (
            <section>
              <SectionHead title="개선 결과" />
              {diagrams.results}
            </section>
          )}

          {project.timeline && (
            <section>
              <SectionHead title="진행 과정" />
              <ol className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {project.timeline.map((t, i) => (
                  <li key={t.phase} className="rounded-lg bg-surface-soft p-5">
                    <span className="text-number grid size-8 place-items-center rounded-full bg-accent text-[14px] text-white">{i + 1}</span>
                    <p className="mt-3 text-[13px] text-ink-soft">{t.phase}</p>
                    <p className="mt-1 text-[17px] font-[700] leading-snug">{t.title}</p>
                    <ul className="mt-3 space-y-1.5 text-[14px] leading-relaxed">
                      {t.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* 기능 나열은 본문 흐름(문제 → 해결)을 가리지 않도록 맨 아래에 둔다 */}
          <section>
            <SectionHead title="맡은 역할" />
            <BulletList items={project.highlights} />
          </section>
        </div>
      </Panel>
    </div>
  );
}
