import type { Metadata } from "next";
import {
  aiWorkflow,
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
  tests,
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

const testTotal = tests.reduce((n, t) => n + t.count, 0);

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

        <Section title="AI와 함께 만들고, 사람이 확인하는 방식" lead={aiWorkflow.note}>
          <ol className={s.steps}>
            {aiWorkflow.flow.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ol>
          <div className={s.split}>
            <div>
              <h3 className={s.h3}>작업 규칙 (AGENTS.md)</h3>
              <ul className={s.dash}>
                {aiWorkflow.rules.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>
            <dl className={s.factList}>
              {aiWorkflow.facts.map((f) => (
                <div key={f.label}>
                  <dt className={dotGothic.className}>{f.value}</dt>
                  <dd>{f.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Section>

        <Section title="테스트" lead={`JS/TS 테스트 ${testTotal.toLocaleString("ko-KR")}개와 Swift 워치 로직 테스트 29개를 영역별로 나눴습니다. 버그를 고칠 때는 실패하는 테스트부터 만들었습니다.`}>
          <ul className={s.bars}>
            {tests.map((t) => (
              <li key={t.area}>
                <span className={s.barLabel}>{t.area}</span>
                <span className={s.barTrack}>
                  <span className={s.barFill} style={{ width: `${(t.count / tests[0].count) * 100}%` }} />
                </span>
                <span className={`${s.barValue} ${dotGothic.className}`}>{t.count}</span>
              </li>
            ))}
          </ul>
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
