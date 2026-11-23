import { profile } from "@/data/resume";
import { Eyebrow, PillLink } from "@/components/ui";

// 커리어 레일: 도메인을 제목으로, 기술 스택은 캡션으로 둔다
export const careerEras = [
  { year: "2013", title: "보안 솔루션", desc: "접근통제, 결재 솔루션 UI와 대시보드", stack: "ExtJS, Java" },
  { year: "2019", title: "클라우드, 교육, 인프라", desc: "관리자 콘솔, 학습 앱 WebView, B2B SaaS", stack: "Vue.js, Nuxt.js" },
  { year: "2023", title: "O2O 서비스 리딩", desc: "하이브리드 앱, 빌드/배포 구조 개선", stack: "React, Next.js" },
  { year: "2025", title: "데이터 대시보드", desc: "공공 도서관 관리자 대시보드", stack: "Next.js App Router" },
];

export function Hero() {
  return (
    <section className="pt-6 pb-10 md:px-6 md:pt-10 md:pb-16 lg:px-12">
      <div className="mx-auto grid max-w-[1280px] gap-12 bg-block-lime px-4 py-14 sm:px-8 md:rounded-xl md:px-12 md:py-20 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:gap-20">
        <div>
          <Eyebrow>
            {profile.role}, {profile.totalCareer}
          </Eyebrow>
          <h1 className="mt-6 text-display-xl">{profile.name}</h1>
          <p className="mt-6 max-w-[34rem] text-subhead">{profile.headline}</p>
          <p className="mt-5 max-w-[34rem] text-body">{profile.subline}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <PillLink href="#projects">대표 프로젝트 보기</PillLink>
            <PillLink href={`mailto:${profile.email}`} variant="inverse">
              이메일 보내기
            </PillLink>
            <PillLink href={profile.pdf.href} download={profile.pdf.fileName} variant="inverse">
              PDF 다운로드
            </PillLink>
          </div>
        </div>
        <ol className="relative border-l border-ink pl-8">
          {careerEras.map((e, i) => (
            <li key={e.year} className="relative pb-8 last:pb-0">
              <span
                aria-hidden="true"
                className={`absolute top-1.5 -left-[39px] size-3.5 rounded-full ${
                  i === careerEras.length - 1 ? "bg-white ring-2 ring-ink" : "bg-ink"
                }`}
              />
              <p className="text-caption">{e.year}</p>
              <p className="mt-2 text-card-title">{e.title}</p>
              <p className="mt-1 text-body-sm">{e.desc}</p>
              <p className="mt-2 font-mono text-[12px] tracking-wide uppercase opacity-70">{e.stack}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
