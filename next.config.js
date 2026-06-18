/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'lrdnliberia.com',
        pathname: '/wp-content/themes/lrdn-theme/assets/img/**',
      },
    ],
  },
};
module.exports = nextConfig;
