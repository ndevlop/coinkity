const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://backend:5000/api/:path*', // Next.js سرور به backend وصل میشه
      },
    ]
  },
}

export default nextConfig
