import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import { SideNav } from "@/components/ds/SideNav";
import { Footer } from "@/components/Footer";
import { profile } from "@/data/resume";
import "./globals.css";

// 숫자와 영문 제목용 기하학 산세리프. 한글은 Pretendard(아래 link)
const outfit = Outfit({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-outfit", display: "swap" });

export const metadata: Metadata = {
  title: {
    default: `${profile.name} | 포트폴리오`,
    template: `%s | ${profile.name}`,
  },
  description: profile.lead,
  openGraph: {
    title: `${profile.name} | 포트폴리오`,
    description: profile.lead,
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
        <SideNav />
        <div className="lg:pl-[96px]">
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
