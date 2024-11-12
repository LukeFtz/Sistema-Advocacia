/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      // {
      //   protocol: "http",
      //   hostname: process.env.API_HOST_NAME,
      //   port: "8000",
      //   pathname: "/media/**",
      // },
      // {
      //   protocol: "http",
      //   hostname: "localhost",
      //   port: "8000",
      //   pathname: "/media/**",
      // },
      // {
      //   protocol: "http",
      //   hostname: process.env.API_HOST_NAME,
      //   port: "80",
      //   pathname: "/media/**",
      // },
      {
        protocol: "https",
        hostname: process.env.API_HOST_NAME,
        port: "443",
        pathname: "/media/**",
      },
    ],
  },
  output: "standalone",
  experimental: {
    instrumentationHook: true,
    serverComponentsExternalPackages: ["newrelic"],
  },
};

module.exports = nextConfig;
