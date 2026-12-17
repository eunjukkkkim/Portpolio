import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import { lead, profile } from "@/data/resume";
import { FeedbackLayer } from "@/components/feedback/FeedbackLayer";
import { TextEditLayer } from "@/components/feedback/TextEditLayer";
import "./globals.css";

// 숫자와 영문 제목용 기하학 산세리프. 한글은 Pretendard(아래 link)
const outfit = Outfit({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-outfit", display: "swap" });

export const metadata: Metadata = {
  title: {
    default: `${profile.name} | 포트폴리오`,
    template: `%s | ${profile.name}`,
  },
  description: lead,
  openGraph: {
    title: `${profile.name} | 포트폴리오`,
    description: lead,
    type: "website",
    locale: "ko_KR",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={outfit.variable} data-scroll-behavior="smooth">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body>
        <main>{children}</main>
        {/* 화면 피드백 오버레이: 개발 서버에서만 */}
        {process.env.NODE_ENV === "development" && (
          <>
            <FeedbackLayer />
            <TextEditLayer />
          </>
        )}
      </body>
    </html>
  );
}
