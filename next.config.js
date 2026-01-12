/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  // Fix workspace root warning
  experimental: {
    turbopack: {
      root: __dirname
    }
  }
};

module.exports = nextConfig;
