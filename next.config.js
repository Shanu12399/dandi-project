/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  // Fix workspace root warning
  experimental: {
    turbo: {
      root: __dirname
    }
  }
};

module.exports = nextConfig;
