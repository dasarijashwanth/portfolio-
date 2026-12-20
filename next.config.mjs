/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    inlineCss: true,
    optimizePackageImports: ["@astryxdesign/core"],
  },
};

export default nextConfig;
