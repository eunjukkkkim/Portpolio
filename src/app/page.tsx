import Link from "next/link";
import {
  aiChatProject,
  certifications,
  companies,
  education,
  highSchool,
  getCoreProject,
  getProject,
  getRole,
  personalProject,
  profile,
  siteIntroduction,
  siteStrengths,
  projects,
  skills,
  type CoreProject,
} from "@/data/resume";
import { IconChip, Panel, SectionHead, Tag } from "@/components/ds";
import type { IconName } from "@/components/ds/icons";
import { ProjectCard } from "@/components/ProjectCard";
import { LinkTile } from "@/components/ui";

const base = getRole("base")!;
const core = base.projectKeys.map((k) => getCoreProject(k)!);
const coreSlugs = new Set(core.map((p) => p.detailSlug));
const otherProjects = projects.filter((p) => !coreSlugs.has(p.slug));

// 핵심 프로젝트 카드의 아이콘, 판단 한 줄, 대표 수치. 수치는 resume.ts의 metrics와 같은 값이고 판단 뒤에 둔다
const coreMeta: Record<string, { icon: IconName; judgment: string; metric: string; caption: string }> = {
  "frontend-system": {
    icon: "bolt",
    judgment: "도구의 기능보다 지금 팀이 유지보수할 수 있는지를 기준으로 배포 구조를 골랐습니다.",
    metric: "평균 10분 → 3분 이내",
    caption: "배포 시간 (기존 AWS 배포 대비)",
  },
  "hybrid-app": {
    icon: "bridge",
    judgment: "화면 전환보다 결제와 인증이 끊기는 것을 더 큰 위험으로 보고 그 구간부터 정리하고 테스트했습니다.",
    metric: "결제와 인증 흐름 유지",
    caption: "Web과 App 협업 기준을 명세로",
  },
  "branch-map": {
    icon: "map",
    judgment: "사용자가 유닛 번호와 지도를 대조하지 않도록 이미지였던 지점맵을 데이터로 바꿨습니다.",
    metric: "약 2시간 → 30분",
    caption: "지점맵 평균 작업 시간",
  },
};

function CoreCard({ p }: { p: CoreProject }) {
  const detail = getProject(p.detailSlug!)!;
  const meta = coreMeta[p.key];
  return (
    <Link
      href={`/projects/${detail.slug}/`}
      className="group flex w-[280px] shrink-0 flex-col rounded-xl bg-surface-soft p-6 transition-shadow hover:shadow-[0_0_0_2px_var(--color-accent)] sm:w-full"
    >
      <div className="flex items-start justify-between">
        <IconChip name={meta.icon} />
        <span aria-hidden="true" className="text-[18px] text-ink-soft transition-colors group-hover:text-accent-strong">
          ↗
        </span>
      </div>
      <h3 className="mt-5 text-[19px] font-[700] leading-snug group-hover:text-accent-strong">{p.title}</h3>
      <p className="mt-1 text-[13px] text-ink-soft">{p.company}</p>
      <p className="mt-4 text-[15px] leading-relaxed">{meta.judgment}</p>
      <div className="mt-auto pt-6">
        <div className="border-t border-hairline pt-4">
          <p className="text-[13px] text-ink-soft">{meta.caption}</p>
          <p className="text-number mt-1 text-[20px] text-accent-strong">{meta.metric}</p>
        </div>
      </div>
    </Link>
  );
}

function ChagokCard() {
  return (
    <div className="grid gap-6 rounded-xl bg-surface-soft p-6 md:grid-cols-[1fr_1.2fr]">
      <div>
        <div className="flex items-center gap-3">
          <IconChip name="phone" tone="dark" />
          <div>
            <h3 className="text-[20px] font-[700]">{personalProject.title}</h3>
            <p className="text-[13px] text-ink-soft">{personalProject.subtitle}</p>
          </div>
        </div>
        <p className="mt-4 text-[15px] leading-relaxed">{personalProject.summary}</p>
        <p className="mt-2 text-[15px] leading-relaxed">{personalProject.homeNote}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Tag>{personalProject.meta}</Tag>
        </div>
      </div>
      <ul className="grid gap-2 sm:grid-cols-2 md:grid-cols-1">
        <li>
          <LinkTile href={personalProject.links.detail} label="프로젝트 소개" note="설계, 문제 해결, AI와 일하는 방식" />
        </li>
        <li>
          <LinkTile href={personalProject.links.landing} label="랜딩 페이지" note="앱 소개와 다운로드" />
        </li>
        {personalProject.links.storybook && (
          <li>
            <LinkTile href={personalProject.links.storybook} label="Storybook" note="디자인 시스템" />
          </li>
        )}
      </ul>
    </div>
  );
}

function AiChatCard() {
  return (
    <div className="grid gap-6 rounded-xl bg-surface-soft p-6 md:grid-cols-[1fr_1.2fr]">
      <div>
        <div className="flex items-center gap-3">
          <IconChip name="bolt" tone="dark" />
          <div>
            <h3 className="text-[20px] font-[700]">{aiChatProject.title}</h3>
            <p className="text-[13px] text-ink-soft">{aiChatProject.subtitle}</p>
          </div>
        </div>
        <p className="mt-4 text-[15px] leading-relaxed">{aiChatProject.summary}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Tag>{aiChatProject.meta}</Tag>
        </div>
      </div>
      <div>
        <ul className="space-y-1.5 text-[15px] leading-relaxed">
          {aiChatProject.bullets.map((b) => (
            <li key={b} className="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:size-1.5 before:rounded-full before:bg-accent">
              {b}
            </li>
          ))}
        </ul>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          <li>
            <LinkTile href={aiChatProject.links.demo} label="데모" note="배포된 채팅 앱" />
          </li>
          <li>
            <LinkTile href={aiChatProject.links.repo} label="GitHub" note="코드와 스트리밍 구조 설명" />
          </li>
        </ul>
      </div>
    </div>
  );
}

function ProjectGrid({ items }: { items: typeof projects }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {items.map((p) => (
        <li key={p.slug}>
          <ProjectCard project={p} />
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  // 프로필 카드 뒤 기울어진 장식이 휴대폰 폭에서 1px 넘쳐 가로 스크롤이 생기지 않게 자른다(clip은 sticky를 깨지 않는다)
  return (
    <div className="mx-auto grid max-w-[1440px] gap-6 overflow-x-clip p-4 sm:p-6 lg:grid-cols-[340px_minmax(0,1fr)] lg:p-8 xl:grid-cols-[360px_minmax(0,1fr)]">
      <aside className="space-y-6 lg:sticky lg:top-8 lg:self-start">
        <div>
          <div className="overflow-hidden rounded-xl bg-paper shadow-[var(--shadow-panel)]">
            <div className="bg-accent-soft px-6 pb-5 pt-6">
              <h1 className="text-[28px] font-[700] leading-tight tracking-[-0.02em]">{profile.name}</h1>
              <p className="mt-1 text-[16px] font-[600] text-accent-ink">{profile.headline}</p>
              <p className="mt-0.5 text-[14px] text-accent-ink">
                경력 <span className="text-number">{profile.totalCareer}</span> · {profile.mainStack}
              </p>
            </div>
            <div className="p-6">
              <dl className="space-y-1 text-[14px]">
                <div className="flex gap-3">
                  <dt className="w-10 shrink-0 text-ink-soft">이메일</dt>
                  <dd className="min-w-0 break-all">
                    <a href={`mailto:${profile.email}`} className="font-[500] underline decoration-accent hover:decoration-accent-strong">
                      {profile.email}
                    </a>
                  </dd>
                </div>
                <div className="flex gap-3">
                  <dt className="w-10 shrink-0 text-ink-soft">전화</dt>
                  <dd>
                    <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="font-[500] underline decoration-accent hover:decoration-accent-strong">
                      {profile.phone}
                    </a>
                  </dd>
                </div>
              </dl>
              <p className="mt-5 text-[14px] text-ink-soft" id="card-stack">기술 스택</p>
              <ul className="mt-1.5 flex flex-wrap gap-1.5" aria-labelledby="card-stack">
                {["React", "Next.js", "TypeScript", "TanStack Query", "React Native", "AWS", "Vercel", "Supabase"].map((t) => (
                  <li key={t} className="rounded-pill bg-block-lime px-3 py-1 text-[13px] font-[500] text-accent-ink">
                    {t}
                  </li>
                ))}
              </ul>
              <dl className="mt-5 space-y-3 text-[14px]">
                <div>
                  <dt className="text-ink-soft">학력</dt>
                  {[...education, highSchool].map((e) => (
                    <dd key={e.name} className="mt-1.5">
                      <span className="text-number block text-[13px] text-ink-soft">{e.period}</span>
                      {e.name} {e.major}
                    </dd>
                  ))}
                </div>
                <div>
                  <dt className="text-ink-soft">자격증</dt>
                  {certifications.map((c) => (
                    <dd key={c.name} className="mt-0.5 flex items-baseline justify-between gap-3">
                      {c.name}
                      <span className="text-number text-[13px] text-ink-soft">{c.date}</span>
                    </dd>
                  ))}
                </div>
              </dl>
            </div>
          </div>
        </div>
      </aside>

      <Panel as="div" className="min-w-0 p-5 sm:p-8 xl:p-10">
        <section aria-labelledby="intro">
          <SectionHead title="소개" id="intro" />
          <div className="max-w-[46em] space-y-3 text-[16px] leading-[1.8]">
            {siteIntroduction.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </div>
          {siteStrengths.length > 0 && (
            <div className="mt-8 grid gap-x-10 gap-y-7 md:grid-cols-2">
              {siteStrengths.map((g) => (
                <div key={g.title}>
                  <h3 className="text-[16px] font-[700]">{g.title}</h3>
                  <ul className="mt-2.5 space-y-1.5 text-[15px] leading-relaxed">
                    {g.items.map((it) => (
                      <li key={it} className="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:size-1.5 before:rounded-full before:bg-accent">
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="mt-12 scroll-mt-8" id="projects" aria-labelledby="core">
          <SectionHead title="핵심 프로젝트" id="core" />
          <ol className="-mx-5 flex gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0">
            {core.map((p) => (
              <li key={p.key} className="flex">
                <CoreCard p={p} />
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-12" aria-labelledby="personal">
          <SectionHead title="개인 프로젝트" id="personal" />
          <div className="space-y-4">
            <ChagokCard />
            <AiChatCard />
          </div>
        </section>

        <section className="mt-12" aria-labelledby="other">
          <SectionHead title="다른 프로젝트" id="other" />
          <ProjectGrid items={otherProjects} />
        </section>

        <section className="mt-14 scroll-mt-24" id="experience" aria-labelledby="exp">
          <SectionHead title={`경력 ${profile.totalCareer}`} id="exp" />
          <ol className="space-y-3">
            {companies.map((c) => (
              <li key={c.name}>
                <details className="group rounded-lg bg-surface-soft">
                  <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-x-4 gap-y-1 px-5 py-4">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="text-[16px] font-[700]">{c.name}</span>
                    </span>
                    <span className="flex items-center gap-3 text-[13px] text-ink-soft">
                      <span className="text-number">{c.period}</span>
                      <span className="grid size-7 place-items-center rounded-full bg-paper text-[16px] transition-transform group-open:rotate-45" aria-hidden="true">
                        +
                      </span>
                    </span>
                  </summary>
                  <div className="px-5 pb-5">
                    {c.summary && <p className="mb-3 text-[15px]">{c.summary}</p>}
                    <ul className="space-y-1.5 text-[15px] leading-relaxed">
                      {c.duties.map((d) => (
                        <li key={d} className="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:size-1.5 before:rounded-full before:bg-accent">
                          {d}
                        </li>
                      ))}
                    </ul>
                    {c.projectSlugs.length > 0 && (
                      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                        {c.projectSlugs.map((slug) => {
                          const p = getProject(slug);
                          return p ? (
                            <li key={slug}>
                              <ProjectCard project={p} variant="mini" />
                            </li>
                          ) : null;
                        })}
                      </ul>
                    )}
                  </div>
                </details>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-14" aria-labelledby="skills">
          <SectionHead title="기술 스택" id="skills" />
          <dl className="grid gap-5 md:grid-cols-2">
            {skills.map((s) => (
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
        </section>
      </Panel>
    </div>
  );
}
