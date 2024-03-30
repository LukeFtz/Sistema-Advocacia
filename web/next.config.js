/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: process.env.API_HOST,
        port: "80",
        pathname: "/media/**",
      },
    ],
  },
  output: "standalone",
};

module.exports = nextConfig;
