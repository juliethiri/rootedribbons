import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  turbopack: { root: process.cwd() },
  outputFileTracingRoot: process.cwd(),
  async headers() {
    return [{ source: '/(.*)', headers: [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'X-Frame-Options', value: 'DENY' },
    ] }, { source: '/logo-refinements.html', headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }] },
    { source: '/licenses/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }] }];
  },
};

export default nextConfig;
