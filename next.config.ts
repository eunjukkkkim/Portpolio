import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // 같은 와이파이의 휴대폰에서 개발 서버를 볼 때 (예: 172.30.1.15)
  allowedDevOrigins: ["172.30.1.15", "172.30.*.*", "192.168.*.*", "10.*.*.*"],
  // 이 작업 폴더에서는 Turbopack 개발 서버가 파일 변경을 감지하지 못해 dev는 webpack으로 돌리고(package.json), 1초 간격으로 확인한다. 개발 서버에만 적용된다
  watchOptions: { pollIntervalMs: 1000 },
};

export default nextConfig;
