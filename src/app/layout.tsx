import type { Metadata } from "next";
import { JetBrains_Mono, Raleway } from "next/font/google";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { profile } from "@/data/resume";
import "./globals.css";

const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });
// 영문 전용(latin subset). 600/700만 로드해 가는 웨이트 요청도 SemiBold로 매칭되게 한다.
const raleway = Raleway({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-raleway",
  display: "swap",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: {
    default: `${profile.name} | ${profile.role} Portfolio`,
    template: `%s | ${profile.name}`,
  },
  description: profile.lead,
  openGraph: {
    title: `${profile.name} | ${profile.role} Portfolio`,
    description: profile.lead,
    type: "website",
    locale: "ko_KR",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={`${mono.variable} ${raleway.variable}`} data-scroll-behavior="smooth">
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
