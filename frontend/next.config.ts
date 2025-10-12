// const nextConfig = {
//   reactStrictMode: true,
//   swcMinify: true,
//   async rewrites() {
//     return [
//       {
//         source: '/api/:path*',
//         destination: 'http://backend:5000/api/:path*', // Next.js سرور به backend وصل میشه
//       },
//     ]
//   },
// }

// export default nextConfig

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // swcMinify: true,  // حذف شد چون Next 15+ خودش Minify می‌کنه

  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://localhost:5000/api/:path*', // متصل به Node API روی ویندوز
      },
    ]
  },
};

export default nextConfig;

