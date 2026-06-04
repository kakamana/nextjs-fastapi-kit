/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      // Proxy API calls to the FastAPI backend in development.
      { source: "/api/:path*", destination: "http://localhost:8000/api/:path*" },
    ];
  },
};
module.exports = nextConfig;
