import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  aiChatProject,
  certifications,
  companies,
  education,
  getCoreProject,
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

function List({ items }: { items: string[] }) {
  return (
    <ul className="doc-list">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

export default async function PrintPage({ params }: Params) {
  const role = getRole((await params).role);
  if (!role) notFound();
  const core = role.projectKeys.map((k) => getCoreProject(k)!);
  const chagokDetail = siteLink(personalProject.links.detail);

  return (
    <article className="doc">
      <header className="doc-head">
        <div>
          <h1 className="doc-name">{profile.name}</h1>
          <p className="doc-tagline">경력 {profile.totalCareer}</p>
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

      <section className="doc-section">
        <h2>핵심 프로젝트</h2>
        {core.map((p, i) => {
          const href = p.detailSlug ? siteLink(`/projects/${p.detailSlug}/`) : "";
          return (
            <div key={p.key} className="doc-item">
              <div className="doc-item-head">
                <p className="doc-item-title">
                  {i + 1}. {p.title}
                </p>
                <p className="doc-item-meta">
                  {p.company}
                  {href && (
                    <>
                      {" | "}
                      <a href={href}>상세 보기</a>
                    </>
                  )}
                </p>
              </div>
              <List items={p.bullets} />
            </div>
          );
        })}
      </section>

      <section className="doc-section">
        <h2>개인 프로젝트</h2>
        <div className="doc-item">
          <div className="doc-item-head">
            <p className="doc-item-title">
              {personalProject.title}: {personalProject.subtitle}
            </p>
            <p className="doc-item-meta">{personalProject.meta}</p>
          </div>
          <p className="doc-item-sub">
            <a href={personalProject.links.landing}>랜딩 페이지</a>
            {chagokDetail && (
              <>
                {" | "}
                <a href={chagokDetail}>프로젝트 소개</a>
              </>
            )}
            {personalProject.links.storybook && (
              <>
                {" | "}
                <a href={personalProject.links.storybook}>Storybook</a>
              </>
            )}
          </p>
          <p style={{ marginTop: "1.5mm" }}>{personalProject.summary}</p>
          <List items={personalProject.bullets} />
        </div>
        <div className="doc-item">
          <div className="doc-item-head">
            <p className="doc-item-title">
              {aiChatProject.title}: {aiChatProject.subtitle}
            </p>
            <p className="doc-item-meta">{aiChatProject.meta}</p>
          </div>
          <p className="doc-item-sub">
            <a href={aiChatProject.links.demo}>데모</a>
            {" | "}
            <a href={aiChatProject.links.repo}>GitHub</a>
          </p>
          <p style={{ marginTop: "1.5mm" }}>{aiChatProject.summary}</p>
          <List items={aiChatProject.bullets} />
        </div>
      </section>

      <section className="doc-section">
        <h2>경력 ({profile.totalCareer})</h2>
        {companies.map((c) => (
          <div key={c.name} className="doc-item">
            <div className="doc-item-head">
              <p className="doc-item-title">
                {c.name} <span style={{ fontWeight: 400 }}>| {c.role}</span>
              </p>
              <p className="doc-item-meta">{c.period}</p>
            </div>
            {c.summary && <p className="doc-item-sub">{c.summary}</p>}
            <List items={c.duties} />
          </div>
        ))}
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
        <h2>학력과 자격</h2>
        <ul className="doc-list">
          {education.map((e) => (
            <li key={e.name}>
              {e.name} {e.detail} ({e.period})
            </li>
          ))}
          <li>{certifications.map((c) => `${c.name} (${c.date})`).join(", ")}</li>
        </ul>
      </section>
    </article>
  );
}
