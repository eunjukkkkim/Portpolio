import { DotGothic16 } from "next/font/google";

// 앱의 숫자 표시 글꼴. 한글 글리프가 없어 숫자와 영문에만 쓴다.
export const dotGothic = DotGothic16({ subsets: ["latin"], weight: "400", display: "swap" });
