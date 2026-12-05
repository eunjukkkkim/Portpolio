import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // 같은 와이파이의 휴대폰에서 개발 서버를 볼 때 (예: 172.30.1.15)
  allowedDevOrigins: ["172.30.1.15", "172.30.*.*", "192.168.*.*", "10.*.*.*"],
};

export default nextConfig;
