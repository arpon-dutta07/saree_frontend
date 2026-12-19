/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    // The MongoDB driver runs in Node as is; Next should not bundle it
    serverComponentsExternalPackages: ["mongodb"],
  },
};

export default nextConfig;
