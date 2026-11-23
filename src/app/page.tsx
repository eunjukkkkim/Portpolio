import Link from "next/link";
import {
  certifications,
  companies,
  education,
  getCoreProject,
  getProject,
  getRole,
  introductionRest,
  personalProject,
  profile,
  projects,
  roles,
  skills,
  type CoreProject,
} from "@/data/resume";
import { Donut, IconChip, Panel, SectionHead, StatTile, Tag } from "@/components/ds";
import { CareerTimeline } from "@/components/ds/CareerTimeline";
import { ProjectTabs } from "@/components/ds/ProjectTabs";
import { Icon, type IconName } from "@/components/ds/icons";
import { ProjectCard } from "@/components/ProjectCard";
import { LinkTile, TextLink } from "@/components/ui";

const base = getRole("base")!;
const core = base.projectKeys.map((k) => getCoreProject(k)!);
const coreSlugs = new Set(core.map((p) => p.detailSlug));
const otherProjects = projects.filter((p) => !coreSlugs.has(p.slug));

// 핵심 프로젝트 카드의 아이콘과 대표 수치. 수치는 resume.ts의 metrics와 같은 값이다
const coreMeta: Record<string, { icon: IconName; metric: string; caption: string; donut?: number }> = {
  "frontend-system": { icon: "bolt", metric: "13분대 → 3분 이내", caption: "배포 시간" },
  "hybrid-app": { icon: "bridge", metric: "결제와 인증 흐름 유지", caption: "Web과 App 협업 기준을 명세로" },
  "branch-map": { icon: "map", metric: "2시간 → 30분", caption: "지점맵 작업 시간", donut: 75 },
};

const NOW = 2026 + 10 / 12; // 2026.11

function CoreCard({ p, index }: { p: CoreProject; index: number }) {
  const detail = getProject(p.detailSlug!)!;
  const meta = coreMeta[p.key];
  const [first, ...rest] = p.title.split(" ");
  return (
    <Link
      href={`/projects/${detail.slug}/`}
      className="group flex w-[280px] shrink-0 flex-col rounded-xl bg-surface-soft p-5 transition-shadow hover:shadow-[0_0_0_2px_var(--color-accent)] sm:w-full"
    >
      <div className="flex items-center justify-between">
        <IconChip name={meta.icon} />
        <span className="text-number grid size-9 place-items-center rounded-md bg-paper text-[15px]">{index}</span>
      </div>
      <h3 className="mt-5 text-[22px] leading-[1.2] tracking-[-0.01em]">
        <span className="block font-[400]">{first}</span>
        <span className="block font-[700]">{rest.join(" ")}</span>
      </h3>
      <p className="mt-2 text-[13px] text-ink-soft">{p.company}</p>
      <div className="mt-auto pt-5">
        <div className="flex items-center justify-between gap-3 rounded-lg bg-navy p-4 text-white">
          <div className="min-w-0">
            <p className="text-[12px] text-white/60">{meta.caption}</p>
            <p className="mt-1 text-[16px] font-[600] leading-snug">{meta.metric}</p>
          </div>
          {meta.donut !== undefined && <Donut value={meta.donut} size={58} />}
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
  const coreDetails = core.map((c) => getProject(c.detailSlug!)!);
  return (
    <div className="mx-auto grid max-w-[1440px] gap-6 p-4 sm:p-6 lg:grid-cols-[340px_minmax(0,1fr)] lg:p-8 xl:grid-cols-[360px_minmax(0,1fr)]">
      <aside className="space-y-6 lg:sticky lg:top-8 lg:self-start">
        <div>
          <p className="text-[28px] font-[700] leading-tight tracking-[-0.02em]">안녕하세요, {profile.name}입니다</p>
          <p className="mt-1 text-[16px] text-ink-soft">프론트엔드 개발자</p>
        </div>

        <div className="relative pr-10">
          <div className="absolute inset-y-3 right-0 w-[72%] rotate-[4deg] rounded-xl bg-hairline" aria-hidden="true" />
          <div className="relative rounded-xl bg-accent p-6 text-white shadow-[0_12px_30px_rgb(47_111_208/0.25)]">
            <p className="text-[13px] text-white/80">경력</p>
            <p className="text-number mt-1 text-[34px] leading-none">{profile.totalCareer}</p>
            <p className="mt-6 text-[14px] text-white/85">최근: 세컨신드롬 프론트엔드 리드</p>
            <p className="mt-1 text-[18px] font-[700]">{profile.name}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <StatTile value="27초" label="빌드 시간" note="64초에서" />
          <StatTile value="3분 이내" label="배포 시간" note="13분대에서" />
          <StatTile value="30분" label="지점맵 작업" note="약 2시간에서" />
          <StatTile value="약 100개" label="지점맵 적용 지점" />
        </div>

        <Panel className="p-5" as="div">
          <SectionHead title="최근 활동" />
          <ul className="space-y-2">
            {[
              { title: "차곡차곡 v1.2.0 출시", note: "2026.11, 일본어 지원", href: personalProject.links.detail },
              { title: "경기도서관 관리자 대시보드", note: "2025.10 – 2026.01, 프리랜서", href: "/projects/library-dashboard/" },
            ].map((a) => (
              <li key={a.title}>
                <Link href={a.href} className="flex items-center justify-between gap-3 rounded-md bg-surface-soft px-4 py-3 hover:bg-accent-soft">
                  <span>
                    <span className="block text-[15px] font-[600]">{a.title}</span>
                    <span className="block text-[13px] text-ink-soft">{a.note}</span>
                  </span>
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-success text-white">
                    <Icon.check />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel className="scroll-mt-24 p-5" as="div" id="resume">
          <SectionHead title="이력서 PDF" />
          <ul className="grid grid-cols-2 gap-2">
            {roles.map((r) => (
              <li key={r.key}>
                <a
                  href={`/resume/kimeunju-resume-${r.key}.pdf`}
                  className="flex items-center justify-between gap-2 rounded-md bg-surface-soft px-3 py-2.5 text-[14px] font-[600] hover:bg-accent-soft hover:text-accent-strong"
                >
                  {r.label}
                  <Icon.file />
                </a>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-1 text-[14px]">
            <div className="flex gap-3">
              <dt className="w-12 shrink-0 text-ink-soft">이메일</dt>
              <dd>
                <TextLink href={`mailto:${profile.email}`}>{profile.email}</TextLink>
              </dd>
            </div>
            <div className="flex gap-3">
              <dt className="w-12 shrink-0 text-ink-soft">전화</dt>
              <dd>
                <TextLink href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</TextLink>
              </dd>
            </div>
          </dl>
        </Panel>
      </aside>

      <Panel as="div" className="min-w-0 p-5 sm:p-8 xl:p-10">
        <header>
          <h1 className="text-display-xl">
            <span className="block">화면과 구조를</span>
            <span className="block pl-[0.9em]">함께 보는 개발자</span>
          </h1>
          <div className="mt-6 max-w-[46em] space-y-3 text-[16px] leading-[1.8] text-ink-soft">
            <p className="text-ink">{base.intro}</p>
            <details className="group">
              <summary className="cursor-pointer list-none text-[15px] font-[600] text-accent-strong">
                <span className="group-open:hidden">소개 더 보기</span>
                <span className="hidden group-open:inline">접기</span>
              </summary>
              <div className="mt-3 space-y-3">
                {introductionRest.map((p) => (
                  <p key={p.slice(0, 20)}>{p}</p>
                ))}
              </div>
            </details>
          </div>
        </header>

        <section className="mt-12" aria-labelledby="core">
          <SectionHead title="핵심 프로젝트" id="core" />
          <ol className="-mx-5 flex gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0">
            {core.map((p, i) => (
              <li key={p.key} className="flex">
                <CoreCard p={p} index={i + 1} />
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-12 scroll-mt-24" id="projects" aria-labelledby="all-projects">
          <SectionHead title="프로젝트" id="all-projects" />
          <ProjectTabs
            tabs={[
              { key: "core", label: "핵심 프로젝트", icon: "layers", content: <ProjectGrid items={coreDetails} /> },
              { key: "personal", label: "개인 프로젝트", icon: "phone", content: <ChagokCard /> },
              { key: "other", label: "다른 프로젝트", icon: "timeline", content: <ProjectGrid items={otherProjects} /> },
            ]}
          />
        </section>

        <section className="mt-14 scroll-mt-24" id="experience" aria-labelledby="exp">
          <SectionHead title={`경력 ${profile.totalCareer}`} id="exp" />
          <CareerTimeline companies={companies} now={NOW} />
          <ol className="mt-6 space-y-3">
            {companies.map((c) => (
              <li key={c.name}>
                <details className="group rounded-lg bg-surface-soft">
                  <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-x-4 gap-y-1 px-5 py-4">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="text-[16px] font-[700]">{c.name}</span>
                      <Tag tone={c.role.includes("리드") || c.role.includes("PL") ? "blue" : "gray"}>{c.role}</Tag>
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
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-[14px] text-ink-soft">
            {education.map((e) => (
              <span key={e.name}>
                {e.name} {e.detail} ({e.period})
              </span>
            ))}
            {certifications.map((c) => (
              <span key={c.name}>
                {c.name} ({c.date})
              </span>
            ))}
          </div>
        </section>
      </Panel>
    </div>
  );
}
