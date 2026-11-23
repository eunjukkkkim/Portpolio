import Link from "next/link";
import {
  certifications,
  companies,
  education,
  getCoreProject,
  getProject,
  getRole,
  introductionRest,
  measurements,
  personalProject,
  profile,
  projects,
  roles,
  skills,
} from "@/data/resume";
import { Container, TextLink } from "@/components/ui";

const base = getRole("base")!;
const core = base.projectKeys.map((k) => getCoreProject(k)!);
const coreSlugs = new Set(core.map((p) => p.detailSlug));
const otherProjects = projects.filter((p) => !coreSlugs.has(p.slug));

function SectionTitle({ id, children, note }: { id?: string; children: React.ReactNode; note?: string }) {
  return (
    <header className="mb-8 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-ink pb-3">
      <h2 id={id} className="text-display-lg">
        {children}
      </h2>
      {note && <p className="text-caption">{note}</p>}
    </header>
  );
}

// 개선 전 길이를 100%로 두고 개선 후 길이를 비례로 그린다
function MeasureRow({ m, index }: { m: (typeof measurements)[number]; index: number }) {
  const ratio = Math.max(6, Math.round((m.after / m.before) * 100));
  return (
    <li className="py-5">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-4">
        <p className="text-[15px] font-[600]">{m.label}</p>
        <Link href={`/projects/${m.slug}/`} className="text-caption hover:text-ink hover:underline">
          {getProject(m.slug)?.title}
        </Link>
      </div>
      <div className="space-y-2" role="img" aria-label={`${m.label}: ${m.beforeText}에서 ${m.afterText}로`}>
        <div className="flex items-center gap-3">
          <span className="h-2.5 flex-1 rounded-xs bg-hairline" />
          <span className="w-24 text-right text-[15px] text-ink-soft line-through decoration-1">{m.beforeText}</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="relative h-2.5 flex-1">
            <span
              className="measure-bar absolute inset-y-0 left-0 rounded-xs bg-accent"
              style={{ width: `${ratio}%`, animationDelay: `${index * 140}ms` }}
            />
          </span>
          <span className="w-24 text-right text-[19px] font-[700] text-accent">{m.afterText}</span>
        </div>
      </div>
    </li>
  );
}

export default function Home() {
  return (
    <>
      {/* 첫 화면: 이름, 한 줄 소개, 연락처, 측정 막대 */}
      <Container className="pt-14 pb-16 md:pt-20">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <p className="text-[15px] font-[500] text-ink-soft">
              {profile.name}, 경력 {profile.totalCareer}
            </p>
            <h1 className="mt-4 max-w-[17em] text-display-xl">{profile.headline}</h1>
            <p className="mt-6 max-w-[38em] text-body-lg text-ink-soft">{profile.lead}</p>
            <dl className="mt-8 grid max-w-md grid-cols-[88px_1fr] gap-y-2 text-[15px]">
              <dt className="text-ink-soft">이메일</dt>
              <dd>
                <TextLink href={`mailto:${profile.email}`}>{profile.email}</TextLink>
              </dd>
              <dt className="text-ink-soft">전화</dt>
              <dd>
                <TextLink href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</TextLink>
              </dd>
              <dt className="text-ink-soft">이력서 PDF</dt>
              <dd className="flex flex-wrap gap-x-4 gap-y-1">
                {roles.map((r) => (
                  <TextLink key={r.key} href={`/resume/kimeunju-resume-${r.key}.pdf`}>
                    {r.label}
                  </TextLink>
                ))}
              </dd>
            </dl>
          </div>
          <section aria-labelledby="measure-title" className="self-end rounded-lg border border-hairline bg-paper px-5 py-4 sm:px-7">
            <h2 id="measure-title" className="pt-2 text-eyebrow">
              개선 전과 후
            </h2>
            <ul className="divide-y divide-hairline-soft">
              {measurements.map((m, i) => (
                <MeasureRow key={m.label} m={m} index={i} />
              ))}
            </ul>
          </section>
        </div>
      </Container>

      {/* 소개 */}
      <Container className="pb-20">
        <SectionTitle id="about">소개</SectionTitle>
        <div className="max-w-[44em] space-y-5 text-body-lg">
          <p>{base.intro}</p>
          {introductionRest.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
        </div>
      </Container>

      {/* 핵심 프로젝트 */}
      <Container className="pb-20">
        <SectionTitle id="projects" note="미니창고 다락, 2023 – 2025">
          핵심 프로젝트
        </SectionTitle>
        <ol className="space-y-4">
          {core.map((p, i) => {
            const detail = p.detailSlug ? getProject(p.detailSlug) : undefined;
            return (
              <li key={p.key} className="grid gap-4 rounded-lg border border-hairline bg-paper p-6 md:grid-cols-[56px_1fr_auto] md:gap-6 md:p-8">
                <span className="text-[28px] font-[300] leading-none text-accent">{i + 1}</span>
                <div className="min-w-0">
                  <h3 className="text-headline">{p.title}</h3>
                  {detail && <p className="mt-2 max-w-[44em] text-body-sm">{detail.summary}</p>}
                  <ul className="mt-4 max-w-[48em] space-y-2 text-body">
                    {p.bullets
                      .filter((b) => /→|결과/.test(b))
                      .slice(0, 3)
                      .map((b) => (
                        <li key={b} className="relative pl-4 before:absolute before:left-0 before:top-[0.75em] before:h-px before:w-2 before:bg-ink">
                          {b.replace(/^결과: /, "")}
                        </li>
                      ))}
                  </ul>
                </div>
                {p.detailSlug && (
                  <div className="md:self-end">
                    <TextLink href={`/projects/${p.detailSlug}/`}>자세히 보기</TextLink>
                  </div>
                )}
              </li>
            );
          })}
        </ol>

        <h3 className="mt-14 text-card-title">다른 프로젝트</h3>
        <ul className="mt-4 border-t border-hairline">
          {otherProjects.map((p) => (
            <li key={p.slug} className="border-b border-hairline">
              <Link
                href={`/projects/${p.slug}/`}
                className="grid gap-1 py-4 hover:bg-surface-soft sm:grid-cols-[1fr_220px] sm:items-baseline sm:px-2"
              >
                <span className="text-[16px] font-[500]">{p.title}</span>
                <span className="text-body-sm">{p.company}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>

      {/* 개인 프로젝트 */}
      <Container className="pb-20">
        <SectionTitle id="personal">개인 프로젝트</SectionTitle>
        <div className="grid gap-8 rounded-lg border border-hairline bg-paper p-6 md:grid-cols-[1fr_1.4fr] md:p-8">
          <div>
            <h3 className="text-headline">
              {personalProject.title}
              <span className="ml-2 text-[16px] font-[400] text-ink-soft">{personalProject.subtitle}</span>
            </h3>
            <p className="mt-1 text-caption">{personalProject.meta}</p>
            <p className="mt-4 text-body">{personalProject.summary}</p>
            <p className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[15px]">
              <TextLink href={personalProject.links.detail}>프로젝트 소개</TextLink>
              <TextLink href={personalProject.links.landing}>랜딩 페이지</TextLink>
              {personalProject.links.storybook && <TextLink href={personalProject.links.storybook}>Storybook</TextLink>}
            </p>
          </div>
          <ul className="space-y-3 text-body">
            {personalProject.bullets.map((b) => (
              <li key={b} className="relative pl-4 before:absolute before:left-0 before:top-[0.75em] before:h-px before:w-2 before:bg-ink">
                {b}
              </li>
            ))}
          </ul>
        </div>
      </Container>

      {/* 경력 */}
      <Container className="pb-20">
        <SectionTitle id="experience" note={`총 ${profile.totalCareer}`}>
          경력
        </SectionTitle>
        <ol>
          {companies.map((c) => (
            <li key={c.name} className="grid gap-3 border-b border-hairline py-8 md:grid-cols-[220px_1fr] md:gap-10">
              <div>
                <p className="text-[17px] font-[600]">{c.name}</p>
                <p className="mt-1 text-body-sm">{c.role}</p>
                <p className="mt-1 text-caption">{c.period}</p>
              </div>
              <div className="min-w-0">
                {c.summary && <p className="mb-3 text-body">{c.summary}</p>}
                <ul className="max-w-[50em] space-y-2 text-body">
                  {c.duties.map((d) => (
                    <li key={d} className="relative pl-4 before:absolute before:left-0 before:top-[0.75em] before:h-px before:w-2 before:bg-ink-soft">
                      {d}
                    </li>
                  ))}
                </ul>
                {c.projectSlugs.length > 0 && (
                  <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-[15px]">
                    {c.projectSlugs.map((slug) => (
                      <TextLink key={slug} href={`/projects/${slug}/`}>
                        {getProject(slug)?.title}
                      </TextLink>
                    ))}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </Container>

      {/* 기술 스택, 학력과 자격 */}
      <Container className="pb-24">
        <SectionTitle id="skills">기술 스택</SectionTitle>
        <dl className="grid gap-x-10 sm:grid-cols-2">
          {skills.map((s) => (
            <div key={s.category} className="grid grid-cols-[120px_1fr] gap-4 border-b border-hairline-soft py-3">
              <dt className="text-body-sm">{s.category}</dt>
              <dd className="text-[15px]">{s.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-14 grid gap-10 sm:grid-cols-2">
          <section>
            <h3 className="text-card-title">학력</h3>
            <ul className="mt-3 text-[15px]">
              {education.map((e) => (
                <li key={e.name} className="flex justify-between gap-4 border-b border-hairline-soft py-3">
                  <span>
                    {e.name} {e.detail}
                  </span>
                  <span className="text-caption">{e.period}</span>
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h3 className="text-card-title">자격</h3>
            <ul className="mt-3 text-[15px]">
              {certifications.map((c) => (
                <li key={c.name} className="flex justify-between gap-4 border-b border-hairline-soft py-3">
                  <span>{c.name}</span>
                  <span className="text-caption">{c.date}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </Container>
    </>
  );
}
