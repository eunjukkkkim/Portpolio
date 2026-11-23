import type { Metadata } from "next";
import {
  aiExperience,
  certifications,
  companies,
  coreExperiences,
  education,
  highlightMetrics,
  introduction,
  profile,
  projects,
  skills,
  strengths,
  type Project,
} from "@/data/resume";
import { careerEras } from "@/components/Hero";
import { MapBeforeAfter, ResourceFlowDiagram } from "@/components/diagrams/BranchMapDiagrams";
import { BundleChart, DeployArchitecture, DeployTimeChart } from "@/components/diagrams/FrontendSystemDiagrams";
import { BridgeDiagram, PaymentFlowDiagram } from "@/components/diagrams/HybridAppDiagrams";
import { PdfPipeline, ScreenMap } from "@/components/diagrams/LibraryDashboardDiagrams";
import { AccessLayers, PermissionMapping } from "@/components/diagrams/BackofficeDiagrams";
import { AuditCategories } from "@/components/diagrams/K8sMonitoringDiagrams";
import { ApprovalFlow } from "@/components/diagrams/ApprovalFlowDiagrams";
import { WidgetPhases } from "@/components/diagrams/NextgenDashboardDiagrams";
import { DeployPipeline } from "@/components/diagrams/WrongAnswerNoteDiagrams";
import "./print.css";

// PDF 다운로드용 문서 레이아웃. scripts/pdf.mjs가 이 페이지를 A4 PDF로 만든다.
export const metadata: Metadata = { title: "Portfolio Document", robots: { index: false } };

// PDF에는 프로젝트별 핵심 도식 1~2개만 싣는다 (사이트 상세 페이지는 전체 도식)
type Slots = { background?: React.ReactNode; problem?: React.ReactNode; results?: React.ReactNode; sections?: Record<string, React.ReactNode> };
const printDiagrams: Record<string, Slots> = {
  "branch-map": { background: <MapBeforeAfter />, problem: <ResourceFlowDiagram /> },
  "frontend-system": {
    background: <DeployArchitecture />,
    results: (
      <div className="grid gap-8 lg:grid-cols-2">
        <DeployTimeChart />
        <BundleChart />
      </div>
    ),
  },
  "hybrid-app": { background: <PaymentFlowDiagram />, sections: { "양방향 브릿지 설계": <BridgeDiagram /> } },
  "library-dashboard": { background: <ScreenMap />, sections: { "월간 리포트와 PDF 출력": <PdfPipeline /> } },
  backoffice: { background: <PermissionMapping />, sections: { "접근 제어 레이어 역할 분리": <AccessLayers /> } },
  "k8s-monitoring": { background: <AuditCategories /> },
  "approval-flow": { background: <ApprovalFlow /> },
  "nextgen-dashboard": { sections: { "단계별 위젯 개발": <WidgetPhases /> } },
  "wrong-answer-note": { sections: { "배포 환경 구축": <DeployPipeline /> } },
};

function DocFigure({ children }: { children?: React.ReactNode }) {
  return children ? <div className="doc-figure">{children}</div> : null;
}

const ordered = [...projects.filter((p) => p.featured), ...projects.filter((p) => !p.featured)];

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="doc-bullets">
      {items.map((it) => (
        <li key={it}>{it}</li>
      ))}
    </ul>
  );
}

function ProjectDoc({ p, index }: { p: Project; index: number }) {
  const d = printDiagrams[p.slug] ?? {};
  return (
    <article className={`doc-project${p.featured && index > 0 ? " doc-break" : ""}`}>
      <header className="doc-project-head">
        <p className="doc-kicker">
          Project {String(index + 1).padStart(2, "0")} | {p.company}, {p.period}
        </p>
        <h3>{p.title}</h3>
        <p className="doc-lead">{p.summary}</p>
        <p className="doc-stack">
          <span>기술 스택</span>
          {p.stack.map((s) => s.items.join(", ")).join(", ")}
        </p>
      </header>

      {p.metrics && (
        <table className="doc-table doc-metrics">
          <thead>
            <tr>
              <th>지표</th>
              <th>개선 전</th>
              <th>개선 후</th>
            </tr>
          </thead>
          <tbody>
            {p.metrics.map((m) => (
              <tr key={m.label}>
                <td>{m.label}</td>
                <td>{m.before ?? "-"}</td>
                <td className="doc-strong">{m.after}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {p.background && (
        <section className="doc-block">
          <h4>시작 배경</h4>
          {p.background.map((t) => (
            <p key={t.slice(0, 16)}>{t}</p>
          ))}
          <DocFigure>{d.background}</DocFigure>
        </section>
      )}

      {p.goals && (
        <section className="doc-block">
          <h4>단기, 장기 목표</h4>
          <div className="doc-cols">
            {p.goals.map((g) => (
              <div key={g.label} className="doc-card">
                <p className="doc-kicker">{g.label}</p>
                <p className="doc-strong">{g.goal}</p>
                <Bullets items={g.approach} />
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="doc-block">
        <h4>역할과 주요 작업</h4>
        <Bullets items={p.highlights} />
      </section>

      {p.asIs && p.toBe && (
        <section className="doc-block">
          <h4>문제 정의와 해결</h4>
          <table className="doc-table doc-compare">
            <thead>
              <tr>
                <th>AS-IS</th>
                <th>TO-BE</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <Bullets items={p.asIs} />
                </td>
                <td>
                  <Bullets items={p.toBe} />
                </td>
              </tr>
            </tbody>
          </table>
          <DocFigure>{d.problem}</DocFigure>
        </section>
      )}

      {p.sections?.map((s) => (
        <section key={s.title} className="doc-block">
          <h4>{s.title}</h4>
          <Bullets items={s.items} />
          <DocFigure>{d.sections?.[s.title]}</DocFigure>
        </section>
      ))}

      {d.results && (
        <section className="doc-block">
          <h4>개선 결과</h4>
          <DocFigure>{d.results}</DocFigure>
        </section>
      )}

      {p.timeline && (
        <section className="doc-block">
          <h4>진행 과정</h4>
          <table className="doc-table">
            <tbody>
              {p.timeline.map((t) => (
                <tr key={t.phase}>
                  <td className="doc-nowrap doc-muted">{t.phase}</td>
                  <td>
                    <p className="doc-strong">{t.title}</p>
                    <Bullets items={t.items} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

    </article>
  );
}

export default function PrintDocument() {
  return (
    <div className="doc">
      {/* 1. 프로필 */}
      <header className="doc-cover">
        <p className="doc-kicker">
          {profile.role} Portfolio | 경력 {profile.totalCareer}
        </p>
        <h1>
          {profile.name} <span>{profile.nameEn}</span>
        </h1>
        <p className="doc-headline">{profile.headline}</p>
        <p className="doc-lead">{profile.lead}</p>
        <dl className="doc-contact">
          <div>
            <dt>Email</dt>
            <dd>{profile.email}</dd>
          </div>
          <div>
            <dt>Phone</dt>
            <dd>{profile.phone}</dd>
          </div>
        </dl>
        <ol className="doc-career">
          {careerEras.map((e) => (
            <li key={e.year}>
              <p className="doc-kicker">{e.year}</p>
              <p className="doc-strong">{e.title}</p>
              <p className="doc-muted">{e.desc}</p>
            </li>
          ))}
        </ol>
      </header>

      <section className="doc-section">
        <h2>핵심 성과</h2>
        <div className="doc-metric-grid">
          {highlightMetrics.map((m) => (
            <div key={m.label}>
              <p className="doc-metric-value">{m.value}</p>
              <p className="doc-strong">{m.label}</p>
              <p className="doc-muted">{m.context}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="doc-section">
        <h2>자기소개</h2>
        {introduction.map((t) => (
          <p key={t.slice(0, 16)}>{t}</p>
        ))}
      </section>

      <section className="doc-section">
        <h2>강점</h2>
        {strengths.map((s, i) => (
          <div key={s.title} className="doc-item">
            <h3>
              {i + 1}. {s.title}
            </h3>
            <p>{s.text}</p>
          </div>
        ))}
      </section>

      <section className="doc-section">
        <h2>핵심 경험</h2>
        <table className="doc-table">
          <tbody>
            {coreExperiences.map((c) => (
              <tr key={c.title}>
                <th scope="row">{c.title}</th>
                <td>
                  <Bullets items={c.items} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="doc-section">
        <h2>AI 활용 개발</h2>
        <Bullets items={aiExperience} />
      </section>

      {/* 2. 경력 */}
      <section className="doc-section">
        <h2>경력</h2>
        {companies.map((c) => (
          <div key={c.name} className="doc-company">
            <div className="doc-company-head">
              <h3>{c.name}</h3>
              <p className="doc-muted">
                {c.period} ({c.duration}), {c.type}
              </p>
            </div>
            <Bullets items={c.duties} />
            {c.stack && (
              <p className="doc-stack">
                <span>기술 스택</span>
                {c.stack.map((s) => s.items.join(", ")).join(", ")}
              </p>
            )}
          </div>
        ))}
      </section>

      {/* 3. 프로젝트 */}
      <section className="doc-section doc-break">
        <h2>프로젝트</h2>
        <ol className="doc-toc">
          {ordered.map((p, i) => (
            <li key={p.slug}>
              <span className="doc-muted">{String(i + 1).padStart(2, "0")}</span>
              <span className="doc-strong">{p.title}</span>
              <span className="doc-muted">
                {p.company}, {p.period}
              </span>
            </li>
          ))}
        </ol>
      </section>
      {ordered.map((p, i) => (
        <ProjectDoc key={p.slug} p={p} index={i} />
      ))}

      {/* 4. 기술, 학력, 자격 */}
      <section className="doc-section doc-break">
        <h2>기술 스택</h2>
        <table className="doc-table">
          <tbody>
            {skills.map((s) => (
              <tr key={s.category}>
                <th scope="row">{s.category}</th>
                <td>{s.items.join(", ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="doc-section">
        <h2>학력</h2>
        <table className="doc-table">
          <tbody>
            {education.map((e) => (
              <tr key={e.name}>
                <th scope="row">{e.name}</th>
                <td>{e.detail}</td>
                <td className="doc-nowrap doc-muted">{e.period}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="doc-section">
        <h2>자격증</h2>
        <table className="doc-table">
          <tbody>
            {certifications.map((c) => (
              <tr key={c.name}>
                <th scope="row">{c.name}</th>
                <td>{c.issuer}</td>
                <td className="doc-nowrap doc-muted">{c.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
