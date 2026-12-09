/** @type {import('next').NextConfig} */

const nextConfig = {
  trailingSlash: true,
  allowedDevOrigins: ["127.0.0.1"],

  images: {
    unoptimized: true,
  },
};

export default nextConfig;