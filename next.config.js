/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'xgnd3o4psz.ufs.sh',
        pathname: '/f/**',
      },
    ],
  },
};

module.exports = nextConfig;
