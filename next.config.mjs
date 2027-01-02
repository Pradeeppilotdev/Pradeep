/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  experimental: { inlineCss: true },
  turbopack: {
    root: process.cwd(),
  },
  allowedDevOrigins: ['192.168.1.8', '10.124.158.162'],
};

export default nextConfig;
