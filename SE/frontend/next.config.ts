import type { NextConfig } from "next";
//Cấu hình next.config.ts
const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "storage.googleapis.com",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "5000", // port backend
        pathname: "/static/**",//Đường dẫn folder chứa ảnh
      },
    ],
  },
  eslint: {
    ignoreDuringBuilds: true,//Bỏ qua lỗi eslint trong quá trình build
  },
};

export default nextConfig;
