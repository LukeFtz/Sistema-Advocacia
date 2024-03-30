/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "admin.localhost",
        port: "80",
        pathname: "/media/**",
      },
    ],
  },
  output: "standalone",
};

module.exports = nextConfig;
