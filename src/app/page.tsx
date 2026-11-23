import Link from "next/link";
import {
  aiExperience,
  certifications,
  companies,
  coreExperiences,
  education,
  getProject,
  highlightMetrics,
  introduction,
  profile,
  projects,
  skills,
  strengths,
} from "@/data/resume";
import { Chip, ColorBlock, Container, Eyebrow, PillLink, blockClass } from "@/components/ui";
import { Hero } from "@/components/Hero";

const marqueeItems = [
  "React.js",
  "Next.js",
  "TypeScript",
  "TanStack Query",
  "Zustand",
  "TailwindCSS",
  "Vue.js",
  "Nuxt.js",
  "GitHub Actions",
  "AWS",
  "Vercel",
  "Recharts",
  "Highcharts",
  "SVG",
];

const featured = projects.filter((p) => p.featured);
const others = projects.filter((p) => !p.featured);

function SectionHeader({ eyebrow, title, id }: { eyebrow: string; title: string; id?: string }) {
  return (
    <header className="mb-10 md:mb-14">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 id={id} className="mt-4 text-display-lg">
        {title}
      </h2>
    </header>
  );
}

export default function Home() {
  return (
    <>
      <Hero />

      {/* Marquee */}
      <div className="no-print overflow-hidden bg-ink py-2.5 text-white" aria-hidden="true">
        <div className="marquee-track flex w-max gap-10 whitespace-nowrap text-[15px] font-[450]">
          {[...marqueeItems, ...marqueeItems].map((t, i) => (
            <span key={i}>{t}</span>
          ))}
        </div>
      </div>

      {/* Impact */}
      <Container className="py-20 md:py-24">
        <SectionHeader eyebrow="Impact" title="숫자로 확인할 수 있는 개선" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {highlightMetrics.map((m) => (
            <li key={m.label}>
              <Link
                href={`/projects/${m.slug}/`}
                className="group flex h-full flex-col justify-between rounded-lg border border-hairline p-6 transition-colors hover:bg-surface-soft"
              >
                <p className="text-[clamp(40px,5vw,56px)] font-[340] leading-none tracking-tight">{m.value}</p>
                <div className="mt-8">
                  <p className="text-[17px] font-[540]">{m.label}</p>
                  <p className="mt-1 text-body-sm">{m.context}</p>
                  <p className="mt-4 text-caption">
                    {getProject(m.slug)?.title} <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Container>

      {/* About */}
      <ColorBlock color="lime" id="about">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <div>
            <Eyebrow>About</Eyebrow>
            <h2 className="mt-4 text-headline">
              원인과 영향 범위를 먼저 정리하고,
              <br />
              작은 단위로 검증하며 개선합니다.
            </h2>
          </div>
          <div className="space-y-6">
            <p className="text-subhead">{introduction[0]}</p>
            {introduction.slice(1).map((p) => (
              <p key={p.slice(0, 16)} className="text-body-lg">
                {p}
              </p>
            ))}
          </div>
        </div>
      </ColorBlock>

      {/* Strengths */}
      <Container className="py-20 md:py-24">
        <SectionHeader eyebrow="Strengths" title="이런 일을 잘합니다" />
        <ol className="grid gap-4 md:grid-cols-3">
          {strengths.map((s, i) => (
            <li key={s.title} className="flex flex-col rounded-lg border border-hairline p-6 md:p-8">
              <span className="text-caption">0{i + 1}</span>
              <h3 className="mt-4 text-headline">{s.title}</h3>
              <p className="mt-3 text-body">{s.text}</p>
              <div className="mt-auto flex flex-wrap gap-2 pt-6">
                {s.slugs.map((slug) => (
                  <Link
                    key={slug}
                    href={`/projects/${slug}/`}
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-pill bg-surface-soft px-3.5 text-[14px] font-[480] hover:bg-hairline"
                  >
                    {getProject(slug)!.title} <span aria-hidden="true">→</span>
                  </Link>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </Container>

      {/* Core experience */}
      <Container className="pb-20 md:pb-24">
        <SectionHeader eyebrow="Core Experience" title="핵심 경험" />
        <ol className="border-t border-ink">
          {coreExperiences.map((c, i) => (
            <li key={c.title} className="grid gap-3 border-b border-hairline py-7 md:grid-cols-[80px_1fr_1.4fr] md:gap-8">
              <span className="text-caption">0{i + 1}</span>
              <h3 className="text-card-title">{c.title}</h3>
              <ul className="space-y-1.5 text-body">
                {c.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Container>

      {/* Projects */}
      <Container className="pb-20 md:pb-24">
        <section aria-labelledby="projects">
          <SectionHeader eyebrow="Selected Projects" title="대표 프로젝트" id="projects" />
          <ul className="grid gap-6 md:grid-cols-2">
            {featured.map((p, i) => (
              <li key={p.slug}>
                <Link
                  href={`/projects/${p.slug}/`}
                  className="group flex h-full flex-col overflow-hidden rounded-lg border border-hairline transition-shadow hover:shadow-[0_4px_16px_rgba(0,0,0,0.06)]"
                >
                  <div className={`relative flex min-h-52 flex-col justify-between p-6 md:p-8 ${blockClass[p.color]}`}>
                    <p className="text-caption">
                      {p.company}, {p.period}
                    </p>
                    <p
                      className={`mt-8 self-start rounded-sm px-3 py-2 text-[clamp(28px,3.4vw,40px)] font-[340] leading-tight tracking-tight ${
                        i % 2 ? "rotate-[1deg]" : "-rotate-[1deg]"
                      } ${p.color === "navy" ? "bg-white/10" : "bg-white/55"}`}
                    >
                      {p.metrics?.[0]
                        ? `${p.metrics[0].before ? `${p.metrics[0].before} → ` : ""}${p.metrics[0].after}`
                        : p.stack[0].items.slice(0, 2).join(", ")}
                    </p>
                  </div>
                  <div className="flex flex-1 flex-col p-6 md:p-8">
                    <h3 className="text-headline">{p.title}</h3>
                    <p className="mt-3 text-body">{p.summary}</p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {p.stack.flatMap((s) => s.items).slice(0, 5).map((t) => (
                        <Chip key={t}>{t}</Chip>
                      ))}
                    </div>
                    <p className="mt-auto pt-8 text-[16px] font-[480]">
                      자세히 보기 <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>

          <h3 className="mt-16 mb-4 text-caption">More Projects</h3>
          <ul className="border-t border-ink">
            {others.map((p) => (
              <li key={p.slug} className="border-b border-hairline">
                <Link
                  href={`/projects/${p.slug}/`}
                  className="group grid gap-1 py-5 transition-colors hover:bg-surface-soft md:grid-cols-[1.4fr_1fr_160px_24px] md:items-center md:gap-6 md:px-2"
                >
                  <span className="text-[19px] font-[540]">{p.title}</span>
                  <span className="text-body-sm">{p.company}</span>
                  <span className="text-caption">{p.period}</span>
                  <span className="hidden transition-transform group-hover:translate-x-1 md:block">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </Container>

      {/* AI */}
      <ColorBlock color="navy">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <Eyebrow>AI-Assisted Workflow</Eyebrow>
            <h2 className="mt-4 text-display-lg">AI 에이전트 기반 개발</h2>
            <p className="mt-6 max-w-md text-body-lg">
              AI는 생산성을 높이는 도구인 만큼, 서비스 안정성을 해치지 않는 기준 안에서 활용합니다.
            </p>
          </div>
          <ol className="space-y-0 border-t border-white/30">
            {aiExperience.map((a, i) => (
              <li key={a} className="grid grid-cols-[48px_1fr] border-b border-white/15 py-5 text-body-lg">
                <span className="text-caption pt-1.5">0{i + 1}</span>
                <span>{a}</span>
              </li>
            ))}
          </ol>
        </div>
      </ColorBlock>

      {/* Experience */}
      <Container className="py-20 md:py-24">
        <section aria-labelledby="experience">
          <SectionHeader eyebrow={`Experience, ${profile.totalCareer}`} title="경력" id="experience" />
          <ol className="border-t border-ink">
            {companies.map((c) => (
              <li key={c.name} className="grid gap-4 border-b border-hairline py-10 md:grid-cols-[220px_1fr] md:gap-10">
                <div>
                  <p className="text-caption">{c.period}</p>
                  <p className="mt-2 text-body-sm">
                    {c.duration}, {c.type}
                  </p>
                </div>
                <div>
                  <h3 className="text-card-title">{c.name}</h3>
                  <ul className="mt-4 space-y-1.5 text-body">
                    {c.duties.map((d) => (
                      <li key={d} className="relative pl-4 before:absolute before:left-0 before:top-[0.8em] before:size-1 before:rounded-full before:bg-ink">
                        {d}
                      </li>
                    ))}
                  </ul>
                  {c.projectSlugs.length > 0 && (
                    <div className="mt-6 flex flex-wrap gap-2">
                      {c.projectSlugs.map((slug) => {
                        const p = getProject(slug)!;
                        return (
                          <Link
                            key={slug}
                            href={`/projects/${slug}/`}
                            className="inline-flex min-h-10 items-center gap-1.5 rounded-pill bg-surface-soft px-4 text-[15px] font-[480] hover:bg-hairline"
                          >
                            {p.title} <span aria-hidden="true">→</span>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>
      </Container>

      {/* Skills / Education / Certifications */}
      <Container className="pb-20 md:pb-24">
        <section aria-labelledby="skills">
          <SectionHeader eyebrow="Skills" title="기술 스택" id="skills" />
          <dl className="grid gap-x-10 border-t border-ink sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((s) => (
              <div key={s.category} className="border-b border-hairline py-6">
                <dt className="text-caption">{s.category}</dt>
                <dd className="mt-3 flex flex-wrap gap-2">
                  {s.items.map((t) => (
                    <Chip key={t}>{t}</Chip>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="mt-20 grid gap-16 md:grid-cols-2">
          <section>
            <Eyebrow>Education</Eyebrow>
            <ul className="mt-6 border-t border-ink">
              {education.map((e) => (
                <li key={e.name} className="flex flex-wrap items-baseline justify-between gap-2 border-b border-hairline py-5">
                  <span>
                    <span className="text-[18px] font-[540]">{e.name}</span>
                    <span className="ml-3 text-body-sm">{e.detail}</span>
                  </span>
                  <span className="text-caption">{e.period}</span>
                </li>
              ))}
            </ul>
          </section>
          <section>
            <Eyebrow>Certifications</Eyebrow>
            <ul className="mt-6 border-t border-ink">
              {certifications.map((c) => (
                <li key={c.name} className="flex flex-wrap items-baseline justify-between gap-2 border-b border-hairline py-5">
                  <span>
                    <span className="text-[18px] font-[540]">{c.name}</span>
                    <span className="ml-3 text-body-sm">{c.issuer}</span>
                  </span>
                  <span className="text-caption">{c.date}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </Container>

      {/* Contact */}
      <ColorBlock color="lilac" id="contact">
        <Eyebrow>Contact</Eyebrow>
        <h2 className="mt-4 max-w-[16ch] text-display-lg">더 궁금한 점이 있다면 편하게 연락 주세요.</h2>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <PillLink href={`mailto:${profile.email}`}>{profile.email}</PillLink>
          <PillLink href={`tel:${profile.phone.replace(/\s/g, "")}`} variant="inverse">
            {profile.phone}
          </PillLink>
          <PillLink href={profile.pdf.href} download={profile.pdf.fileName} variant="inverse">
            포트폴리오 PDF 다운로드
          </PillLink>
        </div>
      </ColorBlock>
    </>
  );
}
