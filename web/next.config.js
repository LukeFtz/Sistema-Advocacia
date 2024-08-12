/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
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
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        port: "443",
        pathname: "/**",
      },
    ],
  },
  output: "standalone",
};

module.exports = nextConfig;
