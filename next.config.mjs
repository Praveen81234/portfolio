/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'leetcode.com' },
      { protocol: 'https', hostname: 'assets.leetcode.com' },
      { protocol: 'https', hostname: 'media.geeksforgeeks.org' },
    ],
  },
  experimental: {
    optimizeCss: true,
  },
};

export default nextConfig;
