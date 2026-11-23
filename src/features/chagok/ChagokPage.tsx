import type { Metadata } from "next";
import {
  aiPrinciples,
  chagok,
  decisions,
  designSystem,
  features,
  global,
  operations,
  problems,
  releaseExtras,
  releaseFlow,
  releases,
  stack,
  stats,
  testGuards,
} from "./data";
import { dotGothic } from "./fonts";
import s from "./chagok.module.css";

export const chagokMetadata: Metadata = {
  title: `${chagok.name} 프로젝트 소개`,
  description: chagok.intro,
};

function External({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={s.link}>
      {children}
    </a>
  );
}

function Section({ title, lead, children }: { title: string; lead?: string; children: React.ReactNode }) {
  return (
    <section className={s.section}>
      <h2 className={s.h2}>{title}</h2>
      {lead && <p className={s.lead}>{lead}</p>}
      {children}
    </section>
  );
}

export function ChagokPage() {
  return (
    <article className={s.page}>
      <header className={s.hero}>
        <div className={s.wrap}>
          <p className={s.kicker}>개인 프로젝트</p>
          <h1 className={s.h1}>{chagok.name}</h1>
          <p className={s.tagline}>{chagok.tagline}</p>
          <p className={s.intro}>{chagok.intro}</p>
          <p className={s.links}>
            <External href={chagok.links.appStore}>App Store</External>
            <External href={chagok.links.landing}>랜딩 페이지</External>
            {chagok.links.storybook && <External href={chagok.links.storybook}>Storybook</External>}
          </p>

          {/* 앱의 레트로 포켓 콘셉트를 따라 핵심 숫자를 LCD 화면처럼 보여 준다 */}
          <dl className={s.lcd} aria-label="핵심 숫자">
            {stats.map((st) => (
              <div key={st.label} className={s.lcdCell}>
                <dt className={s.lcdLabel}>{st.label}</dt>
                <dd className={s.lcdValue}>
                  <span className={dotGothic.className}>{st.value}</span>
                  <span className={s.lcdUnit}>{st.unit}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <div className={s.wrap}>
        <Section title="만든 것">
          <ul className={s.dash}>
            {features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <ol className={s.timeline} aria-label="출시 기록, 2026년">
            {releases.map((r) => (
              <li key={r.date + r.title}>
                <span className={`${s.tlDate} ${dotGothic.className}`}>{r.date}</span>
                <span className={s.tlTitle}>{r.title}</span>
                {r.note && <span className={s.tlNote}>{r.note}</span>}
              </li>
            ))}
          </ol>
        </Section>

        <Section title="설계에서 내린 결정" lead="데이터가 어긋나거나 사라지면 되돌리기 어려운 곳부터 규칙을 정했습니다.">
          <div className={s.cards}>
            {decisions.map((d) => (
              <div key={d.title} className={s.card}>
                <h3 className={s.h3}>{d.title}</h3>
                <p className={s.problem}>{d.problem}</p>
                <ul className={s.dash}>
                  {d.decision.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <figure className={s.flow} aria-label="기록이 백업되는 흐름">
            <figcaption className={s.flowCaption}>기록이 백업되는 흐름</figcaption>
            <ol>
              <li>
                <b>기기 SQLite</b>
                <span>기록의 원본</span>
              </li>
              <li>
                <b>outbox</b>
                <span>같은 트랜잭션으로 등록</span>
              </li>
              <li>
                <b>전송기</b>
                <span>모아서 보내고, 실패하면 간격을 늘려 재시도</span>
              </li>
              <li>
                <b>서버 함수</b>
                <span>더 최근 수정 우선, 삭제 표시</span>
              </li>
            </ol>
          </figure>
        </Section>

        <Section title="어려웠던 문제">
          <div className={s.problems}>
            {problems.map((p) => (
              <div key={p.title} className={s.problemItem}>
                <h3 className={s.h3}>{p.title}</h3>
                <dl className={s.ptr}>
                  <dt>문제</dt>
                  <dd>{p.problem}</dd>
                  <dt>시도</dt>
                  <dd>{p.tried}</dd>
                  <dt>결과</dt>
                  <dd>{p.result}</dd>
                </dl>
              </div>
            ))}
          </div>
        </Section>

        <Section
          title="AI와 일하는 방식"
          lead="Claude Code와 함께 만들면서, AI에게 맡길 범위와 제가 판단할 범위를 규칙으로 나누고 AI가 틀린 경험을 다음 작업의 지침으로 되돌렸습니다."
        >
          <ol className={s.principles}>
            {aiPrinciples.map((p, i) => (
              <li key={p.title} className={s.principle}>
                <div className={s.principleHead}>
                  <span className={`${s.principleNo} ${dotGothic.className}`}>{i + 1}</span>
                  <h3 className={s.h3}>{p.title}</h3>
                </div>
                <p className={s.problem}>{p.why}</p>
                <ul className={s.dash}>
                  {p.practice.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                {p.caught && (
                  <p className={s.caught}>
                    <b>잡아낸 것</b>
                    {p.caught}
                  </p>
                )}
              </li>
            ))}
          </ol>
        </Section>

        <Section title="테스트로 지킨 것" lead="테스트는 개수보다, 틀리면 되돌리기 어려운 곳을 고정하는 데 썼습니다.">
          <div className={s.cards}>
            {testGuards.map((t) => (
              <div key={t.title} className={s.card}>
                <h3 className={s.h3}>{t.title}</h3>
                <p>{t.text}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section title="출시 흐름" lead="1.0 출시 뒤에는 버전마다 같은 절차로 브랜치, 확인, 빌드, 태그를 거칩니다.">
          <ol className={s.release}>
            {releaseFlow.map((r) => (
              <li key={r.step}>
                <h3 className={s.h3}>{r.step}</h3>
                <p>{r.text}</p>
              </li>
            ))}
          </ol>
          <ul className={s.dash}>
            {releaseExtras.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </Section>

        <Section title="서버 운영">
          <div className={`${s.cards} ${s.cardsTwo}`}>
            {operations.map((o) => (
              <div key={o.title} className={s.card}>
                <h3 className={s.h3}>{o.title}</h3>
                <p>{o.text}</p>
              </div>
            ))}
          </div>
        </Section>

        <div className={s.split}>
          <Section title="해외 출시와 다국어">
            <ul className={s.dash}>
              {global.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
          </Section>
          <Section title="디자인 시스템">
            <ul className={s.dash}>
              {designSystem.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
          </Section>
        </div>

        <Section title="기술">
          <dl className={s.stack}>
            {stack.map((g) => (
              <div key={g.category}>
                <dt>{g.category}</dt>
                <dd>{g.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <p className={s.back}>
          <a href={chagok.links.portfolio} className={s.link}>
            포트폴리오로 돌아가기
          </a>
        </p>
      </div>
    </article>
  );
}
