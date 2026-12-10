import type { Metadata } from "next";
import {
  aiPrinciples,
  chagok,
  decisions,
  designSystem,
  features,
  problems,
  releases,
  shots,
  stack,
  stats,
  strengths,
} from "./data";
import { ArchDiagram } from "./ArchDiagram";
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

// 히어로 이미지. 차곡차곡 랜딩(novum-web/chagok/assets/img)에서 가져온 앱 스티커와 홈 화면
const ASSET = "/projects/chagok";
const heroStickers = [
  { src: "st-basic-star.png", left: "3%", top: "10%", r: "-8deg" },
  { src: "st-sports_normal-run.png", left: "1%", top: "58%", r: "8deg" },
  { src: "st-objects_normal-camera.png", left: "57%", top: "8%", r: "6deg" },
  { src: "st-weather_normal-sun.png", left: "90%", top: "12%", r: "-6deg" },
  { src: "st-snack_normal-donut.png", left: "55%", top: "52%", r: "-10deg" },
  { src: "st-emotions_normal-happy.png", left: "91%", top: "50%", r: "8deg" },
];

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
        {/* 랜딩 첫 화면처럼 앱 스티커가 한 장씩 붙는다 */}
        <div className={s.stLayer} aria-hidden="true">
          {heroStickers.map((st, i) => (
            <span
              key={st.src}
              className={s.st}
              style={{ left: st.left, top: st.top, "--r": st.r, "--i": i } as React.CSSProperties}
            >
              <img src={`${ASSET}/${st.src}`} alt="" />
            </span>
          ))}
        </div>

        <div className={`${s.wrap} ${s.heroGrid}`}>
          <div>
            <p className={s.kicker}>개인 프로젝트</p>
            <div className={s.titleRow}>
              <img src={`${ASSET}/icon.png`} alt="" className={s.appIcon} />
              <h1 className={s.h1}>{chagok.name}</h1>
            </div>
            <p className={s.tagline}>
              칸을 하나씩 채워 <em>습관을 쌓는</em> iOS 앱
            </p>
            <p className={s.intro}>{chagok.intro}</p>
            <p className={s.links}>
              <External href={chagok.links.appStore}>App Store</External>
              <External href={chagok.links.landing}>랜딩 페이지</External>
              {chagok.links.storybook && <External href={chagok.links.storybook}>Storybook</External>}
            </p>
          </div>

          <figure className={s.heroShot}>
            <video
              src={`${ASSET}/winter-ko.mp4`}
              poster={`${ASSET}/winter-ko.jpg`}
              width={540}
              height={1170}
              autoPlay
              muted
              loop
              playsInline
              aria-label="겨울 숲 테마에서 트리에 크리스마스 스티커를 걸고 다른 트리로 옮겨 가는 앱 화면"
            />
          </figure>
        </div>

        <div className={s.wrap}>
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
        <Section title="이 프로젝트에서 한 일">
          <div className={s.cards}>
            {strengths.map((g) => (
              <div key={g.title} className={s.card}>
                <h3 className={s.h3}>{g.title}</h3>
                <ul className={s.dash}>
                  {g.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section title="만든 것">
          <ul className={s.dash}>
            {features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <ul className={s.gallery} aria-label="앱 화면">
            {shots.map((sh) => (
              <li key={sh.src}>
                <img src={`${ASSET}/${sh.src}`} alt={sh.alt} width={506} height={1100} loading="lazy" />
              </li>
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

        <Section title="디자인 시스템" lead={designSystem.lead}>
          {chagok.links.storybook && (
            <a href={chagok.links.storybook} target="_blank" rel="noreferrer" className={s.cta}>
              Storybook 보기 <span aria-hidden="true">↗</span>
            </a>
          )}
          <div className={`${s.cards} ${s.cardsTwo}`}>
            {designSystem.items.map((d) => (
              <div key={d.title} className={s.card}>
                <h3 className={s.h3}>{d.title}</h3>
                <p>{d.text}</p>
                {d.href && (
                  <p className={s.cardLink}>
                    <External href={d.href}>화면 흐름도 보기 ↗</External>
                  </p>
                )}
              </div>
            ))}
          </div>
        </Section>

        <Section title="시스템 구성" lead="기록의 원본은 기기에 두고, 서버와 외부 서비스는 그 기록을 백업하거나 보조하는 역할로 나눴습니다.">
          <ArchDiagram />
        </Section>

        <Section title="설계에서 내린 결정" lead="데이터가 어긋나거나 사라지면 되돌리기 어려운 곳부터 규칙을 정했습니다.">
          <div className={`${s.cards} ${s.cardsTwo}`}>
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
                <b>기기 저장소</b>
                <span>기록의 원본</span>
              </li>
              <li>
                <b>백업 대기열</b>
                <span>저장할 때 함께 등록</span>
              </li>
              <li>
                <b>전송</b>
                <span>모아서 보내고 실패하면 다시 시도</span>
              </li>
              <li>
                <b>서버 함수</b>
                <span>권한을 검사하고 최근 수정을 반영</span>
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
          lead="AI에게 맡길 범위와 직접 판단할 범위를 규칙으로 나누고, 한 번 겪은 실수는 다음 작업의 지침으로 남겼습니다."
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
