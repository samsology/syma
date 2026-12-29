import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir: process.env.NEXT_DIST_DIR || '.next',
  experimental: {
    serverActions: {
      bodySizeLimit: '5mb',
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/photo-*',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.symatechs.com' }],
        destination: 'https://symatechs.com/:path*',
        permanent: true,
      },
      {
        source: '/manage-curriculum',
        destination: '/admin/curriculum',
        permanent: false,
      },
      {
        source: '/curriculum',
        destination: '/admin/curriculum',
        permanent: false,
      },
      {
        source: '/student/dashboard',
        destination: '/student',
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
