import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  aiChatProject,
  certifications,
  companies,
  coreProjects,
  education,
  getCoreProject,
  type CoreProject,
  getIntroduction,
  getRole,
  getStrengths,
  personalProject,
  profile,
  roles,
  skills,
} from "@/data/resume";
import "../print.css";

type Params = { params: Promise<{ role: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return roles.map((r) => ({ role: r.key }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const role = getRole((await params).role);
  return role ? { title: `이력서 (${role.label})`, robots: { index: false } } : {};
}

// 사이트 주소가 정해지기 전에는 상대 경로 링크를 PDF에 넣지 않는다
function siteLink(path: string) {
  return profile.siteUrl ? `${profile.siteUrl.replace(/\/$/, "")}${path}` : "";
}

// "라벨: 내용" 형태의 줄은 라벨을 굵은 한 줄로 두고 내용은 다음 줄에 이어 쓴다
function List({ items }: { items: string[] }) {
  return (
    <ul className="doc-list">
      {items.map((t) => {
        const m = t.match(/^([^:：]{2,24}):\s(.+)$/);
        return (
          <li key={t} className={m ? "doc-list-group" : undefined}>
            {m ? (
              <>
                <strong className="doc-list-label">{m[1]}</strong>
                {m[2]}
              </>
            ) : (
              t
            )}
          </li>
        );
      })}
    </ul>
  );
}

function Project({ p }: { p: CoreProject }) {
  const href = p.detailSlug ? siteLink(`/projects/${p.detailSlug}/`) : "";
  return (
    <div className="doc-project">
      <div className="doc-item-head">
        <p className="doc-project-title">{p.title}</p>
        {href && (
          <p className="doc-item-meta">
            <a href={href}>상세 보기</a>
          </p>
        )}
      </div>
      <dl className="doc-pss">
        <div className="doc-pss-row">
          <dt>문제</dt>
          <dd>{p.problem}</dd>
        </div>
        <div className="doc-pss-row">
          <dt>해결</dt>
          <dd>
            {p.flow && (
              <ol className="doc-flow">
                {p.flow.map((f, k) => (
                  <li key={f}>
                    {k > 0 && (
                      <span aria-hidden className="doc-flow-arrow">
                        →
                      </span>
                    )}
                    <span className="doc-flow-step">{f}</span>
                  </li>
                ))}
              </ol>
            )}
            <List items={p.actions} />
          </dd>
        </div>
        {(p.metrics || p.outcome) && (
          <div className="doc-pss-row">
            <dt>결과</dt>
            <dd>
              {/* 결과 문장을 먼저, 수치 칸은 그 아래 */}
              {p.outcome && <p className="doc-outcome">{p.outcome}</p>}
              {p.metrics && (
                <ul className="doc-metrics">
                  {p.metrics.map((m) => (
                    <li key={m.label}>
                      <span className="doc-metric-label">{m.label}</span>
                      <span className="doc-metric-value">
                        {m.before && (
                          <>
                            <span className="doc-metric-before">{m.before}</span>
                            {" → "}
                          </>
                        )}
                        <strong>{m.after}</strong>
                      </span>
                      {m.source && <span className="doc-metric-source">{m.source}</span>}
                    </li>
                  ))}
                </ul>
              )}
            </dd>
          </div>
        )}
      </dl>
    </div>
  );
}

export default async function PrintPage({ params }: Params) {
  const role = getRole((await params).role);
  if (!role) notFound();
  const core = role.projectKeys.map((k) => getCoreProject(k)!);
  const chagokDetail = siteLink(personalProject.links.detail);

  return (
    <article className="doc">
      {/* 브라우저 인쇄는 여백 설정에 따라 결과가 달라지므로, 미리 만든 PDF를 바로 받을 수 있게 한다(인쇄에는 나오지 않음) */}
      <div className="doc-bar">
        <a href={`/resume/kimeunju-resume-${role.key}.pdf`} download>
          PDF 내려받기
        </a>
      </div>
      <header className="doc-head">
        <div>
          <h1 className="doc-name">{profile.name}</h1>
          <p className="doc-tagline">Frontend Engineer</p>
        </div>
        <dl className="doc-contact">
          <dt>이메일</dt>
          <dd>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </dd>
          <dt>전화</dt>
          <dd>{profile.phone}</dd>
          {profile.siteUrl && (
            <>
              <dt>포트폴리오</dt>
              <dd>
                <a href={profile.siteUrl}>{profile.siteUrl.replace(/^https?:\/\//, "")}</a>
              </dd>
            </>
          )}
        </dl>
      </header>

      <section className="doc-section doc-intro">
        <h2>소개</h2>
        {getIntroduction(role).map((p) => (
          <p key={p.slice(0, 20)}>{p}</p>
        ))}
        {getStrengths(role).length > 0 && (
          <div className="doc-strengths">
            {getStrengths(role).map((g) => (
              <div key={g.title}>
                <p className="doc-strength-title">{g.title}</p>
                <List items={g.items} />
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="doc-section doc-career">
        <h2>경력 ({profile.totalCareer})</h2>
        {/* 회사마다 업무와 그 회사에서 한 핵심 프로젝트를 한곳에 둔다 */}
        {companies.map((c) => {
          const projects = coreProjects.filter((p) => p.company === c.name && (p.always || core.includes(p)));
          const duties = c.duties.filter((d) => !projects.some((p) => p.dutyPrefix && d.startsWith(p.dutyPrefix)));
          return (
            <div key={c.name} className="doc-company">
              <div className="doc-company-head">
                <p className="doc-item-title">
                  {c.name} <span className="doc-company-role">{c.role}</span>
                </p>
                <p className="doc-item-meta">{c.period}</p>
              </div>
              <p className="doc-stack">{c.stack.join(", ")}</p>
              {projects.length > 0 && <p className="doc-label">주요 업무</p>}
              <List items={duties} />
              {projects.length > 0 && <p className="doc-label">프로젝트</p>}
              {projects.map((p) => (
                <Project key={p.key} p={p} />
              ))}
            </div>
          );
        })}
      </section>

      <section className="doc-section">
        <h2>개인 프로젝트</h2>
        <div className="doc-item">
          <div className="doc-item-head">
            <p className="doc-item-title">
              {personalProject.title} <span style={{ fontWeight: 400 }}>| {personalProject.subtitle}</span>
            </p>
            <p className="doc-item-meta">
              {chagokDetail && (
                <>
                  <a href={chagokDetail}>상세 보기</a>
                  {" | "}
                </>
              )}
              <a href={personalProject.links.landing}>랜딩 페이지</a>
              {personalProject.links.storybook && (
                <>
                  {" | "}
                  <a href={personalProject.links.storybook}>Storybook</a>
                </>
              )}
            </p>
          </div>
          <p className="doc-stack">{personalProject.stack.join(", ")}</p>
          <p style={{ marginTop: "1.5mm" }}>{personalProject.docSummary}</p>
          <List items={personalProject.bullets} />
        </div>
        <div className="doc-item">
          <div className="doc-item-head">
            <p className="doc-item-title">
              {aiChatProject.title} <span style={{ fontWeight: 400 }}>| {aiChatProject.subtitle}</span>
            </p>
            <p className="doc-item-meta">
              <a href={aiChatProject.links.demo}>데모</a>
              {" | "}
              <a href={aiChatProject.links.repo}>GitHub</a>
            </p>
          </div>
          <p className="doc-stack">{aiChatProject.stack.join(", ")}</p>
          <p style={{ marginTop: "1.5mm" }}>{aiChatProject.docSummary}</p>
          <List items={aiChatProject.bullets} />
        </div>
      </section>

      <section className="doc-section">
        <h2>기술 스택</h2>
        <dl className="doc-skills">
          {skills.map((s) => (
            <div key={s.category} style={{ display: "contents" }}>
              <dt>{s.category}</dt>
              <dd>{s.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="doc-section">
        <h2>학력</h2>
        {education.map((e) => (
          <div key={e.name} className="doc-row">
            <p>
              <strong>{e.name}</strong>
              <span className="doc-sep">|</span>
              {e.major}, {e.detail}
            </p>
            <p className="doc-item-meta">{e.period}</p>
          </div>
        ))}
      </section>

      <section className="doc-section">
        <h2>자격증</h2>
        {certifications.map((c) => (
          <div key={c.name} className="doc-row">
            <p>
              <strong>{c.name}</strong>
              <span className="doc-sep">|</span>
              {c.issuer}
            </p>
            <p className="doc-item-meta">{c.date}</p>
          </div>
        ))}
      </section>
    </article>
  );
}
